import { createTheme } from '@mui/material/styles';

export const cyberpunkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#00e5ff',
        },
        secondary: {
            main: '#ff00e4',
        },
        background: {
            default: '#0a0e17',
            paper: '#1a2332',
        },
        text: {
            primary: '#ffffff',
            secondary: '#b0bec5',
        },
    },
    typography: {
        fontFamily: "'Orbitron','Roboto Mono', monospace",
        h2: {
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
        },
        h4: {
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 600,
        },
        h6: {
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 500,
        },
        body1: {
            fontFamily: "'Roboto Mono', monospace",
            fontSize: '1rem',
        },
        body2: {
            fontFamily: "'Roboto Mono', monospace",
            fontSize: '0.9rem',
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    border: '1px solid #00e5ff',
                    boxShadow: '0 0 10px rgba(0, 229, 255, 0.5)',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 0 20px rgba(0, 229, 255, 0.8)',
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                    textTransform: 'none',
                    background: 'linear-gradient(45deg, #00e5ff, #ff00e4)',
                    color: '#0a0e17',
                    '&:hover': {
                        background: 'linear-gradient(45deg, #ff00e4, #00e5ff)',
                    },
                    '&.Mui-disabled': {
                        background: 'rgba(0, 229, 255, 0.18)',
                        color: 'rgba(255, 255, 255, 0.72)',
                    },
                },
            },
        },
    },
});

export const recruiterTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#0f2744',
        },
        secondary: {
            main: '#1e3a5f',
        },
        background: {
            default: '#ffffff',
            paper: '#f4f6f8',
        },
        text: {
            primary: '#111827',
            secondary: '#374151',
        },
    },
    typography: {
        fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        h2: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontWeight: 700,
        },
        h4: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontWeight: 700,
        },
        h5: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontWeight: 600,
        },
        h6: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontWeight: 600,
        },
        body1: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontSize: '1rem',
            lineHeight: 1.6,
        },
        body2: {
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontSize: '0.95rem',
            lineHeight: 1.55,
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    border: '1px solid #cbd5e1',
                    boxShadow: 'none',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    textTransform: 'none',
                    background: '#0f2744',
                    color: '#ffffff',
                    boxShadow: 'none',
                    '&:hover': {
                        background: '#1e3a5f',
                        boxShadow: 'none',
                    },
                    '&.Mui-disabled': {
                        background: '#d9e3ef',
                        color: '#0f2744',
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});
