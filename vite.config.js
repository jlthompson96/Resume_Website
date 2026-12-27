import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function readRequestBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function createVercelRes(res) {
  return {
    statusCode: 200,
    headers: {},
    setHeader(key, value) {
      this.headers[key] = value;
      res.setHeader(key, value);
    },
    status(code) {
      this.statusCode = code;
      res.statusCode = code;
      return this;
    },
    json(body) {
      res.statusCode = this.statusCode;
      if (!res.getHeader('Content-Type')) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
      }
      res.end(JSON.stringify(body));
    },
    end(body) {
      res.statusCode = this.statusCode;
      res.end(body);
    },
  };
}

function apiDevPlugin() {
  const serveApi = async (req, res, next) => {
    const url = req.url || '';
    const isGithubStats = url.startsWith('/api/github-stats');
    const isAskJoey = url.startsWith('/api/ask-joey');
    if (!isGithubStats && !isAskJoey) {
      next();
      return;
    }

    try {
      const parsed = new URL(url, 'http://localhost');
      const query = Object.fromEntries(parsed.searchParams.entries());
      const vercelRes = createVercelRes(res);

      if (isGithubStats) {
        const { default: handler } = await import('./api/github-stats.js');
        await handler(
          {
            method: req.method,
            query,
            headers: req.headers,
          },
          vercelRes
        );
        return;
      }

      const { default: handler } = await import('./api/ask-joey.js');
      const body = req.method === 'POST' ? await readRequestBody(req) : {};
      await handler(
        {
          method: req.method,
          query,
          headers: req.headers,
          body,
        },
        vercelRes
      );
    } catch {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (isAskJoey) {
        res.end(JSON.stringify({ source: 'local', fallback: true }));
        return;
      }
      res.end(JSON.stringify({ repos: {}, errors: { api: 'unavailable' } }));
    }
  };

  return {
    name: 'portfolio-dev-api',
    configureServer(server) {
      server.middlewares.use(serveApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveApi);
    },
  };
}

// Live app source is JavaScript with JSX in .js files (CRA leftover).
export default defineConfig({
  plugins: [
    react({
      include: '**/*.{js,jsx,ts,tsx}',
    }),
    apiDevPlugin(),
  ],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: true,
  },
});
