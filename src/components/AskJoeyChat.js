import { useEffect, useRef, useState } from 'react';
import {
    Box,
    Chip,
    Fab,
    IconButton,
    Paper,
    Typography,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePortfolioUi } from '../context/PortfolioUiContext';
import { useSkillFilter } from '../context/SkillFilterContext';
import { STARTER_PROMPTS } from '../utils/askJoey';
import { askJoey } from '../utils/askJoeyClient';
import { resolveSkillName } from '../utils/portfolioCatalog';
import { scrollToSection } from '../utils/scrollToSection';
import { playClickTone } from '../utils/uiSounds';

function AskJoeyChat() {
    const inputRef = useRef(null);
    const listRef = useRef(null);
    const messageIdRef = useRef(0);
    const { recruiterMode, reducedMotion, soundEnabled } = useAppPreferences();
    const { setSkillFilter } = useSkillFilter();
    const {
        chatOpen,
        toggleChat,
        closeChat,
        openProject,
        openResumePreview,
        terminalOpen,
        resumePreviewOpen,
        activeProjectId,
    } = usePortfolioUi();
    const overlayOpen = terminalOpen || resumePreviewOpen || Boolean(activeProjectId);
    const [draft, setDraft] = useState('');
    const [pending, setPending] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            role: 'assistant',
            text: "Hi — I'm a grounded guide to Joey Thompson's portfolio. Ask about his current role, ATLAS, HolocronAI, skills, education, resume, or how to get in touch.",
            actions: [],
        },
    ]);

    useEffect(() => {
        if (chatOpen) {
            inputRef.current?.focus();
        }
    }, [chatOpen]);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [messages, chatOpen]);

    const runAction = (action) => {
        if (!action) {
            return;
        }
        if (soundEnabled) {
            playClickTone();
        }
        if (action.type === 'open-project' && action.projectId) {
            closeChat();
            openProject(action.projectId);
            return;
        }
        if (action.type === 'preview-resume') {
            closeChat();
            openResumePreview();
            return;
        }
        if (action.type === 'filter-skill' && action.skill) {
            const skill = resolveSkillName(action.skill) || action.skill;
            setSkillFilter(skill);
            scrollToSection('experience', { reducedMotion, recruiterMode });
            return;
        }
        if (action.type === 'jump-section' && action.sectionId) {
            scrollToSection(action.sectionId, { reducedMotion, recruiterMode });
        }
    };

    const submitQuestion = async (question) => {
        const text = String(question || '').trim();
        if (!text || pending) {
            return;
        }
        if (soundEnabled) {
            playClickTone();
        }
        messageIdRef.current += 1;
        const userMessage = { id: `user-${messageIdRef.current}`, role: 'user', text, actions: [] };
        setMessages((current) => [...current, userMessage]);
        setDraft('');
        setPending(true);
        const answer = await askJoey(text);
        messageIdRef.current += 1;
        setMessages((current) => [
            ...current,
            {
                id: `assistant-${messageIdRef.current}`,
                role: 'assistant',
                text: answer.text,
                actions: answer.actions || [],
            },
        ]);
        setPending(false);
    };

    return (
        <Box className="ask-joey-widget no-print" sx={{ display: overlayOpen ? 'none' : 'block' }}>
            {chatOpen ? (
                <Paper
                    className="ask-joey-panel"
                    role="dialog"
                    aria-modal="false"
                    aria-labelledby="ask-joey-title"
                    elevation={recruiterMode ? 4 : 0}
                    sx={{
                        position: 'fixed',
                        right: { xs: 12, sm: 20 },
                        bottom: { xs: 84, sm: 92 },
                        width: { xs: 'calc(100vw - 24px)', sm: 380 },
                        maxWidth: 380,
                        maxHeight: { xs: 'min(70vh, 560px)', sm: 560 },
                        display: 'flex',
                        flexDirection: 'column',
                        zIndex: 1200,
                        background: 'var(--color-paper)',
                        color: 'var(--color-text)',
                        border: '1px solid var(--color-border)',
                        boxShadow: recruiterMode ? '0 10px 30px rgba(15, 39, 68, 0.16)' : 'var(--card-glow)',
                        backgroundImage: 'none',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            px: 1.5,
                            py: 1,
                            flexShrink: 0,
                            borderBottom: '1px solid var(--color-border-muted)',
                        }}
                    >
                        <Typography id="ask-joey-title" sx={{ fontWeight: 700, color: 'var(--color-text)' }}>
                            Ask about Joey
                        </Typography>
                        <IconButton onClick={closeChat} aria-label="Close Ask about Joey" sx={{ color: 'var(--color-text)' }}>
                            <CloseIcon />
                        </IconButton>
                    </Box>
                    <Box
                        ref={listRef}
                        sx={{
                            px: 1.5,
                            py: 1.25,
                            overflow: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1,
                            flex: 1,
                            minHeight: 0,
                        }}
                    >
                        {messages.map((message) => (
                            <Box
                                key={message.id}
                                sx={{
                                    alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
                                    maxWidth: '92%',
                                    p: 1.1,
                                    background: message.role === 'user' ? 'var(--color-bg)' : 'transparent',
                                    border: '1px solid var(--color-border-muted)',
                                }}
                            >
                                <Typography sx={{ whiteSpace: 'pre-wrap', fontSize: '0.88rem', color: 'var(--color-text)' }}>
                                    {message.text}
                                </Typography>
                                {message.actions?.length ? (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1 }}>
                                        {message.actions.map((action) => (
                                            <Chip
                                                key={action.id || action.label}
                                                label={action.label}
                                                clickable
                                                onClick={() => runAction(action)}
                                                sx={{
                                                    background: recruiterMode ? '#0f2744' : 'var(--chip-bg)',
                                                    color: recruiterMode ? '#ffffff' : 'var(--chip-color)',
                                                    border: '1px solid var(--color-border)',
                                                    '& .MuiChip-label': { color: 'inherit' },
                                                }}
                                            />
                                        ))}
                                    </Box>
                                ) : null}
                            </Box>
                        ))}
                        {pending ? (
                            <Typography sx={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                                Looking through the portfolio…
                            </Typography>
                        ) : null}
                    </Box>
                    <Box
                        sx={{
                            px: 1.5,
                            pb: 1,
                            display: 'flex',
                            flexWrap: { xs: 'nowrap', sm: 'wrap' },
                            gap: 0.75,
                            overflowX: { xs: 'auto', sm: 'visible' },
                            flexShrink: 0,
                            minHeight: 40,
                        }}
                    >
                        {STARTER_PROMPTS.map((prompt) => (
                            <Chip
                                key={prompt}
                                label={prompt}
                                clickable
                                onClick={() => submitQuestion(prompt)}
                                sx={{
                                    background: recruiterMode ? '#e8eef5' : 'var(--color-bg)',
                                    color: 'var(--color-text)',
                                    border: '1px solid var(--color-border)',
                                    height: 'auto',
                                    flexShrink: 0,
                                    '& .MuiChip-label': { whiteSpace: { xs: 'nowrap', sm: 'normal' }, py: 0.5 },
                                }}
                            />
                        ))}
                    </Box>
                    <Box
                        component="form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            submitQuestion(draft);
                        }}
                        sx={{ display: 'flex', gap: 1, px: 1.5, pb: 1.5, flexShrink: 0 }}
                    >
                        <Box
                            component="input"
                            ref={inputRef}
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            aria-label="Ask Joey a question"
                            placeholder="Ask about Joey"
                            maxLength={500}
                            sx={{
                                flex: 1,
                                border: '1px solid var(--color-border)',
                                background: 'var(--color-bg)',
                                color: 'var(--color-text)',
                                px: 1.25,
                                py: 1,
                                font: 'inherit',
                            }}
                        />
                        <IconButton
                            type="submit"
                            aria-label="Send question"
                            disabled={pending || !draft.trim()}
                            sx={{ color: 'var(--color-primary)' }}
                        >
                            <SendIcon />
                        </IconButton>
                    </Box>
                </Paper>
            ) : null}
            <Fab
                className="ask-joey-launcher"
                color="primary"
                aria-label={chatOpen ? 'Hide Ask about Joey chat' : 'Open Ask about Joey'}
                onClick={() => {
                    if (soundEnabled) {
                        playClickTone();
                    }
                    toggleChat();
                }}
                sx={{
                    position: 'fixed',
                    right: { xs: 12, sm: 20 },
                    bottom: { xs: 16, sm: 20 },
                    zIndex: 1200,
                    background: recruiterMode ? '#0f2744' : undefined,
                    boxShadow: recruiterMode ? 'none' : 'var(--card-hover-glow)',
                    transition: reducedMotion ? 'none' : undefined,
                }}
            >
                {chatOpen ? <CloseIcon /> : <ChatIcon />}
            </Fab>
        </Box>
    );
}

export default AskJoeyChat;
