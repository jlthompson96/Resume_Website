import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const THEME_KEY = 'resume-theme';
const SOUND_KEY = 'resume-ui-sounds';

const AppPreferencesContext = createContext(null);

function readStoredTheme() {
    try {
        return localStorage.getItem(THEME_KEY) === 'recruiter' ? 'recruiter' : 'cyberpunk';
    } catch {
        return 'cyberpunk';
    }
}

function readStoredSounds() {
    try {
        return localStorage.getItem(SOUND_KEY) === 'true';
    } catch {
        return false;
    }
}

function readReducedMotion() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function AppPreferencesProvider({ children }) {
    const [themeMode, setThemeMode] = useState(readStoredTheme);
    const [soundEnabled, setSoundEnabled] = useState(readStoredSounds);
    const [reducedMotion, setReducedMotion] = useState(readReducedMotion);

    useEffect(() => {
        if (typeof window.matchMedia !== 'function') {
            return undefined;
        }
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (event) => setReducedMotion(event.matches);
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = themeMode;
        document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
        try {
            localStorage.setItem(THEME_KEY, themeMode);
        } catch {
            // Ignore storage failures (private mode, quota).
        }
    }, [themeMode, reducedMotion]);

    useEffect(() => {
        try {
            localStorage.setItem(SOUND_KEY, soundEnabled ? 'true' : 'false');
        } catch {
            // Ignore storage failures (private mode, quota).
        }
    }, [soundEnabled]);

    const value = useMemo(
        () => ({
            themeMode,
            recruiterMode: themeMode === 'recruiter',
            toggleRecruiterMode: () =>
                setThemeMode((mode) => (mode === 'recruiter' ? 'cyberpunk' : 'recruiter')),
            setThemeMode: (mode) =>
                setThemeMode(mode === 'recruiter' ? 'recruiter' : 'cyberpunk'),
            soundEnabled,
            toggleSound: () => setSoundEnabled((enabled) => !enabled),
            setSoundEnabled,
            reducedMotion,
            motionEnabled: themeMode !== 'recruiter' && !reducedMotion,
        }),
        [themeMode, soundEnabled, reducedMotion]
    );

    return (
        <AppPreferencesContext.Provider value={value}>
            {children}
        </AppPreferencesContext.Provider>
    );
}

export function useAppPreferences() {
    const context = useContext(AppPreferencesContext);
    if (!context) {
        throw new Error('useAppPreferences must be used within AppPreferencesProvider');
    }
    return context;
}
