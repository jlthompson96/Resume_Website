import { Box, Typography } from '@mui/material';
import ContactLinks from './ContactLinks';

function SocialLinks() {
    return (
        <Box sx={{ py: 6, textAlign: 'center' }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', color: 'var(--color-text)' }}
            >
                Neural Network
            </Typography>
            <Typography sx={{ mb: 3, color: 'var(--color-text-secondary)' }}>
                LinkedIn, GitHub, and email from the resume. Copy any link in one click.
            </Typography>
            <ContactLinks />
        </Box>
    );
}

export default SocialLinks;
