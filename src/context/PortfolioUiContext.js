import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { projects } from '../data';

const PortfolioUiContext = createContext(null);

export function PortfolioUiProvider({ children }) {
    const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
    const [activeProjectId, setActiveProjectId] = useState(null);
    const [terminalOpen, setTerminalOpen] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    const openResumePreview = useCallback(() => {
        setChatOpen(false);
        setTerminalOpen(false);
        setResumePreviewOpen(true);
    }, []);

    const closeResumePreview = useCallback(() => {
        setResumePreviewOpen(false);
    }, []);

    const openProject = useCallback((projectId) => {
        const match = projects.find((project) => project.id === projectId);
        if (!match) {
            return false;
        }
        setChatOpen(false);
        setTerminalOpen(false);
        setResumePreviewOpen(false);
        setActiveProjectId(match.id);
        return true;
    }, []);

    const closeProject = useCallback(() => {
        setActiveProjectId(null);
    }, []);

    const openTerminal = useCallback(() => {
        setChatOpen(false);
        setTerminalOpen(true);
    }, []);

    const closeTerminal = useCallback(() => {
        setTerminalOpen(false);
    }, []);

    const toggleTerminal = useCallback(() => {
        setTerminalOpen((open) => {
            const next = !open;
            if (next) {
                setChatOpen(false);
            }
            return next;
        });
    }, []);

    const openChat = useCallback(() => {
        setTerminalOpen(false);
        setChatOpen(true);
    }, []);

    const closeChat = useCallback(() => {
        setChatOpen(false);
    }, []);

    const toggleChat = useCallback(() => {
        setChatOpen((open) => {
            const next = !open;
            if (next) {
                setTerminalOpen(false);
            }
            return next;
        });
    }, []);

    const value = useMemo(
        () => ({
            resumePreviewOpen,
            openResumePreview,
            closeResumePreview,
            activeProjectId,
            openProject,
            closeProject,
            setActiveProjectId,
            terminalOpen,
            openTerminal,
            closeTerminal,
            toggleTerminal,
            chatOpen,
            openChat,
            closeChat,
            toggleChat,
        }),
        [
            resumePreviewOpen,
            openResumePreview,
            closeResumePreview,
            activeProjectId,
            openProject,
            closeProject,
            terminalOpen,
            openTerminal,
            closeTerminal,
            toggleTerminal,
            chatOpen,
            openChat,
            closeChat,
            toggleChat,
        ]
    );

    return (
        <PortfolioUiContext.Provider value={value}>
            {children}
        </PortfolioUiContext.Provider>
    );
}

export function usePortfolioUi() {
    const context = useContext(PortfolioUiContext);
    if (!context) {
        throw new Error('usePortfolioUi must be used within PortfolioUiProvider');
    }
    return context;
}
