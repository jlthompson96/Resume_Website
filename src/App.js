import { Container, ThemeProvider, CssBaseline, Box } from '@mui/material';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Experience from './components/Experience';
import Projects from './components/Projects';
import SocialLinks from './components/SocialLinks';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Reveal from './components/Reveal';
import TerminalOverlay from './components/TerminalOverlay';
import AskJoeyChat from './components/AskJoeyChat';
import { AppPreferencesProvider, useAppPreferences } from './context/AppPreferencesContext';
import { SkillFilterProvider } from './context/SkillFilterContext';
import { PortfolioUiProvider } from './context/PortfolioUiContext';
import { cyberpunkTheme, recruiterTheme } from './theme';

const sectionSx = { scrollMarginTop: '88px' };

function AppShell() {
    const { recruiterMode, motionEnabled } = useAppPreferences();
    const theme = recruiterMode ? recruiterTheme : cyberpunkTheme;

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Navigation />
            <Container
                maxWidth="lg"
                className="print-root"
                sx={{ position: 'relative', overflow: 'hidden', pb: { xs: 10, sm: 8 } }}
            >
                <Box
                    className="decorative-bg"
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'var(--pulse-bg)',
                        zIndex: -1,
                        animation: motionEnabled ? 'pulse 4s infinite' : 'none',
                    }}
                />
                <Box id="home" className="print-section" sx={sectionSx}>
                    <Header />
                </Box>
                <Box id="skills" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Skills />
                    </Reveal>
                </Box>
                <Box id="certifications" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Certifications />
                    </Reveal>
                </Box>
                <Box id="experience" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Experience />
                    </Reveal>
                </Box>
                <Box id="education" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Education />
                    </Reveal>
                </Box>
                <Box id="projects" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Projects />
                    </Reveal>
                </Box>
                <Box id="contact" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <Contact />
                    </Reveal>
                </Box>
                <Box id="links" className="print-section" sx={sectionSx}>
                    <Reveal>
                        <SocialLinks />
                    </Reveal>
                </Box>
            </Container>
            <TerminalOverlay />
            <AskJoeyChat />
        </ThemeProvider>
    );
}

function App() {
    return (
        <AppPreferencesProvider>
            <SkillFilterProvider>
                <PortfolioUiProvider>
                    <AppShell />
                </PortfolioUiProvider>
            </SkillFilterProvider>
        </AppPreferencesProvider>
    );
}

export default App;
