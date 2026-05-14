import { proxyFetch, makeHeaders, setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { accessToken, url, method = 'GET', body = null, proxyUrl } = req.body || {};
  if (!accessToken || !url) return res.status(400).json({ error: 'accessToken and url required' });

  try {
    const opts = { method, headers: makeHeaders(accessToken) };
    if (body) opts.body = JSON.stringify(body);
    const r = await proxyFetch(url, opts, proxyUrl);
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text.substring(0, 2000) }; }
    res.json({ status: r.status, data });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
