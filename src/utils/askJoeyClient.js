import { answerQuestion, sanitizeQuestion } from './askJoey.js';

export async function askJoey(question, fetchImpl = globalThis.fetch) {
    const local = answerQuestion(question);
    const sanitized = sanitizeQuestion(question);

    if (typeof fetchImpl !== 'function') {
        return { ...local, source: 'local' };
    }

    try {
        const response = await fetchImpl('/api/ask-joey', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ question: sanitized }),
        });
        if (!response || !response.ok) {
            return { ...local, source: 'local' };
        }
        const payload = await response.json();
        if (!payload || typeof payload.answer !== 'string' || !payload.answer.trim()) {
            return { ...local, source: 'local' };
        }
        return {
            text: payload.answer.trim(),
            actions: Array.isArray(payload.actions) ? payload.actions : local.actions,
            source: payload.source === 'llm' ? 'llm' : 'local',
            unknown: Boolean(payload.unknown),
        };
    } catch {
        return { ...local, source: 'local' };
    }
}
