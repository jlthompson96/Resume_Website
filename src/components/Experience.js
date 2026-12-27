import { useMemo, useState } from 'react';
import {
    Box,
    Button,
    Chip,
    Collapse,
    Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WorkIcon from '@mui/icons-material/Work';
import { experiences } from '../data';
import { flattenExperienceRoles, tagsMatchSelectedSkills } from '../utils/skillMatch';
import { useSkillFilter } from '../context/SkillFilterContext';
import { useAppPreferences } from '../context/AppPreferencesContext';
import FilterBanner from './FilterBanner';

function Experience() {
    const roles = useMemo(() => flattenExperienceRoles(experiences), []);
    const mostRecentId = roles[0]?.id;
    const [expandedIds, setExpandedIds] = useState(() => new Set(mostRecentId ? [mostRecentId] : []));
    const { selectedSkills, isFiltering } = useSkillFilter();
    const { recruiterMode, motionEnabled } = useAppPreferences();

    const allExpanded = roles.every((role) => expandedIds.has(role.id));

    const toggleRole = (roleId) => {
        setExpandedIds((current) => {
            const next = new Set(current);
            if (next.has(roleId)) {
                next.delete(roleId);
            } else {
                next.add(roleId);
            }
            return next;
        });
    };

    const expandAll = () => setExpandedIds(new Set(roles.map((role) => role.id)));
    const collapseAll = () => setExpandedIds(new Set());

    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 2, color: 'var(--color-text)' }}
            >
                Experience Matrix
            </Typography>
            <FilterBanner contextLabel="experience and projects" />
            <Box
                className="no-print"
                sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}
            >
                <Button size="small" onClick={expandAll} disabled={allExpanded}>
                    Expand all
                </Button>
                <Button size="small" onClick={collapseAll} disabled={expandedIds.size === 0}>
                    Collapse all
                </Button>
            </Box>
            <Box
                className={`experience-timeline ${isFiltering ? 'is-filtering' : ''}`}
                sx={{ position: 'relative', pl: { xs: 3, sm: 4 } }}
            >
                <Box
                    className="experience-timeline-line"
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        top: 8,
                        bottom: 8,
                        left: { xs: 10, sm: 14 },
                        width: recruiterMode ? 2 : 3,
                        background: recruiterMode
                            ? 'var(--color-border)'
                            : 'linear-gradient(180deg, var(--color-primary), var(--color-secondary))',
                        boxShadow: recruiterMode ? 'none' : '0 0 12px rgba(0, 229, 255, 0.7), 0 0 18px rgba(255, 0, 228, 0.35)',
                    }}
                />
                {roles.map((role, index) => {
                    const matches = tagsMatchSelectedSkills(role.tags, selectedSkills);
                    const expanded = expandedIds.has(role.id) || (isFiltering && matches);
                    const highlightsId = `${role.id}-highlights`;

                    return (
                        <Box
                            key={role.id}
                            className={`experience-role ${matches ? 'filter-match' : 'filter-miss'}`}
                            data-match={matches ? 'true' : 'false'}
                            sx={{
                                position: 'relative',
                                mb: index === roles.length - 1 ? 0 : 3,
                                display: isFiltering && !matches ? 'none' : 'block',
                            }}
                        >
                            <Box
                                className="experience-timeline-node"
                                aria-hidden="true"
                                sx={{
                                    position: 'absolute',
                                    left: { xs: -22, sm: -26 },
                                    top: 22,
                                    width: 14,
                                    height: 14,
                                    borderRadius: '50%',
                                    background: recruiterMode ? 'var(--color-primary)' : 'var(--color-bg)',
                                    border: `2px solid ${index === 0 ? 'var(--color-secondary)' : 'var(--color-primary)'}`,
                                    boxShadow: recruiterMode
                                        ? 'none'
                                        : `0 0 10px ${index === 0 ? 'rgba(255, 0, 228, 0.8)' : 'rgba(0, 229, 255, 0.8)'}`,
                                }}
                            />
                            <Box
                                sx={{
                                    p: { xs: 2, sm: 3 },
                                    background: 'var(--color-paper-translucent)',
                                    border: matches && isFiltering
                                        ? '1px solid var(--color-secondary)'
                                        : '1px solid var(--color-border-muted)',
                                    boxShadow: matches && isFiltering ? 'var(--card-hover-glow)' : 'none',
                                    transition: motionEnabled ? 'all 0.3s' : 'none',
                                    '&:hover': {
                                        background: 'var(--color-paper)',
                                        borderColor: 'var(--color-secondary)',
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
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: { xs: 'column', sm: 'row' },
                                        alignItems: { xs: 'stretch', sm: 'flex-start' },
                                        gap: 1,
                                        mb: 1,
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flex: 1, minWidth: 0 }}>
                                        <WorkIcon sx={{ color: 'var(--color-primary)', mt: 0.4, flexShrink: 0 }} />
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    color: 'var(--color-primary)',
                                                    fontWeight: 'bold',
                                                    overflowWrap: 'anywhere',
                                                }}
                                            >
                                                {role.title}
                                            </Typography>
                                            <Typography sx={{ color: 'var(--color-secondary)' }}>
                                                {role.company}
                                            </Typography>
                                            <Typography sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                                {role.location} • {role.period}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Button
                                        className="no-print experience-toggle"
                                        size="small"
                                        onClick={() => toggleRole(role.id)}
                                        aria-expanded={expanded}
                                        aria-controls={highlightsId}
                                        sx={{ alignSelf: { xs: 'flex-start', sm: 'center' }, flexShrink: 0 }}
                                        endIcon={
                                            <ExpandMoreIcon
                                                sx={{
                                                    transform: expanded ? 'rotate(180deg)' : 'none',
                                                    transition: motionEnabled ? 'transform 0.2s' : 'none',
                                                }}
                                            />
                                        }
                                    >
                                        {expanded ? 'Hide highlights' : 'Show highlights'}
                                    </Button>
                                </Box>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1.5 }}>
                                    {role.tags.map((tag) => (
                                        <Chip
                                            key={tag}
                                            label={tag}
                                            size="small"
                                            sx={{
                                                background: 'var(--color-paper)',
                                                color: 'var(--color-text)',
                                                border: '1px solid var(--color-border-muted)',
                                            }}
                                        />
                                    ))}
                                </Box>
                                <Collapse
                                    in={expanded}
                                    timeout={motionEnabled ? 220 : 0}
                                    className="experience-highlights"
                                    id={highlightsId}
                                >
                                    <Box sx={{ color: 'var(--color-text)' }}>
                                        <ul>
                                            {(role.highlights || []).map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </Box>
                                </Collapse>
                            </Box>
                        </Box>
                    );
                })}
                {isFiltering && roles.every((role) => !tagsMatchSelectedSkills(role.tags, selectedSkills)) && (
                    <Typography className="no-print" sx={{ color: 'var(--color-text-secondary)' }}>
                        No roles match the selected skills.
                    </Typography>
                )}
            </Box>
        </Box>
    );
}

export default Experience;
