import { SocksProxyAgent } from 'socks-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';

export const CHATGPT_BASE = 'https://chatgpt.com';
export const API_BASE = `${CHATGPT_BASE}/backend-api`;

export function buildAgent(proxyUrl) {
  if (!proxyUrl) return undefined;
  const lower = proxyUrl.toLowerCase();
  if (lower.startsWith('socks5://') || lower.startsWith('socks4://') || lower.startsWith('socks://')) {
    return new SocksProxyAgent(proxyUrl);
  }
  if (lower.startsWith('http://') || lower.startsWith('https://')) {
    return new HttpsProxyAgent(proxyUrl);
  }
  return new SocksProxyAgent(`socks5://${proxyUrl}`);
}

export async function proxyFetch(url, opts = {}, proxyUrl = null) {
  const { default: nodeFetch } = await import('node-fetch');
  const agent = buildAgent(proxyUrl);
  if (agent) return nodeFetch(url, { ...opts, agent });
  return nodeFetch(url, opts);
}

export function makeHeaders(token) {
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Accept': '*/*',
    'Accept-Language': 'en-US,en;q=0.9,ja;q=0.8',
    'Origin': CHATGPT_BASE,
    'Referer': `${CHATGPT_BASE}/`,
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'oai-language': 'en-US',
  };
}

export function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
