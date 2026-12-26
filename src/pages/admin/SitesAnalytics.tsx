import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/lib/store';
import { 
  Globe, Users, Eye, Settings, RefreshCw, ExternalLink, BarChart3, Activity
} from 'lucide-react';
import { toast } from 'sonner';

interface SiteMetrics {
  pageViews: number;
  sessions: number;
  users: number;
  bounceRate: number;
  avgSessionDuration: number;
  activeUsers: number;
}

interface SiteAnalytics {
  id: string;
  name: string;
  url: string;
  gaPropertyId?: string;
  metrics?: SiteMetrics;
  lastUpdated?: string;
}

function generateMockMetrics(): SiteMetrics {
  return {
    pageViews: Math.floor(Math.random() * 5000) + 1000,
    sessions: Math.floor(Math.random() * 2000) + 500,
    users: Math.floor(Math.random() * 1500) + 300,
    bounceRate: Math.random() * 50 + 20,
    avgSessionDuration: Math.random() * 300 + 60,
    activeUsers: Math.floor(Math.random() * 100) + 10
  };
}

const mockSites: SiteAnalytics[] = [
  { id: '1', name: 'Site Principal', url: 'capybaraholding.com.br', gaPropertyId: '517229017', metrics: generateMockMetrics(), lastUpdated: new Date().toISOString() },
  { id: '2', name: 'Projeto Cliente A', url: 'clientea.com.br', gaPropertyId: '517229018', metrics: generateMockMetrics(), lastUpdated: new Date().toISOString() },
  { id: '3', name: 'Projeto Cliente B', url: 'clienteb.com.br', gaPropertyId: '517229019', metrics: generateMockMetrics(), lastUpdated: new Date().toISOString() },
];

export default function SitesAnalytics() {
  const { projects } = useStore();
  const [sites, setSites] = useState<SiteAnalytics[]>(mockSites);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newGaId, setNewGaId] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const projectSites = projects.filter(p => p.siteLink).map(p => ({
    id: p.id,
    name: p.name,
    url: p.siteLink || '',
    gaPropertyId: sites.find(s => s.url === p.siteLink)?.gaPropertyId || '',
    metrics: undefined as SiteMetrics | undefined
  }));

  const allSites: SiteAnalytics[] = [...sites, ...projectSites.filter(ps => !sites.find(s => s.url === ps.url))];

  const handleAddGAProperty = (siteId: string) => {
    if (!newGaId.trim()) return;
    
    setSites(prev => prev.map(s => 
      s.id === siteId ? { ...s, gaPropertyId: newGaId } : s
    ));
    setEditingId(null);
    setNewGaId('');
    toast.success('ID do Google Analytics vinculado!');
  };

  const refreshMetrics = async (siteId: string) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSites(prev => prev.map(s => 
      s.id === siteId ? { 
        ...s, 
        metrics: generateMockMetrics(),
        lastUpdated: new Date().toISOString()
      } : s
    ));
    setLoading(false);
    toast.success('Métricas atualizadas!');
  };

  const totalMetrics = allSites.reduce((acc, site) => ({
    pageViews: acc.pageViews + (site.metrics?.pageViews || 0),
    sessions: acc.sessions + (site.metrics?.sessions || 0),
    users: acc.users + (site.metrics?.users || 0),
  }), { pageViews: 0, sessions: 0, users: 0 });

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Analytics dos Sites
          </h1>
          <p className="text-muted-foreground">Métricas de performance dos sites via Google Analytics</p>
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map(p => (
            <Button
              key={p}
              variant={selectedPeriod === p ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(p)}
            >
              {p === '7d' ? '7 dias' : p === '30d' ? '30 dias' : '90 dias'}
            </Button>
          ))}
        </div>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Page Views</p>
                <p className="text-2xl font-black text-blue-600">{totalMetrics.pageViews.toLocaleString()}</p>
              </div>
              <Eye className="h-8 w-8 text-blue-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Sessions</p>
                <p className="text-2xl font-black text-purple-600">{totalMetrics.sessions.toLocaleString()}</p>
              </div>
              <Activity className="h-8 w-8 text-purple-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Usuários</p>
                <p className="text-2xl font-black text-emerald-600">{totalMetrics.users.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-emerald-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Sites</p>
                <p className="text-2xl font-black text-orange-600">{allSites.length}</p>
              </div>
              <Globe className="h-8 w-8 text-orange-500/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sites List */}
      <div className="grid gap-4">
        {allSites.map(site => (
          <Card key={site.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{site.name}</h3>
                      {site.gaPropertyId && (
                        <Badge variant="outline" className="text-xs">GA: {site.gaPropertyId}</Badge>
                      )}
                    </div>
                    <a 
                      href={`https://${site.url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
                    >
                      {site.url} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {site.metrics ? (
                  <div className="flex flex-wrap gap-4">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Page Views</p>
                      <p className="font-black text-lg">{site.metrics.pageViews.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Sessions</p>
                      <p className="font-black text-lg">{site.metrics.sessions.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Usuários</p>
                      <p className="font-black text-lg">{site.metrics.users.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Bounce Rate</p>
                      <p className="font-black text-lg">{site.metrics.bounceRate.toFixed(1)}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Duração</p>
                      <p className="font-black text-lg">{formatDuration(site.metrics.avgSessionDuration)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Ativos Agora</p>
                      <p className="font-black text-lg text-emerald-600">{site.metrics.activeUsers}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm">Sem dados do GA</p>
                  </div>
                )}

                <div className="flex gap-2">
                  {editingId === site.id ? (
                    <div className="flex gap-2">
                      <Input 
                        placeholder="GA Property ID" 
                        value={newGaId}
                        onChange={e => setNewGaId(e.target.value)}
                        className="w-32 h-8"
                      />
                      <Button size="sm" onClick={() => handleAddGAProperty(site.id)}>Salvar</Button>
                      <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>×</Button>
                    </div>
                  ) : (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setEditingId(site.id)}
                      >
                        <Settings className="h-4 w-4 mr-1" />
                        {site.gaPropertyId ? 'Alterar GA' : 'Vincular GA'}
                      </Button>
                      {site.metrics && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => refreshMetrics(site.id)}
                          disabled={loading}
                        >
                          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        </Button>
                      )}
                      {site.url && (
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`https://analytics.google.com/analytics/web/?property=${site.gaPropertyId}`} target="_blank" rel="noopener">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {!allSites.length && (
        <Card>
          <CardContent className="p-12 text-center">
            <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="font-bold text-lg mb-2">Nenhum site encontrado</h3>
            <p className="text-muted-foreground">Adicione URLs de sites nos projetos para monitorar analytics.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}