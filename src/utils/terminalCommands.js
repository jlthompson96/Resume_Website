import {
    formatAboutSummary,
    formatContactInfo,
    formatExperienceTimeline,
    formatProjectsList,
    formatSkillsList,
    listSkillNames,
    projects,
    resolveProject,
    resolveSkillName,
} from './portfolioCatalog.js';

export const TERMINAL_COMMANDS = [
    { name: 'help', summary: 'List available commands' },
    { name: 'about', summary: 'Concise summary of Joey' },
    { name: 'whoami', summary: 'Concise summary of Joey' },
    { name: 'experience', summary: 'Career timeline overview' },
    { name: 'skills', summary: 'Categorized skills list' },
    { name: 'projects', summary: 'List of projects' },
    { name: 'open', summary: 'Open a project deep dive, e.g. open atlas' },
    { name: 'filter', summary: 'Filter by skill, or filter clear' },
    { name: 'resume', summary: 'Open the inline PDF resume preview' },
    { name: 'contact', summary: 'Print contact info and jump to Contact' },
    { name: 'mode', summary: 'Toggle or set Cyberpunk / Recruiter Mode' },
    { name: 'recruiter', summary: 'Switch to Recruiter Mode' },
    { name: 'cyberpunk', summary: 'Switch to Cyberpunk Mode' },
    { name: 'sound', summary: 'Toggle UI sound effects' },
    { name: 'clear', summary: 'Clear output history' },
    { name: 'exit', summary: 'Close the terminal' },
    { name: 'close', summary: 'Close the terminal' },
];

export const QUICK_COMMANDS = [
    'help',
    'about',
    'experience',
    'skills',
    'projects',
    'resume',
    'contact',
    'mode',
];

const COMMAND_NAMES = TERMINAL_COMMANDS.map((command) => command.name);

export function parseTerminalInput(rawInput) {
    const raw = String(rawInput || '').trim();
    if (!raw) {
        return { raw: '', command: '', args: [], argv: [] };
    }
    const argv = raw.split(/\s+/);
    const command = argv[0].toLowerCase();
    const args = argv.slice(1);
    return { raw, command, args, argv };
}

