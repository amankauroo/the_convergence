#!/usr/bin/env node
/**
 * Local dev server for The Convergence
 * - Loads .env into process.env (never served over HTTP)
 * - Routes /api/chat directly to api/chat.js (matching Vercel Serverless behavior)
 * - Serves static site files from project root
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Load .env locally without overriding already-set environment variables
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m) continue;
    const [, key, rawVal] = m;
    if (!(key in process.env)) {
      process.env[key] = rawVal.replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

const chatHandler = require(path.join(ROOT, 'api', 'chat.js'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon'
};

const BLOCKED_PREFIXES = ['/api/', '/.env', '/.git', '/node_modules', '/scripts/', '/agents/', '/design/'];
const PORT = Number(process.env.PORT) || 8080;

function applyLocalCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return;
  if (origin === 'null' || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin === 'null' ? '*' : origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Vary', 'Origin');
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  if (pathname === '/api/chat' || pathname === '/api/chat/') {
    applyLocalCors(req, res);
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }
    try {
      await chatHandler(req, res);
    } catch (err) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'internal_error', fallback: true }));
    }
    return;
  }

  // Never serve secrets or server code over HTTP
  const lower = pathname.toLowerCase();
  if (lower.includes('..') || BLOCKED_PREFIXES.some(p => lower === p.slice(0, -1) || lower.startsWith(p)) || lower.includes('.env')) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  let filePath = path.join(ROOT, pathname === '/' ? 'index.html' : pathname);
  if (!filePath.startsWith(ROOT)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  const hasKey = Boolean(process.env.GEMINI_API_KEY || process.env.gemini_api || process.env.GOOGLE_API_KEY);
  console.log(`The Convergence dev server running at http://localhost:${PORT}`);
  console.log(`Live Gemini /api/chat: ${hasKey ? 'ENABLED (.env detected)' : 'OFFLINE FALLBACK (no API key found)'}`);
});
