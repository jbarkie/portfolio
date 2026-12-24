// Serves the static export in build/ the way GitHub Pages does, for the browser tests.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.SITE_DIR ?? fileURLToPath(new URL('../build', import.meta.url));
const port = Number(process.env.PORT ?? 3100);
const types = {
    '.css': 'text/css',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.jpg': 'image/jpeg',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.txt': 'text/plain; charset=utf-8',
    '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    const file = pathname === '/' ? 'index.html' : normalize(decodeURIComponent(pathname));
    try {
        const body = await readFile(join(root, file));
        response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
        response.end(body);
    } catch {
        response.writeHead(404, { 'Content-Type': types['.html'] });
        response.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
    }
}).listen(port, '127.0.0.1');
