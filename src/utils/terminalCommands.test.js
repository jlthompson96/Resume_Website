import {
    applyAutocomplete,
    executeTerminalCommand,
    getAutocompleteSuggestions,
    isEditableTarget,
    parseTerminalInput,
    shouldIgnoreTerminalHotkey,
} from './terminalCommands';

function createRuntime(overrides = {}) {
    return {
        recruiterMode: false,
        soundEnabled: false,
        selectedSkills: [],
        setThemeMode: vi.fn(),
        toggleRecruiterMode: vi.fn(),
        toggleSound: vi.fn(),
        setSkillFilter: vi.fn(),
        clearFilters: vi.fn(),
        openProject: vi.fn(),
        openResumePreview: vi.fn(),
        closeTerminal: vi.fn(),
        scrollToSection: vi.fn(),
        ...overrides,
    };
}

test('parses commands and arguments', () => {
    expect(parseTerminalInput('  open ATLAS  ')).toEqual({
        raw: 'open ATLAS',
        command: 'open',
        args: ['ATLAS'],
        argv: ['open', 'ATLAS'],
    });
});

test('help lists the supported commands', () => {
    const result = executeTerminalCommand('help', createRuntime());
    expect(result.lines[0]).toMatch(/Available commands/);
    expect(result.lines[0]).toMatch(/open/);
    expect(result.lines[0]).toMatch(/filter/);
    expect(result.lines[0]).toMatch(/resume/);
});

test('about and whoami summarize Joey from portfolio data', () => {
    const about = executeTerminalCommand('about', createRuntime());
    const whoami = executeTerminalCommand('whoami', createRuntime());
    expect(about.lines[0]).toMatch(/Joey Thompson/);
    expect(about.lines[0]).toMatch(/Wells Fargo/);
    expect(whoami.lines[0]).toBe(about.lines[0]);
});

test('experience, skills, and projects print grounded portfolio lists', () => {
    const runtime = createRuntime();
    expect(executeTerminalCommand('experience', runtime).lines[0]).toMatch(/Senior Software Engineer - SAVP/);
    expect(executeTerminalCommand('skills', runtime).lines[0]).toMatch(/Java/);
    expect(executeTerminalCommand('projects', runtime).lines[0]).toMatch(/ATLAS/);
    expect(runtime.scrollToSection).toHaveBeenCalled();
});

test('open resolves a project, closes the terminal, and opens the deep dive', () => {
    const runtime = createRuntime();
    const result = executeTerminalCommand('open atlas', runtime);
    expect(runtime.openProject).toHaveBeenCalledWith('atlas');
    expect(runtime.closeTerminal).toHaveBeenCalled();
    expect(result.close).toBe(true);
});

test('filter sets and clears the skill filter', () => {
    const runtime = createRuntime();
    executeTerminalCommand('filter React', runtime);
    expect(runtime.setSkillFilter).toHaveBeenCalledWith('React.js');
    executeTerminalCommand('filter clear', runtime);
    expect(runtime.clearFilters).toHaveBeenCalled();
});

test('resume, contact, mode, and sound wire into app state', () => {
    const runtime = createRuntime();
    executeTerminalCommand('resume', runtime);
    expect(runtime.openResumePreview).toHaveBeenCalled();

    const contact = executeTerminalCommand('contact', runtime);
    expect(contact.lines.join('\n')).toMatch(/joeythompson1014@gmail.com/);
    expect(runtime.scrollToSection).toHaveBeenCalledWith('contact');

    executeTerminalCommand('recruiter', runtime);
    expect(runtime.setThemeMode).toHaveBeenCalledWith('recruiter');
    executeTerminalCommand('cyberpunk', runtime);
    expect(runtime.setThemeMode).toHaveBeenCalledWith('cyberpunk');

    executeTerminalCommand('sound', runtime);
    expect(runtime.toggleSound).toHaveBeenCalled();
});

test('unknown commands stay in the terminal with a help hint', () => {
    const result = executeTerminalCommand('dance', createRuntime());
    expect(result.lines[0]).toMatch(/Unknown command/);
    expect(result.close).toBeUndefined();
});

test('autocompletes commands, projects, and skills', () => {
    expect(getAutocompleteSuggestions('he')).toEqual(['help']);
    expect(getAutocompleteSuggestions('open a')).toEqual(expect.arrayContaining(['atlas', 'ATLAS']));
    expect(getAutocompleteSuggestions('filter Re')).toEqual(expect.arrayContaining(['React.js', 'React', 'React 19']));
    expect(applyAutocomplete('open a', 'atlas')).toBe('open atlas');
});

test('ignores backtick shortcuts inside editable fields', () => {
    const input = document.createElement('input');
    expect(isEditableTarget(input)).toBe(true);
    expect(
        shouldIgnoreTerminalHotkey({
            key: '`',
            code: 'Backquote',
            target: input,
        })
    ).toBe(true);
    expect(
        shouldIgnoreTerminalHotkey({
            key: 'k',
            metaKey: true,
            target: input,
        })
    ).toBe(false);
});
