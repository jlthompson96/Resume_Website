import { Box, Typography, CardActions, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import { projects } from '../data';

function Projects() {
    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Project Grid
            </Typography>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                {projects.map((project) => (
                    <Box
                        key={project.id}
                        sx={{
                            p: 3,
                            background: 'var(--color-paper-translucent)',
                            border: '1px solid var(--color-border)',
                            boxShadow: 'var(--card-glow)',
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
                ))}
            </Box>
        </Box>
    );
}

export default Projects;
