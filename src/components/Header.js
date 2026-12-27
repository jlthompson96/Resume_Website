import { useState } from 'react';
import { Box, Typography, Button, Menu, MenuItem, Divider } from '@mui/material';
import GetAppIcon from '@mui/icons-material/GetApp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { playClickTone, playHoverTone } from '../utils/uiSounds';

function Header() {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const { motionEnabled, soundEnabled } = useAppPreferences();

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
        const fileName = format === 'pdf'
            ? 'Joseph_Thompson_Resume.pdf'
            : 'Joseph_Thompson_Resume.docx';

        const link = document.createElement('a');
        link.href = fileName;
        link.download = fileName;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        handleClose();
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
            <Button
                className="no-print"
                variant="contained"
                startIcon={<GetAppIcon />}
                endIcon={<ArrowDropDownIcon />}
                onClick={handleClick}
                onMouseEnter={() => playIfEnabled('hover')}
                sx={{ mt: 2, px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
                Download Resume
            </Button>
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
        </Box>
    );
}

export default Header;
