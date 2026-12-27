import '@testing-library/jest-dom/vitest';

class MockIntersectionObserver {
    constructor(callback) {
        this.callback = callback;
    }

    observe() {}

    unobserve() {}

    disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;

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
    Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
            writeText: async () => {},
        },
    });
});
