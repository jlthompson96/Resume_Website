import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function githubStatsDevPlugin() {
  const serveGithubStats = async (req, res, next) => {
    const url = req.url || '';
    if (!url.startsWith('/api/github-stats')) {
      next();
      return;
    }

    try {
      const { default: handler } = await import('./api/github-stats.js');
      const parsed = new URL(url, 'http://localhost');
      const query = Object.fromEntries(parsed.searchParams.entries());
      const vercelRes = {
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

      await handler(
        {
          method: req.method,
          query,
          headers: req.headers,
        },
        vercelRes
      );
    } catch {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ repos: {}, errors: { api: 'unavailable' } }));
    }
  };

  return {
    name: 'github-stats-dev-api',
    configureServer(server) {
      server.middlewares.use(serveGithubStats);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveGithubStats);
    },
  };
}

// Live app source is JavaScript with JSX in .js files (CRA leftover).
export default defineConfig({
  plugins: [
    react({
      include: '**/*.{js,jsx,ts,tsx}',
    }),
    githubStatsDevPlugin(),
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
