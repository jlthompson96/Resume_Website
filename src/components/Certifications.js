import { Box, Typography, Link } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import { certifications } from '../data';

function Certifications() {
    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Certification Vault
            </Typography>

            {certifications.map((cert, index) => (
                <Box
                    key={index}
                    sx={{
                        mb: 3,
                        p: 3,
                        background: 'var(--color-paper-translucent)',
                        borderLeft: '4px solid var(--color-primary)',
                        border: '1px solid var(--color-border-muted)',
                        transition: 'all 0.3s',
                        '&:hover': {
                            background: 'var(--color-paper)',
                            borderLeftColor: 'var(--color-secondary)',
                        },
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <CloudQueueIcon sx={{ color: '#0078d4', mr: 1 }} />
                        <VerifiedIcon sx={{ color: 'var(--color-primary)', mr: 1 }} />
                        <Typography variant="h6" sx={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>
                            {cert.name}
                        </Typography>
                    </Box>
                    <Typography sx={{ mb: 1, color: 'var(--color-secondary)' }}>
                        {cert.issuer}
                    </Typography>
                    <Link
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        sx={{ color: 'var(--color-text-secondary)' }}
                    >
                        View certification details
                    </Link>
                </Box>
            ))}
        </Box>
    );
}

export default Certifications;
