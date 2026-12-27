import { Box, Typography, Chip, Tooltip, IconButton } from '@mui/material';
import TerminalIcon from '@mui/icons-material/Terminal';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { FaJava } from 'react-icons/fa';
import {
    SiReact,
    SiSpring,
    SiMongodb,
    SiKubernetes,
    SiRedhatopenshift,
    SiJenkins,
    SiGithubactions,
    SiSplunk,
    SiRocket
} from 'react-icons/si';
import { GrOracle } from 'react-icons/gr';
import { TbBrandOpenai } from 'react-icons/tb';
import { skills } from '../data';
import { useSkillFilter } from '../context/SkillFilterContext';
import FilterBanner from './FilterBanner';

const skillIcons = {
    Java: <FaJava />,
    'React.js': <SiReact />,
    'Spring Framework': <SiSpring />,
    'Oracle DB': <GrOracle />,
    MongoDB: <SiMongodb />,
    Kubernetes: <SiKubernetes />,
    OpenShift: <SiRedhatopenshift />,
    Jenkins: <SiJenkins />,
    'GitHub Actions': <SiGithubactions />,
    Harness: <SiRocket />,
    Splunk: <SiSplunk />,
    'Generative AI': <TbBrandOpenai />,
};

function Skills() {
    const { selectedSkills, toggleSkill } = useSkillFilter();

    return (
        <Box sx={{ py: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                <TerminalIcon sx={{ color: 'var(--color-primary)', fontSize: 40, mr: 1 }} />
                <Typography
                    variant="h4"
                    sx={{ textShadow: 'var(--heading-glow)', color: 'var(--color-text)' }}
                >
                    Skills Interface
                </Typography>
            </Box>
            <FilterBanner contextLabel="experience and projects" />
            <Box
                sx={{
                    p: 3,
                    background: 'var(--color-paper)',
                    border: '2px solid var(--color-border)',
                    boxShadow: 'var(--card-glow)',
                    fontFamily: 'inherit',
                    color: 'var(--color-primary)',
                }}
            >
                <Typography className="no-print" sx={{ mb: 2, color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                    Click a skill to filter matching experience and projects. Use the arrow to open docs.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {skills.map((skill) => {
                        const selected = selectedSkills.includes(skill.name);
                        return (
                            <Box
                                key={skill.name}
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    border: selected ? '2px solid var(--color-secondary)' : '1px solid transparent',
                                    boxShadow: selected ? 'var(--card-hover-glow)' : 'none',
                                }}
                            >
                                <Tooltip title={selected ? `Clear ${skill.name} filter` : `Filter by ${skill.name}`} arrow placement="top">
                                    <Chip
                                        icon={skillIcons[skill.name]}
                                        label={skill.name}
                                        clickable
                                        onClick={() => toggleSkill(skill.name)}
                                        aria-pressed={selected}
                                        aria-label={`${selected ? 'Remove' : 'Filter by'} ${skill.name}`}
                                        sx={{
                                            background: selected ? 'var(--chip-bg-hover)' : 'var(--chip-bg)',
                                            color: 'var(--chip-color)',
                                            fontFamily: 'inherit',
                                            border: '1px solid var(--color-border)',
                                            '&:hover': {
                                                background: 'var(--chip-bg-hover)',
                                                boxShadow: 'var(--card-hover-glow)',
                                            },
                                            transition: 'all 0.3s',
                                            '& .MuiChip-icon': {
                                                color: 'var(--chip-color)',
                                            },
                                        }}
                                    />
                                </Tooltip>
                                <Tooltip title={`Open ${skill.name} docs`} arrow placement="top">
                                    <IconButton
                                        className="no-print"
                                        component="a"
                                        href={skill.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${skill.name} docs`}
                                        size="small"
                                        sx={{ color: 'var(--color-primary)' }}
                                    >
                                        <OpenInNewIcon fontSize="inherit" />
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        );
                    })}
                </Box>
            </Box>
        </Box>
    );
}

export default Skills;
