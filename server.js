// === Dev Dashboard Server ===
// Spusť: node server.js
// Dashboard bude dostupný na http://localhost:3456

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const COMMANDS_FILE = path.join(__dirname, '.commands.json');
const RESPONSES_FILE = path.join(__dirname, '.responses.json');

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, DELETE',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return []; }
}

function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function serveStatic(res, filePath) {
  const ext = path.extname(filePath);
  const type = MIME[ext] || 'application/octet-stream';
  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': type, ...CORS });
    res.end(content);
  } catch {
    res.writeHead(404, CORS); res.end('Not found');
  }
}

const server = http.createServer((req, res) => {
  Object.entries(CORS).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  // Static files
  if (req.method === 'GET' && url.pathname === '/') {
    serveStatic(res, path.join(__dirname, 'index.html')); return;
  }
  if (req.method === 'GET' && url.pathname.startsWith('/')) {
    const filePath = path.join(__dirname, url.pathname.slice(1));
    // Security: only serve files in this directory
    if (!filePath.startsWith(__dirname)) { res.writeHead(403); res.end(); return; }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      serveStatic(res, filePath); return;
    }
  }

  // API: Commands
  if (url.pathname === '/api/commands') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(readJSON(COMMANDS_FILE)));
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => body += c);
      req.on('end', () => {
        const commands = readJSON(COMMANDS_FILE);
        const msg = { id: 'cmd_' + Date.now(), timestamp: new Date().toISOString(), ...JSON.parse(body) };
        commands.push(msg);
        writeJSON(COMMANDS_FILE, commands);
        res.writeHead(201); res.end(JSON.stringify(msg));
      });
      return;
    }
    if (req.method === 'DELETE') {
      fs.writeFileSync(COMMANDS_FILE, '[]');
      res.writeHead(204); res.end();
      return;
    }
  }

  // API: Responses
  if (url.pathname === '/api/responses') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(readJSON(RESPONSES_FILE)));
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => body += c);
      req.on('end', () => {
        const responses = readJSON(RESPONSES_FILE);
        const msg = { id: 'resp_' + Date.now(), timestamp: new Date().toISOString(), ...JSON.parse(body) };
        responses.push(msg);
        writeJSON(RESPONSES_FILE, responses);
        res.writeHead(201); res.end(JSON.stringify(msg));
      });
      return;
    }
    if (req.method === 'DELETE') {
      fs.writeFileSync(RESPONSES_FILE, '[]');
      res.writeHead(204); res.end();
      return;
    }
  }

  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`✅ Dashboard server běží na http://localhost:${PORT}`);
  console.log(`📋 Příkazy se ukládají do: ${COMMANDS_FILE}`);
  console.log(`💬 Odpovědi se ukládají do: ${RESPONSES_FILE}`);
  console.log('');
  console.log('Pro komunikaci s agentem:');
  console.log('  1. Napiš příkaz v prohlížeči na localhost:3456');
  console.log('  2. Agent přečte .commands.json a odpoví do .responses.json');
  console.log('  3. Dashboard automaticky načte odpověď');
});
