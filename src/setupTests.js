import '@testing-library/jest-dom/vitest';
import { resetGithubStatsCache } from './utils/githubStats';

class MockIntersectionObserver {
    constructor(callback) {
        this.callback = callback;
    }

    observe() {}

    unobserve() {}

    disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;
window.HTMLElement.prototype.scrollIntoView = () => {};

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
    }),
});

beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'cyberpunk';
    document.documentElement.dataset.reducedMotion = 'false';
    resetGithubStatsCache();
    globalThis.fetch = vi.fn(() => Promise.reject(new Error('network unavailable')));
    Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
            writeText: async () => {},
        },
    });
});
