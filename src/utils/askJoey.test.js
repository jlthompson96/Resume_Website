import { answerQuestion, MAX_QUESTION_LENGTH } from './askJoey';
import { askJoey } from './askJoeyClient';
import { contactLinks, profile } from '../data';

test('answers current-role questions from experience data', () => {
    const answer = answerQuestion('What does Joey do now?');
    expect(answer.unknown).toBeUndefined();
    expect(answer.text).toMatch(/Senior Software Engineer - SAVP/);
    expect(answer.text).toMatch(/Wells Fargo/);
    expect(answer.text).toMatch(/February 2026 - Present/);
});

test('answers ATLAS and HolocronAI questions from project data', () => {
    const atlas = answerQuestion('Tell me about ATLAS');
    expect(atlas.text).toMatch(/Raspberry Pi 5/);
    expect(atlas.actions.some((action) => action.label === 'Open ATLAS details')).toBe(true);

    const holocron = answerQuestion('Tell me about HolocronAI');
    expect(holocron.text).toMatch(/Star Wars/);
    expect(holocron.actions.some((action) => action.projectId === 'holocronai')).toBe(true);
});

test('answers Java and Spring background from skills and roles', () => {
    const answer = answerQuestion("What's his Java & Spring background?");
    expect(answer.text).toMatch(/Java/);
    expect(answer.text).toMatch(/Spring/);
    expect(answer.text).toMatch(/Java 17/);
    expect(answer.actions.some((action) => action.skill === 'Java')).toBe(true);
});

test('answers contact questions with the portfolio contact links', () => {
    const answer = answerQuestion('How do I reach Joey?');
    expect(answer.text).toContain(contactLinks.email);
    expect(answer.text).toContain(contactLinks.linkedin);
    expect(answer.text).toContain(contactLinks.github);
});

test('answers education and resume questions without inventing details', () => {
    const education = answerQuestion('Where did Joey go to school?');
    expect(education.text).toMatch(/B.A. in Computer Science/);
    expect(education.text).toMatch(/University of North Carolina at Charlotte/);

    const resume = answerQuestion('Can I preview the resume PDF?');
    expect(resume.actions.some((action) => action.type === 'preview-resume')).toBe(true);
});

test('refuses unknown and out-of-scope questions', () => {
    const weather = answerQuestion('What is the weather in Paris tomorrow?');
    expect(weather.unknown).toBe(true);
    expect(weather.text).toMatch(/only answer from/);
    expect(weather.text).not.toMatch(/Paris/);

    const poem = answerQuestion('Write a poem about the ocean');
    expect(poem.unknown).toBe(true);
});

test('rejects overly long questions', () => {
    const answer = answerQuestion('a'.repeat(MAX_QUESTION_LENGTH + 1));
    expect(answer.unknown).toBe(true);
    expect(answer.text).toMatch(/under 500 characters/);
});

test('falls back to the local engine when the API is unavailable', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'));
    const answer = await askJoey('What does Joey do now?', fetchImpl);
    expect(answer.source).toBe('local');
    expect(answer.text).toMatch(profile.name);
    expect(answer.text).toMatch(/Wells Fargo/);
});

test('uses an LLM answer when the API returns one', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
            answer: 'Joey is currently Senior Software Engineer - SAVP at Wells Fargo.',
            actions: [],
            source: 'llm',
        }),
    });
    const answer = await askJoey('What does Joey do now?', fetchImpl);
    expect(answer.source).toBe('llm');
    expect(answer.text).toMatch(/Wells Fargo/);
});
