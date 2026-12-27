import handler, { ALLOWED_REPOS } from './github-stats.js';

function createResponse() {
    return {
        statusCode: 200,
        headers: {},
        body: null,
        setHeader(key, value) {
            this.headers[key] = value;
        },
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(payload) {
            this.body = payload;
            return this;
        },
    };
}

function githubRepoPayload(name, overrides = {}) {
    return {
        stargazers_count: 2,
        language: 'Python',
        updated_at: '2026-12-01T00:00:00Z',
        pushed_at: '2026-12-20T00:00:00Z',
        html_url: `https://github.com/jlthompson96/${name}`,
        ...overrides,
    };
}

describe('github-stats handler', () => {
    const originalFetch = globalThis.fetch;
    const originalToken = process.env.GITHUB_TOKEN;

    beforeEach(() => {
        delete process.env.GITHUB_TOKEN;
        globalThis.fetch = vi.fn();
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
        if (originalToken === undefined) {
            delete process.env.GITHUB_TOKEN;
        } else {
            process.env.GITHUB_TOKEN = originalToken;
        }
    });

    test('returns normalized stats for allowlisted portfolio repos and sets cache headers', async () => {
        globalThis.fetch.mockImplementation(async (url) => {
            const repo = String(url).split('/').pop();
            return {
                ok: true,
                status: 200,
                json: async () => githubRepoPayload(repo, { language: repo === 'ATLAS' ? 'Python' : 'TypeScript' }),
            };
        });

        const res = createResponse();
        await handler({ method: 'GET', query: {} }, res);

        expect(res.statusCode).toBe(200);
        expect(res.headers['Cache-Control']).toBe('public, s-maxage=3600, stale-while-revalidate=86400');
        expect(res.headers['CDN-Cache-Control']).toBe('public, s-maxage=3600, stale-while-revalidate=86400');
        expect(res.headers['Vercel-CDN-Cache-Control']).toBe('public, s-maxage=3600, stale-while-revalidate=86400');
        expect(Object.keys(res.body.repos)).toEqual(ALLOWED_REPOS);
        expect(res.body.repos.ATLAS).toEqual({
            name: 'ATLAS',
            stars: 2,
            language: 'Python',
            updatedAt: '2026-12-01T00:00:00Z',
            pushedAt: '2026-12-20T00:00:00Z',
            htmlUrl: 'https://github.com/jlthompson96/ATLAS',
        });
        expect(globalThis.fetch).toHaveBeenCalledTimes(ALLOWED_REPOS.length);
        expect(globalThis.fetch.mock.calls[0][1].headers.Authorization).toBeUndefined();
    });

    test('sends a GitHub token when GITHUB_TOKEN is present', async () => {
        process.env.GITHUB_TOKEN = 'test-token';
        globalThis.fetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => githubRepoPayload('ATLAS'),
        });

        const res = createResponse();
        await handler({ method: 'GET', query: { repo: 'ATLAS' } }, res);

        expect(res.body.repos.ATLAS.language).toBe('Python');
        expect(globalThis.fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer test-token');
    });

    test('rejects repos that are not on the portfolio allowlist', async () => {
        const res = createResponse();
        await handler({ method: 'GET', query: { repo: 'not-a-portfolio-repo' } }, res);

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe('repo_not_allowed');
        expect(globalThis.fetch).not.toHaveBeenCalled();
    });

    test('keeps successful repos when GitHub rate-limits or fails another repo', async () => {
        globalThis.fetch.mockImplementation(async (url) => {
            const repo = String(url).split('/').pop();
            if (repo === 'ATLAS') {
                return { ok: false, status: 403, json: async () => ({ message: 'rate limit' }) };
            }
            if (repo === 'HolocronAI') {
                throw new Error('network down');
            }
            return {
                ok: true,
                status: 200,
                json: async () => githubRepoPayload(repo),
            };
        });

        const res = createResponse();
        await handler({ method: 'GET', query: {} }, res);

        expect(res.statusCode).toBe(200);
        expect(res.body.repos.ATLAS).toBeUndefined();
        expect(res.body.repos.HolocronAI).toBeUndefined();
        expect(res.body.repos.Space_Exploration.language).toBe('Python');
        expect(res.body.errors.ATLAS).toBe('rate_limited');
        expect(res.body.errors.HolocronAI).toBe('unavailable');
    });

    test('rejects non-GET methods', async () => {
        const res = createResponse();
        await handler({ method: 'POST', query: {} }, res);

        expect(res.statusCode).toBe(405);
        expect(globalThis.fetch).not.toHaveBeenCalled();
    });
});
