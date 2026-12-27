import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ProjectVisual from './ProjectVisual';
import GithubMeta from './GithubMeta';

function ProjectDeepDive({
    open,
    project,
    stats,
    onClose,
    onPrevious,
    onNext,
    hasSiblings,
}) {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

    if (!project) {
        return null;
    }

    const titleId = `project-deep-dive-title-${project.id}`;
    const descriptionId = `project-deep-dive-overview-${project.id}`;
    const deepDive = project.deepDive || {};

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
            fullScreen={fullScreen}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className="project-deep-dive-dialog no-print"
        >
            <DialogTitle
                id={titleId}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    pr: 1,
                    color: 'var(--color-text)',
                    background: 'var(--color-paper)',
                }}
            >
                <Box>
                    <Typography component="span" variant="h6" sx={{ color: 'var(--color-primary)' }}>
                        {project.name}
                    </Typography>
                    <Typography sx={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                        Project deep dive
                    </Typography>
                </Box>
                <IconButton onClick={onClose} aria-label={`Close ${project.name} details`}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent
                dividers
                sx={{
                    background: 'var(--color-bg)',
                    color: 'var(--color-text)',
                }}
            >
                <ProjectVisual projectId={project.id} />
                <GithubMeta stats={stats} />
                <Typography id={descriptionId} sx={{ mt: 2, color: 'var(--color-text)' }}>
                    {deepDive.overview || project.description}
                </Typography>
                {deepDive.highlights?.length ? (
                    <Box sx={{ mt: 2.5 }}>
                        <Typography variant="h6" sx={{ color: 'var(--color-secondary)', mb: 1, fontSize: '1rem' }}>
                            Highlights
                        </Typography>
                        <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'var(--color-text)' }}>
                            {deepDive.highlights.map((item) => (
                                <li key={item}>
                                    <Typography sx={{ mb: 0.75 }}>{item}</Typography>
                                </li>
                            ))}
                        </Box>
                    </Box>
                ) : null}
                {deepDive.architecture?.length ? (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="h6" sx={{ color: 'var(--color-secondary)', mb: 1, fontSize: '1rem' }}>
                            Architecture
                        </Typography>
                        <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'var(--color-text)' }}>
                            {deepDive.architecture.map((item) => (
                                <li key={item}>
                                    <Typography sx={{ mb: 0.75 }}>{item}</Typography>
                                </li>
                            ))}
                        </Box>
                    </Box>
                ) : null}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
                    {project.technologies.map((tech) => (
                        <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            sx={{
                                background: 'var(--chip-bg)',
                                color: 'var(--chip-color)',
                                border: '1px solid var(--color-border)',
                            }}
                        />
                    ))}
                </Box>
            </DialogContent>
            <DialogActions
                sx={{
                    px: 2,
                    py: 1.5,
                    flexWrap: 'wrap',
                    gap: 1,
                    justifyContent: 'space-between',
                    background: 'var(--color-paper)',
                }}
            >
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                        startIcon={<ChevronLeftIcon />}
                        onClick={onPrevious}
                        disabled={!hasSiblings}
                        aria-label="Previous project"
                    >
                        Previous
                    </Button>
                    <Button
                        endIcon={<ChevronRightIcon />}
                        onClick={onNext}
                        disabled={!hasSiblings}
                        aria-label="Next project"
                    >
                        Next
                    </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                        startIcon={<GitHubIcon />}
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </Button>
                    {project.live ? (
                        <Button
                            startIcon={<OpenInNewIcon />}
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Live site
                        </Button>
                    ) : null}
                    <Button onClick={onClose}>Close</Button>
                </Box>
            </DialogActions>
        </Dialog>
    );
}

export default ProjectDeepDive;
