import {
    fetchGithubStats,
    formatRelativeTime,
    getRepoStats,
    resetGithubStatsCache,
} from './githubStats';

describe('githubStats helpers', () => {
    beforeEach(() => {
        resetGithubStatsCache();
    });

    test('formats relative update times', () => {
        const now = Date.parse('2026-12-27T12:00:00Z');
        expect(formatRelativeTime('2026-12-27T11:59:40Z', now)).toBe('just now');
        expect(formatRelativeTime('2026-12-27T10:00:00Z', now)).toBe('2 hr ago');
        expect(formatRelativeTime('2026-12-25T12:00:00Z', now)).toBe('2 days ago');
        expect(formatRelativeTime('not-a-date', now)).toBeNull();
    });

    test('returns an empty object when the API is missing or invalid', async () => {
        globalThis.fetch = vi.fn().mockResolvedValue({
            ok: false,
            json: async () => ({}),
        });
        await expect(fetchGithubStats()).resolves.toEqual({});

        resetGithubStatsCache();
        globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
        await expect(fetchGithubStats()).resolves.toEqual({});
    });

    test('reads normalized repo stats and ignores missing entries', async () => {
        globalThis.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                repos: {
                    ATLAS: { language: 'Python', stars: 1, pushedAt: '2026-12-20T00:00:00Z' },
                },
            }),
        });

        const repos = await fetchGithubStats();
        expect(getRepoStats(repos, 'ATLAS').language).toBe('Python');
        expect(getRepoStats(repos, 'HolocronAI')).toBeNull();
        expect(globalThis.fetch).toHaveBeenCalledTimes(1);
        await fetchGithubStats();
        expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    });
});
