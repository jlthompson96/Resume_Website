import { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Menu,
    MenuItem,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import GetAppIcon from '@mui/icons-material/GetApp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePortfolioUi } from '../context/PortfolioUiContext';
import { playClickTone, playHoverTone } from '../utils/uiSounds';

const PDF_FILE = 'Joseph_Thompson_Resume.pdf';
const DOCX_FILE = 'Joseph_Thompson_Resume.docx';

function downloadResume(format) {
    const fileName = format === 'pdf' ? PDF_FILE : DOCX_FILE;
    const link = document.createElement('a');
    link.href = fileName;
    link.download = fileName;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function Header() {
    const [anchorEl, setAnchorEl] = useState(null);
    const { resumePreviewOpen, openResumePreview, closeResumePreview } = usePortfolioUi();
    const open = Boolean(anchorEl);
    const { motionEnabled, soundEnabled } = useAppPreferences();
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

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

    const handleClick = (event) => {
        playIfEnabled('click');
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleDownload = (format) => {
        playIfEnabled('click');
        downloadResume(format);
        handleClose();
    };

    const handleOpenPreview = () => {
        playIfEnabled('click');
        handleClose();
        openResumePreview();
    };

    const handleClosePreview = () => {
        closeResumePreview();
    };

    return (
        <Box sx={{ py: 6, textAlign: 'center', position: 'relative' }}>
            <Typography
                variant="h2"
                gutterBottom
                className="flicker-name"
                sx={{
                    color: 'var(--color-text)',
                    textShadow: 'var(--name-glow)',
                    animation: motionEnabled ? 'flicker 3s infinite' : 'none',
                }}
            >
                Joey Thompson
            </Typography>
            <Typography
                variant="h5"
                gutterBottom
                sx={{ letterSpacing: '2px', color: 'var(--color-text-secondary)' }}
            >
                Senior Software Engineer | Tech Enthusiast | Fraud Technology
            </Typography>
            <Box
                className="no-print"
                sx={{
                    mt: 2,
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 1.5,
                }}
            >
                <Button
                    variant="contained"
                    startIcon={<VisibilityIcon />}
                    onClick={handleOpenPreview}
                    onMouseEnter={() => playIfEnabled('hover')}
                    sx={{ px: 3, py: 1.5, fontSize: '1.05rem' }}
                >
                    Preview Resume
                </Button>
                <Button
                    variant="contained"
                    startIcon={<GetAppIcon />}
                    endIcon={<ArrowDropDownIcon />}
                    onClick={handleClick}
                    onMouseEnter={() => playIfEnabled('hover')}
                    sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
                >
                    Download Resume
                </Button>
            </Box>
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
            >
                <MenuItem onClick={handleOpenPreview}>
                    <VisibilityIcon sx={{ mr: 1 }} />
                    Preview Resume
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => handleDownload('pdf')}>
                    <PictureAsPdfIcon sx={{ mr: 1 }} />
                    PDF Format
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => handleDownload('docx')}>
                    <DescriptionIcon sx={{ mr: 1 }} />
                    Word Document
                </MenuItem>
            </Menu>
            <Dialog
                open={resumePreviewOpen}
                onClose={handleClosePreview}
                fullWidth
                maxWidth="lg"
                fullScreen={fullScreen}
                aria-labelledby="resume-preview-title"
                className="resume-preview-dialog"
            >
                <DialogTitle
                    id="resume-preview-title"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                        pr: 1,
                    }}
                >
                    Resume preview
                    <IconButton onClick={handleClosePreview} aria-label="Close resume preview">
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers sx={{ p: 0, background: 'var(--color-paper)' }}>
                    <Box
                        sx={{
                            px: 2,
                            py: 1.5,
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1,
                            borderBottom: '1px solid var(--color-border-muted)',
                        }}
                    >
                        <Button
                            size="small"
                            startIcon={<OpenInNewIcon />}
                            href={`/${PDF_FILE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open PDF in new tab
                        </Button>
                        <Button
                            size="small"
                            startIcon={<PictureAsPdfIcon />}
                            onClick={() => downloadResume('pdf')}
                        >
                            Download PDF
                        </Button>
                        <Button
                            size="small"
                            startIcon={<DescriptionIcon />}
                            onClick={() => downloadResume('docx')}
                        >
                            Download DOCX
                        </Button>
                    </Box>
                    <Box
                        component="iframe"
                        title="Joseph Thompson resume PDF preview"
                        src={`/${PDF_FILE}`}
                        sx={{
                            display: 'block',
                            width: '100%',
                            height: { xs: '70vh', sm: '75vh' },
                            border: 0,
                            background: '#ffffff',
                        }}
                    />
                    <Typography sx={{ px: 2, py: 1.5, color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                        If the preview does not load in this browser, open the PDF in a new tab or download a copy.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ px: 2, py: 1.5, flexWrap: 'wrap', gap: 1 }}>
                    <Button onClick={handleClosePreview}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Header;