function uniqueSorted(values) {
    return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function getAutocompleteSuggestions(rawInput) {
    const input = String(rawInput || '');
    const trimmedStart = input.replace(/^\s+/, '');
    if (!trimmedStart) {
        return COMMAND_NAMES;
    }

    const endsWithSpace = /\s$/.test(input);
    const parts = trimmedStart.trim().split(/\s+/);
    const command = (parts[0] || '').toLowerCase();

    if (parts.length === 1 && !endsWithSpace) {
        return COMMAND_NAMES.filter((name) => name.startsWith(command));
    }

    if (command === 'open') {
        const query = endsWithSpace ? '' : parts.slice(1).join(' ').toLowerCase();
        return uniqueSorted(
            projects
                .flatMap((project) => [project.id, project.name])
                .filter((value) => value.toLowerCase().includes(query))
        );
    }

    if (command === 'filter') {
        const query = endsWithSpace ? '' : parts.slice(1).join(' ').toLowerCase();
        const skillNames = ['clear', ...listSkillNames()];
        return uniqueSorted(skillNames.filter((value) => value.toLowerCase().includes(query)));
    }

    if (command === 'mode') {
        const query = endsWithSpace ? '' : parts.slice(1).join(' ').toLowerCase();
        return ['cyberpunk', 'recruiter', 'toggle'].filter((value) => value.startsWith(query));
    }

    return [];
}

export function applyAutocomplete(rawInput, suggestion) {
    const input = String(rawInput || '');
    const trimmedStart = input.replace(/^\s+/, '');
    const endsWithSpace = /\s$/.test(input);
    const parts = trimmedStart.trim() ? trimmedStart.trim().split(/\s+/) : [];

    if (parts.length <= 1 && !endsWithSpace) {
        return `${suggestion} `;
    }

    const command = parts[0];
    return `${command} ${suggestion}`;
}

function helpText() {
    return [
        'Available commands:',
        ...TERMINAL_COMMANDS.map((command) => `  ${command.name.padEnd(12)} ${command.summary}`),
        '',
        'Tips: Tab autocompletes, Up/Down walks history, Esc closes.',
    ].join('\n');
}

function unknownCommand(command) {
    return `Unknown command: ${command}. Type help for a list of commands.`;
}

export function executeTerminalCommand(rawInput, runtime = {}) {
    const parsed = parseTerminalInput(rawInput);
    const {
        recruiterMode = false,
        soundEnabled = false,
        setThemeMode,
        toggleRecruiterMode,
        toggleSound,
        setSkillFilter,
        clearFilters,
        openProject,
        openResumePreview,
        closeTerminal,
        scrollToSection,
        selectedSkills = [],
    } = runtime;

    if (!parsed.command) {
        return { lines: [], parsed };
    }

    const { command, args } = parsed;
    const argText = args.join(' ').trim();

    switch (command) {
        case 'help':
            return { lines: [helpText()], parsed };
        case 'about':
        case 'whoami':
            return { lines: [formatAboutSummary()], parsed };
        case 'experience':
            scrollToSection?.('experience');
            return { lines: [formatExperienceTimeline()], parsed };
        case 'skills':
            scrollToSection?.('skills');
            return { lines: [formatSkillsList()], parsed };
        case 'projects':
            scrollToSection?.('projects');
            return { lines: [formatProjectsList()], parsed };
        case 'open': {
            if (!argText) {
                return {
                    lines: ['Usage: open <project>. Try open atlas, open holocronai, or projects.'],
                    parsed,
                };
            }
            const project = resolveProject(argText);
            if (!project) {
                return {
                    lines: [`No project matched "${argText}". Type projects to list them.`],
                    parsed,
                };
            }
            openProject?.(project.id);
            closeTerminal?.();
            return {
                lines: [`Opening ${project.name}…`],
                parsed,
                close: true,
            };
        }
        case 'filter': {
            if (!argText) {
                const active = selectedSkills.length ? selectedSkills.join(', ') : 'none';
                return {
                    lines: [`Active skill filter: ${active}. Usage: filter <skill> or filter clear.`],
                    parsed,
                };
            }
            if (argText.toLowerCase() === 'clear') {
                clearFilters?.();
                return { lines: ['Skill filter cleared.'], parsed };
            }
            const skill = resolveSkillName(argText);
            if (!skill) {
                return {
                    lines: [`No skill matched "${argText}". Try filter React, filter Java, or skills.`],
                    parsed,
                };
            }
            setSkillFilter?.(skill);
            scrollToSection?.('experience');
            return { lines: [`Filtering experience and projects by ${skill}.`], parsed };
        }
        case 'resume':
            openResumePreview?.();
            closeTerminal?.();
            return { lines: ['Opening resume preview…'], parsed, close: true };
        case 'contact':
            scrollToSection?.('contact');
            return {
                lines: [
                    formatContactInfo(),
                    'Jumped to the Contact section. You can also use the form there.',
                ],
                parsed,
            };
        case 'mode': {
            const requested = argText.toLowerCase();
            if (!requested || requested === 'toggle') {
                toggleRecruiterMode?.();
                const next = recruiterMode ? 'Cyberpunk Mode' : 'Recruiter Mode';
                return { lines: [`Switched to ${next}.`], parsed };
            }
            if (requested === 'recruiter') {
                setThemeMode?.('recruiter');
                return { lines: ['Switched to Recruiter Mode.'], parsed };
            }
            if (requested === 'cyberpunk') {
                setThemeMode?.('cyberpunk');
                return { lines: ['Switched to Cyberpunk Mode.'], parsed };
            }
            return { lines: ['Usage: mode, mode recruiter, or mode cyberpunk.'], parsed };
        }
        case 'recruiter':
            setThemeMode?.('recruiter');
            return { lines: ['Switched to Recruiter Mode.'], parsed };
        case 'cyberpunk':
            setThemeMode?.('cyberpunk');
            return { lines: ['Switched to Cyberpunk Mode.'], parsed };
        case 'sound': {
            toggleSound?.();
            return {
                lines: [`UI sounds ${soundEnabled ? 'muted' : 'enabled'}.`],
                parsed,
            };
        }
        case 'clear':
            return { lines: [], parsed, clear: true };
        case 'exit':
        case 'close':
            closeTerminal?.();
            return { lines: ['Closing terminal…'], parsed, close: true };
        default:
            return { lines: [unknownCommand(parsed.command)], parsed };
    }
}

export function isEditableTarget(target) {
    if (!target || typeof target !== 'object') {
        return false;
    }
    const element = target;
    const tag = String(element.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return true;
    }
    if (element.isContentEditable) {
        return true;
    }
    return Boolean(element.closest?.('[contenteditable="true"]'));
}

export function shouldIgnoreTerminalHotkey(event) {
    if (!event) {
        return true;
    }
    const key = event.key;
    const isModK = (event.metaKey || event.ctrlKey) && String(key).toLowerCase() === 'k';
    if (isModK) {
        return false;
    }
    const isBacktick = key === '`' || key === '~' || event.code === 'Backquote';
    if (!isBacktick) {
        return true;
    }
    return isEditableTarget(event.target);
}
