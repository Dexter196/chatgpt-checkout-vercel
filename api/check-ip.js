import { buildAgent, setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { proxyUrl } = req.body || {};
  try {
    const { default: nodeFetch } = await import('node-fetch');
    const agent = buildAgent(proxyUrl);
    const opts = agent ? { agent } : {};
    const r = await nodeFetch('https://ipapi.co/json/', opts);
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch { data = {}; }
    res.json({
      ip: data.ip || 'unknown',
      country: data.country_name || data.country || 'unknown',
      country_code: data.country_code || '',
      city: data.city || 'unknown',
      region: data.region || '',
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
