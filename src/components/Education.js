import { Box, Typography } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { education } from '../data';

function Education() {
    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Knowledge Core
            </Typography>
            {education.map((edu, index) => (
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
                        '& ul': {
                            paddingLeft: '20px',
                            color: 'var(--color-text-secondary)',
                        },
                        '& li': {
                            marginBottom: '8px',
                        },
                    }}
                >
                    <SchoolIcon sx={{ color: 'var(--color-primary)', mr: 1 }} />
                    <Typography variant="h6" sx={{ color: 'var(--color-primary)' }}>
                        {edu.degree}
                    </Typography>
                    <Typography sx={{ color: 'var(--color-secondary)' }}>{edu.institution}</Typography>
                    <Typography sx={{ color: 'var(--color-text-secondary)' }}>{edu.period}</Typography>
                    {edu.highlights?.length ? (
                        <Box sx={{ mt: 1, color: 'var(--color-text)' }}>
                            <ul>
                                {edu.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </Box>
                    ) : null}
                </Box>
            ))}
        </Box>
    );
}

export default Education;
