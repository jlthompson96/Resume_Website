import handler from './ask-joey.js';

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

describe('ask-joey handler', () => {
    const originalFetch = globalThis.fetch;
    const originalKey = process.env.OPENAI_API_KEY;

    beforeEach(() => {
        delete process.env.OPENAI_API_KEY;
        globalThis.fetch = vi.fn();
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
        if (originalKey === undefined) {
            delete process.env.OPENAI_API_KEY;
        } else {
            process.env.OPENAI_API_KEY = originalKey;
        }
    });

    test('returns a local grounded answer when no API key is configured', async () => {
        const res = createResponse();
        await handler({ method: 'POST', body: { question: 'What does Joey do now?' } }, res);
        expect(res.statusCode).toBe(200);
        expect(res.body.source).toBe('local');
        expect(res.body.answer).toMatch(/Wells Fargo/);
        expect(globalThis.fetch).not.toHaveBeenCalled();
    });

    test('falls back to the local engine when the LLM request fails', async () => {
        process.env.OPENAI_API_KEY = 'test-key';
        globalThis.fetch = vi.fn().mockRejectedValue(new Error('upstream down'));
        const res = createResponse();
        await handler({ method: 'POST', body: { question: 'Tell me about ATLAS' } }, res);
        expect(res.statusCode).toBe(200);
        expect(res.body.source).toBe('local');
        expect(res.body.answer).toMatch(/Raspberry Pi 5/);
    });

    test('rejects empty questions and unsupported methods', async () => {
        const empty = createResponse();
        await handler({ method: 'POST', body: { question: '   ' } }, empty);
        expect(empty.statusCode).toBe(400);

        const method = createResponse();
        await handler({ method: 'GET', body: {} }, method);
        expect(method.statusCode).toBe(405);
    });
});
