import { useMemo, useState } from 'react';
import {
    AppBar,
    Box,
    Button,
    Drawer,
    IconButton,
    Toolbar,
    Tooltip,
    Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import TerminalIcon from '@mui/icons-material/Terminal';
import { useActiveSection } from '../hooks/useActiveSection';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePortfolioUi } from '../context/PortfolioUiContext';
import { playClickTone, playHoverTone } from '../utils/uiSounds';

const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Skills', id: 'skills' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
    { label: 'Links', id: 'links' },
];

function Navigation() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
    const activeSection = useActiveSection(sectionIds);
    const {
        recruiterMode,
        toggleRecruiterMode,
        soundEnabled,
        toggleSound,
        reducedMotion,
    } = useAppPreferences();
    const { openTerminal } = usePortfolioUi();

    const handleOpenDrawer = () => setDrawerOpen(true);
    const handleCloseDrawer = () => setDrawerOpen(false);

    const playIfEnabled = (kind) => {
        if (!soundEnabled) {
            return;
        }
        if (kind === 'hover') {
            playHoverTone();
        } else {
            playClickTone();
        }
    };

    const handleNavigate = (sectionId) => {
        playIfEnabled('click');
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({
                behavior: reducedMotion || recruiterMode ? 'auto' : 'smooth',
                block: 'start',
            });
        }
        handleCloseDrawer();
    };

    const handleToggleRecruiter = () => {
        playIfEnabled('click');
        toggleRecruiterMode();
    };

    const handleToggleSound = () => {
        const nextEnabled = !soundEnabled;
        toggleSound();
        if (nextEnabled) {
            playClickTone();
        }
    };

    const handleOpenTerminal = () => {
        playIfEnabled('click');
        openTerminal();
        handleCloseDrawer();
    };

    const navItemSx = (itemId, mobile = false) => {
        const isActive = activeSection === itemId;
        return {
            color: isActive ? 'var(--color-nav-active)' : 'var(--color-nav)',
            fontSize: mobile ? '1rem' : '0.86rem',
            fontWeight: isActive ? 700 : 500,
            cursor: 'pointer',
            userSelect: 'none',
            borderBottom: isActive ? '2px solid var(--color-nav-active)' : '2px solid transparent',
            pb: 0.25,
            '&:hover': {
                color: 'var(--color-text)',
            },
        };
    };

    const renderNavItem = (item, mobile = false) => (
        <Typography
            key={item.id}
            onClick={() => handleNavigate(item.id)}
            onMouseEnter={() => playIfEnabled('hover')}
            role="button"
            tabIndex={0}
            aria-current={activeSection === item.id ? 'true' : undefined}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleNavigate(item.id);
                }
            }}
            sx={navItemSx(item.id, mobile)}
        >
            {item.label}
        </Typography>
    );

    const preferenceControls = (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Tooltip title={recruiterMode ? 'Switch to Cyberpunk theme' : 'Switch to Recruiter Mode'}>
                <Button
                    className="no-print"
                    size="small"
                    onClick={handleToggleRecruiter}
                    onMouseEnter={() => playIfEnabled('hover')}
                    aria-pressed={recruiterMode}
                    aria-label={recruiterMode ? 'Disable Recruiter Mode' : 'Enable Recruiter Mode'}
                    sx={{
                        minWidth: 0,
                        px: 1.25,
                        py: 0.5,
                        fontSize: '0.75rem',
                        background: recruiterMode ? '#0f2744' : 'transparent',
                        color: recruiterMode ? '#ffffff' : 'var(--color-nav-active)',
                        border: '1px solid var(--color-border)',
                        '&:hover': {
                            background: recruiterMode ? '#1e3a5f' : 'rgba(0, 229, 255, 0.12)',
                        },
                    }}
                >
                    {recruiterMode ? 'Cyberpunk' : 'Recruiter'}
                </Button>
            </Tooltip>
            <Tooltip title="Open terminal (Ctrl+K)">
                <IconButton
                    className="no-print"
                    onClick={handleOpenTerminal}
                    onMouseEnter={() => playIfEnabled('hover')}
                    aria-label="Open terminal"
                    sx={{ color: 'var(--color-nav-active)' }}
                >
                    <TerminalIcon />
                </IconButton>
            </Tooltip>
            <Tooltip title={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}>
                <IconButton
                    className="no-print"
                    onClick={handleToggleSound}
                    aria-pressed={soundEnabled}
                    aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
                    sx={{ color: 'var(--color-nav-active)' }}
                >
                    {soundEnabled ? <VolumeUpIcon /> : <VolumeOffIcon />}
                </IconButton>
            </Tooltip>
        </Box>
    );

    return (
        <>
            <AppBar
                className="site-nav"
                position="sticky"
                sx={{
                    background: 'var(--appbar-bg)',
                    borderBottom: '1px solid var(--color-border-muted)',
                    backdropFilter: recruiterMode ? 'none' : 'blur(6px)',
                    boxShadow: 'none',
                    color: 'var(--color-text)',
                }}
            >
                <Toolbar sx={{ minHeight: 72, px: { xs: 1, sm: 2 }, gap: 1 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            flexGrow: 1,
                            color: 'var(--color-text)',
                            letterSpacing: '0.5px',
                            fontWeight: 600,
                        }}
                    >
                        Joey Thompson
                    </Typography>

                    <Box
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            gap: 2,
                            alignItems: 'center',
                        }}
                    >
                        {navItems.map((item) => renderNavItem(item))}
                    </Box>

                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        {preferenceControls}
                    </Box>

                    <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
                        {preferenceControls}
                    </Box>

                    <IconButton
                        onClick={handleOpenDrawer}
                        sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'var(--color-nav-active)' }}
                        aria-label="open navigation menu"
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Drawer
                className="site-nav"
                anchor="right"
                open={drawerOpen}
                onClose={handleCloseDrawer}
                PaperProps={{
                    sx: {
                        width: 260,
                        background: 'var(--drawer-bg)',
                        borderLeft: '1px solid var(--color-border)',
                    },
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
                    <IconButton onClick={handleCloseDrawer} sx={{ color: 'var(--color-nav-active)' }} aria-label="close navigation menu">
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', px: 3, pb: 2, gap: 1.5 }}>
                    {navItems.map((item) => renderNavItem(item, true))}
                    <Box sx={{ pt: 2, borderTop: '1px solid var(--color-border-muted)' }}>
                        {preferenceControls}
                    </Box>
                </Box>
            </Drawer>
        </>
    );
}

export default Navigation;
