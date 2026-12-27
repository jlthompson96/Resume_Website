let cachedPromise = null;

export function resetGithubStatsCache() {
    cachedPromise = null;
}

export function formatRelativeTime(isoString, now = Date.now()) {
    if (!isoString) {
        return null;
    }
    const then = Date.parse(isoString);
    if (Number.isNaN(then)) {
        return null;
    }

    const deltaSeconds = Math.max(0, Math.round((now - then) / 1000));
    if (deltaSeconds < 45) {
        return 'just now';
    }
    const minutes = Math.round(deltaSeconds / 60);
    if (minutes < 60) {
        return `${minutes} min ago`;
    }
    const hours = Math.round(minutes / 60);
    if (hours < 24) {
        return `${hours} hr ago`;
    }
    const days = Math.round(hours / 24);
    if (days < 30) {
        return `${days} day${days === 1 ? '' : 's'} ago`;
    }
    const months = Math.round(days / 30);
    if (months < 12) {
        return `${months} mo ago`;
    }
    const years = Math.round(days / 365);
    return `${years} yr ago`;
}

export function getRepoStats(statsByRepo, repoName) {
    if (!statsByRepo || !repoName) {
        return null;
    }
    const stats = statsByRepo[repoName];
    if (!stats || typeof stats !== 'object') {
        return null;
    }
    return stats;
}

export async function fetchGithubStats() {
    if (cachedPromise) {
        return cachedPromise;
    }

    cachedPromise = (async () => {
        try {
            if (typeof fetch !== 'function') {
                return {};
            }
            const response = await fetch('/api/github-stats', {
                headers: { Accept: 'application/json' },
            });
            if (!response.ok) {
                return {};
            }
            const payload = await response.json();
            if (!payload || typeof payload !== 'object' || !payload.repos || typeof payload.repos !== 'object') {
                return {};
            }
            return payload.repos;
        } catch {
            return {};
        }
    })();

    return cachedPromise;
}
