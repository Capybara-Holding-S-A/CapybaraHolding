import { useState, useCallback } from 'react';

interface GAMetrics {
  pageViews: number;
  sessions: number;
  users: number;
  bounceRate: number;
  avgSessionDuration: number;
  activeUsers: number;
}

interface GAPageData {
  path: string;
  pageViews: number;
  avgTimeOnPage: number;
}

interface GASourceData {
  source: string;
  sessions: number;
  users: number;
}

interface GADateRange {
  startDate: string;
  endDate: string;
}

export function useGoogleAnalytics(propertyId: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async (dateRange: GADateRange): Promise<GAMetrics | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/google-analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          dateRange,
          reportType: 'overview'
        })
      });

      if (!response.ok) throw new Error('Failed to fetch analytics');

      const data = await response.json();
      return data.metrics;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      return null;
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  const fetchPageData = useCallback(async (dateRange: GADateRange): Promise<GAPageData[]> => {
    setLoading(true);
    try {
      const response = await fetch('/api/google-analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          dateRange,
          reportType: 'pages'
        })
      });

      const data = await response.json();
      return data.pages || [];
    } catch (err) {
      return [];
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  const fetchTrafficSources = useCallback(async (dateRange: GADateRange): Promise<GASourceData[]> => {
    setLoading(true);
    try {
      const response = await fetch('/api/google-analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          dateRange,
          reportType: 'sources'
        })
      });

      const data = await response.json();
      return data.sources || [];
    } catch (err) {
      return [];
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  return {
    loading,
    error,
    fetchMetrics,
    fetchPageData,
    fetchTrafficSources
  };
}

export function getDateRange(days: number): GADateRange {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);

  return {
    startDate: start.toISOString().split('T')[0],
    endDate: end.toISOString().split('T')[0]
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}m ${secs}s`;
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}