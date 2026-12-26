const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { propertyId, dateRange, reportType } = await req.json();

    if (!propertyId) {
      return new Response(JSON.stringify({ error: 'Property ID is required' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      });
    }

    const GOOGLE_SERVICE_KEY = Deno.env.get('GOOGLE_SERVICE_KEY');
    
    if (!GOOGLE_SERVICE_KEY) {
      return new Response(JSON.stringify({ 
        error: 'Google service account not configured. Please add GOOGLE_SERVICE_KEY to secrets.',
        mock: true 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      });
    }

    const serviceAccount = JSON.parse(GOOGLE_SERVICE_KEY);
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 3600;

    const jwtHeader = btoa(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const jwtPayload = btoa(JSON.stringify({
      iss: serviceAccount.client_email,
      sub: serviceAccount.client_email,
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: exp,
      scope: 'https://www.googleapis.com/auth/analytics.readonly'
    }));

    const encoder = new TextEncoder();
    const keyData = encoder.encode(serviceAccount.private_key);
    const cryptoKey = await crypto.subtle.importKey(
      'pkcs8',
      keyData,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      encoder.encode(`${jwtHeader}.${jwtPayload}`)
    );

    const jwt = `${jwtHeader}.${jwtPayload}.${btoa(String.fromCharCode(...new Uint8Array(signature)))}`;

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
    });

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      throw new Error('Failed to obtain access token');
    }

    let reportBody: any = {};

    if (reportType === 'overview') {
      reportBody = {
        dateRanges: [{ startDate: dateRange.startDate, endDate: dateRange.endDate }],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'sessions' },
          { name: 'activeUsers' },
          { name: 'bounceRate' },
          { name: 'averageSessionDuration' },
        ],
      };
    } else if (reportType === 'pages') {
      reportBody = {
        dateRanges: [{ startDate: dateRange.startDate, endDate: dateRange.endDate }],
        dimensions: [{ name: 'pagePath' }],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'averageSessionDuration' },
        ],
        limit: 10,
      };
    } else if (reportType === 'sources') {
      reportBody = {
        dateRanges: [{ startDate: dateRange.startDate, endDate: dateRange.endDate }],
        dimensions: [{ name: 'sessionSource' }],
        metrics: [
          { name: 'sessions' },
          { name: 'activeUsers' },
        ],
        limit: 10,
      };
    }

    const gaResponse = await fetch(
      `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportBody),
      }
    );

    if (!gaResponse.ok) {
      const errorText = await gaResponse.text();
      throw new Error(`GA API error: ${errorText}`);
    }

    const gaData = await gaResponse.json();

    if (reportType === 'overview') {
      const row = gaData.rows?.[0]?.metricValues || [];
      const metrics = {
        pageViews: parseInt(row[0]?.value || '0'),
        sessions: parseInt(row[1]?.value || '0'),
        activeUsers: parseInt(row[2]?.value || '0'),
        bounceRate: parseFloat(row[3]?.value || '0') * 100,
        avgSessionDuration: parseFloat(row[4]?.value || '0'),
      };
      return new Response(JSON.stringify({ metrics }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(gaData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});