const GITHUB_OWNER = 'jlthompson96';

export const ALLOWED_REPOS = [
    'ATLAS',
    'HolocronAI',
    'Space_Exploration',
    '9erPark',
    'BullRun_Frontend',
];

const CACHE_CONTROL = 'public, s-maxage=3600, stale-while-revalidate=86400';
const GITHUB_API = 'https://api.github.com';

function sendJson(res, status, body) {
    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.setHeader('CDN-Cache-Control', CACHE_CONTROL);
    res.setHeader('Vercel-CDN-Cache-Control', CACHE_CONTROL);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (typeof res.status === 'function') {
        res.status(status);
    } else {
        res.statusCode = status;
    }
    if (typeof res.json === 'function') {
        res.json(body);
        return;
    }
    res.end(JSON.stringify(body));
}

function githubHeaders() {
    const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'jlthompson96-Resume-Website',
        'X-GitHub-Api-Version': '2022-11-28',
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}

function normalizeRepo(payload, repo) {
    if (!payload || typeof payload !== 'object') {
        return null;
    }
    return {
        name: repo,
        stars: Number.isFinite(payload.stargazers_count) ? payload.stargazers_count : 0,
        language: payload.language || null,
        updatedAt: payload.updated_at || null,
        pushedAt: payload.pushed_at || null,
        htmlUrl: payload.html_url || `https://github.com/${GITHUB_OWNER}/${repo}`,
    };
}

async function fetchRepo(repo, fetchImpl) {
    const response = await fetchImpl(`${GITHUB_API}/repos/${GITHUB_OWNER}/${repo}`, {
        headers: githubHeaders(),
    });

    if (response.status === 403 || response.status === 429) {
        return { repo, error: 'rate_limited', status: response.status };
    }
    if (!response.ok) {
        return { repo, error: 'unavailable', status: response.status };
    }

    const payload = await response.json();
    const normalized = normalizeRepo(payload, repo);
    if (!normalized) {
        return { repo, error: 'invalid_payload', status: response.status };
    }
    return { repo, data: normalized };
}

export default async function handler(req, res) {
    if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
        sendJson(res, 405, { error: 'method_not_allowed', repos: {} });
        return;
    }

    const requested = typeof req.query?.repo === 'string' ? req.query.repo : null;
    if (requested && !ALLOWED_REPOS.includes(requested)) {
        sendJson(res, 400, { error: 'repo_not_allowed', repos: {} });
        return;
    }

    const reposToFetch = requested ? [requested] : ALLOWED_REPOS;
    const fetchImpl = globalThis.fetch;
    const repos = {};
    const errors = {};

    const results = await Promise.all(
        reposToFetch.map(async (repo) => {
            try {
                return await fetchRepo(repo, fetchImpl);
            } catch {
                return { repo, error: 'unavailable' };
            }
        })
    );

    results.forEach((result) => {
        if (result.data) {
            repos[result.repo] = result.data;
        } else if (result.error) {
            errors[result.repo] = result.error;
        }
    });

    sendJson(res, 200, {
        owner: GITHUB_OWNER,
        repos,
        errors,
    });
}
