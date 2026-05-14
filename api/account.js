import { proxyFetch, makeHeaders, API_BASE, setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { accessToken, proxyUrl } = req.body || {};
  if (!accessToken) return res.status(400).json({ error: 'accessToken required' });

  try {
    const r = await proxyFetch(
      `${API_BASE}/accounts/check/v4-2023-04-27`,
      { headers: makeHeaders(accessToken) },
      proxyUrl
    );
    const data = await r.json().catch(() => ({}));
    res.json({ status: r.status, data });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
