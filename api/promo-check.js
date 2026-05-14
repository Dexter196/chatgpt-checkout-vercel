import { proxyFetch, makeHeaders, API_BASE, setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { accessToken, proxyUrl } = req.body || {};
  if (!accessToken) return res.status(400).json({ error: 'accessToken required' });

  try {
    const r = await proxyFetch(
      `${API_BASE}/codex/rate_limit`,
      { headers: makeHeaders(accessToken) },
      proxyUrl
    );
    const data = await r.json().catch(() => ({}));
    const promo = data?.promo || null;
    const isEligible = promo?.campaign_id === 'plus-1-month-free';
    res.json({
      status: r.status,
      promoEligible: isEligible,
      promo,
      codexUsage: data,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
