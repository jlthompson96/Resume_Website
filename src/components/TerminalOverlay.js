import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Box,
    Chip,
    Dialog,
    IconButton,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import TerminalIcon from '@mui/icons-material/Terminal';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePortfolioUi } from '../context/PortfolioUiContext';
import { useSkillFilter } from '../context/SkillFilterContext';
import { scrollToSection } from '../utils/scrollToSection';
import {
    applyAutocomplete,
    executeTerminalCommand,
    getAutocompleteSuggestions,
    QUICK_COMMANDS,
    shouldIgnoreTerminalHotkey,
} from '../utils/terminalCommands';
import { playClickTone } from '../utils/uiSounds';

const WELCOME_LINES = [
    'Joey Thompson terminal. Type help to list commands.',
    'Shortcuts: Ctrl+K / Cmd+K or ` to toggle, Esc to close.',
];

function TerminalOverlay() {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const inputRef = useRef(null);
    const outputRef = useRef(null);
    const previouslyFocused = useRef(null);
    const {
        recruiterMode,
        reducedMotion,
        soundEnabled,
        setThemeMode,
        toggleRecruiterMode,
        toggleSound,
    } = useAppPreferences();
    const { selectedSkills, setSkillFilter, clearFilters } = useSkillFilter();
    const {
        terminalOpen,
        closeTerminal,
        toggleTerminal,
        openProject,
        openResumePreview,
    } = usePortfolioUi();

    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [lines, setLines] = useState(WELCOME_LINES);
    const [suggestions, setSuggestions] = useState([]);

    const runtime = useMemo(
        () => ({
            recruiterMode,
            soundEnabled,
            selectedSkills,
            setThemeMode,
            toggleRecruiterMode,
            toggleSound,
            setSkillFilter,
            clearFilters,
            openProject,
            openResumePreview,
            closeTerminal,
            scrollToSection: (sectionId) =>
                scrollToSection(sectionId, { reducedMotion, recruiterMode }),
        }),
        [
            recruiterMode,
            soundEnabled,
            selectedSkills,
            setThemeMode,
            toggleRecruiterMode,
            toggleSound,
            setSkillFilter,
            clearFilters,
            openProject,
            openResumePreview,
            closeTerminal,
            reducedMotion,
        ]
    );

    useEffect(() => {
        const onKeyDown = (event) => {
            const isModK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
            const isBacktick = event.key === '`' || event.key === '~' || event.code === 'Backquote';
            if (!isModK && !isBacktick) {
                return;
            }
            if (shouldIgnoreTerminalHotkey(event)) {
                return;
            }
            event.preventDefault();
            toggleTerminal();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [toggleTerminal]);

    useEffect(() => {
        if (!terminalOpen) {
            return undefined;
        }
        previouslyFocused.current = document.activeElement;
        const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
        return () => {
            window.clearTimeout(timer);
            if (previouslyFocused.current && typeof previouslyFocused.current.focus === 'function') {
                previouslyFocused.current.focus();
            }
        };
    }, [terminalOpen]);

    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [lines, terminalOpen]);

    const runCommand = (raw) => {
        const value = String(raw || '').trim();
        if (!value) {
            return;
        }
        if (soundEnabled) {
            playClickTone();
        }
        const result = executeTerminalCommand(value, runtime);
        setHistory((current) => [...current, value]);
        setHistoryIndex(-1);
        setInput('');
        setSuggestions([]);
        if (result.clear) {
            setLines([]);
            return;
        }
        setLines((current) => [...current, `> ${value}`, ...result.lines]);
        if (result.close) {
            closeTerminal();
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            runCommand(input);
            return;
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (!history.length) {
                return;
            }
            const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
            setHistoryIndex(nextIndex);
            setInput(history[nextIndex]);
            return;
        }
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (historyIndex < 0) {
                return;
            }
            const nextIndex = historyIndex + 1;
            if (nextIndex >= history.length) {
                setHistoryIndex(-1);
                setInput('');
                return;
            }
            setHistoryIndex(nextIndex);
            setInput(history[nextIndex]);
            return;
        }
        if (event.key === 'Tab') {
            event.preventDefault();
            const matches = getAutocompleteSuggestions(input);
            setSuggestions(matches);
            if (matches.length === 1) {
                setInput(applyAutocomplete(input, matches[0]));
            } else if (matches.length > 1) {
                setLines((current) => [...current, matches.join('  ')]);
            }
        }
    };

    return (
        <Dialog
            open={terminalOpen}
            onClose={closeTerminal}
            fullWidth
            maxWidth="md"
            fullScreen={fullScreen}
            className="terminal-overlay no-print"
            aria-labelledby="terminal-overlay-title"
            aria-describedby="terminal-overlay-help"
            PaperProps={{
                sx: {
                    background: 'var(--color-paper)',
                    color: 'var(--color-text)',
                    border: '1px solid var(--color-border)',
                    boxShadow: recruiterMode ? 'none' : 'var(--card-glow)',
                    backgroundImage: 'none',
                },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    px: 2,
                    py: 1.25,
                    borderBottom: '1px solid var(--color-border-muted)',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TerminalIcon sx={{ color: 'var(--color-primary)' }} />
                    <Typography id="terminal-overlay-title" variant="h6" sx={{ color: 'var(--color-text)' }}>
                        Terminal
                    </Typography>
                </Box>
                <IconButton onClick={closeTerminal} aria-label="Close terminal" sx={{ color: 'var(--color-text)' }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <Box sx={{ px: 2, pt: 1.5 }}>
                <Typography id="terminal-overlay-help" sx={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                    Ask the site with commands. Mouse and keyboard both work.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.25, mb: 1 }}>
                    {QUICK_COMMANDS.map((command) => (
                        <Chip
                            key={command}
                            label={command}
                            clickable
                            onClick={() => runCommand(command)}
                            aria-label={`Run ${command}`}
                            sx={{
                                background: recruiterMode ? '#e8eef5' : 'var(--chip-bg)',
                                color: recruiterMode ? '#0f2744' : 'var(--chip-color)',
                                border: '1px solid var(--color-border)',
                                fontWeight: 600,
                                '& .MuiChip-label': { color: 'inherit' },
                            }}
                        />
                    ))}
                </Box>
            </Box>
            <Box
                ref={outputRef}
                role="log"
                aria-live="polite"
                sx={{
                    mx: 2,
                    mb: 1.5,
                    p: 1.5,
                    minHeight: { xs: '40vh', sm: 280 },
                    maxHeight: { xs: '50vh', sm: 360 },
                    overflow: 'auto',
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border-muted)',
                    fontFamily: recruiterMode ? 'inherit' : "'Roboto Mono', monospace",
                    whiteSpace: 'pre-wrap',
                }}
            >
                {lines.map((line, index) => (
                    <Typography
                        key={`${index}-${line}`}
                        sx={{
                            color: line.startsWith('>') ? 'var(--color-primary)' : 'var(--color-text)',
                            fontSize: '0.9rem',
                            mb: 0.5,
                        }}
                    >
                        {line}
                    </Typography>
                ))}
            </Box>
            {suggestions.length > 1 ? (
                <Typography sx={{ px: 2, pb: 1, color: 'var(--color-text-secondary)', fontSize: '0.8rem' }}>
                    {suggestions.join(' · ')}
                </Typography>
            ) : null}
            <Box
                component="form"
                onSubmit={(event) => {
                    event.preventDefault();
                    runCommand(input);
                }}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    pb: 2,
                }}
            >
                <Typography aria-hidden="true" sx={{ color: 'var(--color-primary)', fontFamily: 'inherit' }}>
                    &gt;
                </Typography>
                <Box
                    component="input"
                    ref={inputRef}
                    value={input}
                    onChange={(event) => {
                        setInput(event.target.value);
                        setSuggestions([]);
                    }}
                    onKeyDown={handleKeyDown}
                    aria-label="Terminal command"
                    autoComplete="off"
                    spellCheck="false"
                    sx={{
                        flex: 1,
                        border: '1px solid var(--color-border)',
                        background: 'var(--color-bg)',
                        color: 'var(--color-text)',
                        px: 1.25,
                        py: 1,
                        font: 'inherit',
                        outline: 'none',
                    }}
                />
            </Box>
        </Dialog>
    );
}

export default TerminalOverlay;
