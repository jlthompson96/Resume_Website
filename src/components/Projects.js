import { Box, Typography, CardActions, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import { projects } from '../data';
import { tagsMatchSelectedSkills } from '../utils/skillMatch';
import { useSkillFilter } from '../context/SkillFilterContext';
import FilterBanner from './FilterBanner';

function Projects() {
    const { selectedSkills, isFiltering } = useSkillFilter();

    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Project Grid
            </Typography>
            <FilterBanner contextLabel="experience and projects" />
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                {projects.map((project) => {
                    const matches = tagsMatchSelectedSkills(
                        project.skillTags || project.technologies,
                        selectedSkills
                    );

                    return (
                        <Box
                            key={project.id}
                            className={`project-card ${matches ? 'filter-match' : 'filter-miss'}`}
                            data-match={matches ? 'true' : 'false'}
                            sx={{
                                p: 3,
                                display: isFiltering && !matches ? 'none' : 'block',
                                background: 'var(--color-paper-translucent)',
                                border: matches && isFiltering
                                    ? '1px solid var(--color-secondary)'
                                    : '1px solid var(--color-border)',
                                boxShadow: matches && isFiltering ? 'var(--card-hover-glow)' : 'var(--card-glow)',
                                '&:hover': {
                                    boxShadow: 'var(--card-hover-glow)',
                                },
                            }}
                        >
                            <Typography variant="h6" sx={{ color: 'var(--color-primary)' }}>
                                {project.name}
                            </Typography>
                            <Typography sx={{ color: 'var(--color-text)' }}>{project.description}</Typography>
                            <Typography sx={{ mt: 1, color: 'var(--color-text-secondary)' }}>
                                Tech: {project.technologies.join(', ')}
                            </Typography>
                            <CardActions sx={{ mt: 2 }}>
                                <Button
                                    startIcon={<GitHubIcon />}
                                    href={project.github}
                                    target="_blank"
                                    size="small"
                                >
                                    GitHub
                                </Button>
                            </CardActions>
                        </Box>
                    );
                })}
            </Box>
            {isFiltering && projects.every((project) => !tagsMatchSelectedSkills(project.skillTags || project.technologies, selectedSkills)) && (
                <Typography className="no-print" sx={{ mt: 2, color: 'var(--color-text-secondary)' }}>
                    No projects match the selected skills.
                </Typography>
            )}
        </Box>
    );
}

export default Projects;
