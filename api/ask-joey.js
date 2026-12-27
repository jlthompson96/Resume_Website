import { answerQuestion, MAX_QUESTION_LENGTH, sanitizeQuestion } from '../src/utils/askJoey.js';
import { buildKnowledgeDump } from '../src/utils/portfolioCatalog.js';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const DEFAULT_MODEL = 'gpt-4o-mini';

function sendJson(res, status, body) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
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

function readBody(req) {
    if (!req) {
        return {};
    }
    if (req.body && typeof req.body === 'object') {
        return req.body;
    }
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch {
            return {};
        }
    }
    return {};
}

function localPayload(question) {
    const local = answerQuestion(question);
    return {
        answer: local.text,
        actions: local.actions || [],
        unknown: Boolean(local.unknown),
        source: 'local',
    };
}

async function askModel(question, apiKey, fetchImpl) {
    const knowledge = buildKnowledgeDump();
    const response = await fetchImpl(OPENAI_URL, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
            temperature: 0.2,
            max_tokens: 400,
            messages: [
                {
                    role: 'system',
                    content: [
                        'You answer questions about Joey Thompson using ONLY the portfolio facts below.',
                        'Never invent dates, employers, metrics, degrees, project details, or contact info.',
                        'If the question is out of scope or not covered, say you can only answer from the portfolio.',
                        'Keep answers concise.',
                        '',
                        knowledge,
                    ].join('\n'),
                },
                { role: 'user', content: question },
            ],
        }),
    });

    if (!response.ok) {
        return null;
    }
    const payload = await response.json();
    const answer = payload?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) {
        return null;
    }
    return answer.trim();
}

export default async function handler(req, res) {
    if (req.method && req.method !== 'POST') {
        sendJson(res, 405, { error: 'method_not_allowed', source: 'local' });
        return;
    }

    const body = readBody(req);
    const question = sanitizeQuestion(body.question);
    if (!question) {
        sendJson(res, 400, { error: 'question_required', ...localPayload('') });
        return;
    }
    if (String(body.question || '').trim().length > MAX_QUESTION_LENGTH) {
        sendJson(res, 400, localPayload(body.question));
        return;
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        sendJson(res, 200, localPayload(question));
        return;
    }

    try {
        const llmAnswer = await askModel(question, apiKey, globalThis.fetch);
        if (!llmAnswer) {
            sendJson(res, 200, localPayload(question));
            return;
        }
        const local = answerQuestion(question);
        sendJson(res, 200, {
            answer: llmAnswer,
            actions: local.actions || [],
            unknown: Boolean(local.unknown),
            source: 'llm',
        });
    } catch {
        sendJson(res, 200, localPayload(question));
    }
}
