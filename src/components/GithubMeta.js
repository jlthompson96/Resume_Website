import { Box, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { formatRelativeTime } from '../utils/githubStats';

function GithubMeta({ stats, compact = false }) {
    if (!stats) {
        return null;
    }

    const updatedLabel = formatRelativeTime(stats.pushedAt || stats.updatedAt);
    const items = [];

    if (stats.language) {
        items.push({ key: 'language', label: stats.language });
    }
    if (updatedLabel) {
        items.push({ key: 'updated', label: `Updated ${updatedLabel}` });
    }
    if (Number.isFinite(stats.stars)) {
        items.push({
            key: 'stars',
            label: `${stats.stars} star${stats.stars === 1 ? '' : 's'}`,
            icon: true,
        });
    }

    if (items.length === 0) {
        return null;
    }

    return (
        <Box
            className="github-meta"
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: compact ? 1 : 1.25,
                mt: compact ? 1 : 1.5,
                color: 'var(--color-text-secondary)',
            }}
        >
            {items.map((item) => (
                <Typography
                    key={item.key}
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.4,
                        fontSize: compact ? '0.75rem' : '0.82rem',
                        letterSpacing: '0.02em',
                    }}
                >
                    {item.icon ? <StarIcon sx={{ fontSize: compact ? 13 : 15, color: 'var(--color-primary)' }} /> : null}
                    {item.label}
                </Typography>
            ))}
        </Box>
    );
}

export default GithubMeta;
