import { Box, Typography, Divider } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { experiences } from '../data';

function Experience() {
    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Experience Matrix
            </Typography>
            {experiences.map((company, companyIndex) => (
                <Box
                    key={companyIndex}
                    sx={{
                        mb: 4,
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
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <WorkIcon sx={{ color: 'var(--color-primary)', mr: 1 }} />
                        <Box sx={{ flex: 1 }}>
                            <Typography variant="h5" sx={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>
                                {company.company}
                            </Typography>
                            <Typography sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                {company.location} • {company.totalPeriod}
                            </Typography>
                        </Box>
                    </Box>

                    {company.positions.map((position, positionIndex) => (
                        <Box key={positionIndex}>
                            {positionIndex > 0 && (
                                <Divider
                                    sx={{
                                        my: 2,
                                        borderColor: 'var(--color-border-muted)',
                                    }}
                                />
                            )}
                            <Box sx={{ pl: 4 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    {company.positions.length > 1 && (
                                        <TrendingUpIcon
                                            sx={{
                                                color: 'var(--color-secondary)',
                                                mr: 1,
                                                fontSize: '1.2rem'
                                            }}
                                        />
                                    )}
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: company.positions.length > 1 ? 'var(--color-secondary)' : 'var(--color-primary)',
                                            fontWeight: 'bold'
                                        }}
                                    >
                                        {position.title}
                                    </Typography>
                                </Box>
                                <Typography
                                    sx={{ pl: company.positions.length > 1 ? 4 : 0, mb: 1, color: 'var(--color-secondary)' }}
                                >
                                    {position.period}
                                </Typography>
                                <Box sx={{ pl: company.positions.length > 1 ? 4 : 0, color: 'var(--color-text)' }}>
                                    {position.description}
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
            ))}
        </Box>
    );
}

export default Experience;
