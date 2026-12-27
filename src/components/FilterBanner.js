import { Box, Button, Chip, Typography } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { useSkillFilter } from '../context/SkillFilterContext';

function FilterBanner({ contextLabel }) {
    const {
        selectedSkills,
        isFiltering,
        clearFilters,
        matchingRoles,
        matchingProjects,
    } = useSkillFilter();

    if (!isFiltering) {
        return null;
    }

    const roleLabel = matchingRoles.length === 1 ? 'role' : 'roles';
    const projectLabel = matchingProjects.length === 1 ? 'project' : 'projects';

    return (
        <Box
            className="filter-banner no-print"
            role="status"
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 1,
                mb: 3,
                p: 1.5,
                border: '1px solid var(--color-border)',
                background: 'var(--color-paper)',
                boxShadow: 'var(--card-glow)',
            }}
        >
            <FilterAltIcon sx={{ color: 'var(--color-primary)', fontSize: 20 }} />
            <Typography sx={{ color: 'var(--color-text)', fontSize: '0.9rem' }}>
                Filtering {contextLabel}: {matchingRoles.length} matching {roleLabel}, {matchingProjects.length} matching {projectLabel}
            </Typography>
            {selectedSkills.map((skill) => (
                <Chip
                    key={skill}
                    label={skill}
                    size="small"
                    sx={{
                        background: 'var(--chip-bg)',
                        color: 'var(--chip-color)',
                        border: '1px solid var(--color-border)',
                    }}
                />
            ))}
            <Button
                size="small"
                onClick={clearFilters}
                sx={{ ml: { sm: 'auto' } }}
            >
                Clear filter
            </Button>
        </Box>
    );
}

export default FilterBanner;
