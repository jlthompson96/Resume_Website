import { useMemo } from 'react';
import { Box, Typography, CardActions, Button } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { projects } from '../data';
import { tagsMatchSelectedSkills } from '../utils/skillMatch';
import { getRepoStats } from '../utils/githubStats';
import { useSkillFilter } from '../context/SkillFilterContext';
import { usePortfolioUi } from '../context/PortfolioUiContext';
import { useGithubStats } from '../hooks/useGithubStats';
import FilterBanner from './FilterBanner';
import GithubMeta from './GithubMeta';
import ProjectDeepDive from './ProjectDeepDive';

function Projects() {
    const { selectedSkills, isFiltering } = useSkillFilter();
    const statsByRepo = useGithubStats();
    const { activeProjectId, openProject, closeProject, setActiveProjectId } = usePortfolioUi();

    const visibleProjects = useMemo(
        () =>
            projects.filter((project) =>
                tagsMatchSelectedSkills(project.skillTags || project.technologies, selectedSkills)
            ),
        [selectedSkills]
    );

    const siblingProjects = visibleProjects.length ? visibleProjects : projects;
    const activeIndex = siblingProjects.findIndex((project) => project.id === activeProjectId);
    const activeProject = projects.find((project) => project.id === activeProjectId) || null;

    const showSibling = (direction) => {
        if (!siblingProjects.length) {
            return;
        }
        const currentIndex = activeIndex >= 0 ? activeIndex : 0;
        const nextIndex = (currentIndex + direction + siblingProjects.length) % siblingProjects.length;
        setActiveProjectId(siblingProjects[nextIndex].id);
    };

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
                    const stats = getRepoStats(statsByRepo, project.repo);

                    return (
                        <Box
                            key={project.id}
                            className={`project-card ${matches ? 'filter-match' : 'filter-miss'}`}
                            data-match={matches ? 'true' : 'false'}
                            onClick={() => openProject(project.id)}
                            sx={{
                                p: 3,
                                display: isFiltering && !matches ? 'none' : 'flex',
                                flexDirection: 'column',
                                cursor: 'pointer',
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
                            <GithubMeta stats={stats} compact />
                            <CardActions sx={{ mt: 'auto', pt: 2, px: 0 }}>
                                <Button
                                    startIcon={<VisibilityIcon />}
                                    size="small"
                                    className="no-print"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        openProject(project.id);
                                    }}
                                >
                                    View Details
                                </Button>
                                <Button
                                    startIcon={<GitHubIcon />}
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    size="small"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    GitHub
                                </Button>
                            </CardActions>
                        </Box>
                    );
                })}
            </Box>
            {isFiltering && visibleProjects.length === 0 && (
                <Typography className="no-print" sx={{ mt: 2, color: 'var(--color-text-secondary)' }}>
                    No projects match the selected skills.
                </Typography>
            )}
            <ProjectDeepDive
                open={Boolean(activeProject)}
                project={activeProject}
                stats={activeProject ? getRepoStats(statsByRepo, activeProject.repo) : null}
                onClose={closeProject}
                onPrevious={() => showSibling(-1)}
                onNext={() => showSibling(1)}
                hasSiblings={visibleProjects.length > 1}
            />
        </Box>
    );
}

export default Projects;
