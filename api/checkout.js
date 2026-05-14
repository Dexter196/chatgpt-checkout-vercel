import { proxyFetch, makeHeaders, API_BASE, setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { accessToken, planType = 'plus', proxyUrl } = req.body || {};
  if (!accessToken) return res.status(400).json({ error: 'accessToken required' });

  const endpoints = [
    { method: 'POST', path: '/payments/checkout', body: { plan_type: planType } },
    { method: 'POST', path: '/payments/checkout_session', body: { plan_type: planType } },
    { method: 'POST', path: '/payments/start_subscription', body: { plan_type: planType, billing_cycle: 'monthly' } },
    { method: 'POST', path: '/payments/subscription/checkout', body: { plan_type: planType, is_deferred: false } },
    { method: 'POST', path: '/payments/create_checkout_session', body: { plan_type: planType } },
    { method: 'GET',  path: '/payments/billing_portal_url', body: null },
    { method: 'GET',  path: '/payments/subscription/plans', body: null },
  ];

  const results = [];
  for (const ep of endpoints) {
    try {
      const url = `${API_BASE}${ep.path}`;
      const opts = { method: ep.method, headers: makeHeaders(accessToken) };
      if (ep.body) opts.body = JSON.stringify(ep.body);
      const r = await proxyFetch(url, opts, proxyUrl);
      const text = await r.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { raw: text.substring(0, 500) }; }
      results.push({ endpoint: ep.path, method: ep.method, status: r.status, data });
    } catch (e) {
      results.push({ endpoint: ep.path, method: ep.method, status: 0, error: e.message });
    }
  }
  res.json({ results });
}
