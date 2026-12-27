import { Box, Typography, Chip, Tooltip } from '@mui/material';
import TerminalIcon from '@mui/icons-material/Terminal';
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

const skills = [
    {
        name: 'Java',
        url: 'https://docs.oracle.com/en/java/javase/17/docs/api/',
        icon: <FaJava />,
        tooltip: 'Advanced Java programming with modern features',
    },
    {
        name: 'React.js',
        url: 'https://reactjs.org/docs/getting-started.html',
        icon: <SiReact />,
        tooltip: 'Building dynamic UIs with React',
    },
    {
        name: 'Spring Framework',
        url: 'https://docs.spring.io/spring-framework/docs/6.0.x/reference/html/',
        icon: <SiSpring />,
        tooltip: 'Enterprise-grade backend development',
    },
    {
        name: 'Oracle DB',
        url: 'https://docs.oracle.com/en/database/',
        icon: <GrOracle />,
        tooltip: 'Enterprise database management expertise',
    },
    {
        name: 'MongoDB',
        url: 'https://docs.mongodb.com/',
        icon: <SiMongodb />,
        tooltip: 'NoSQL database expertise',
    },
    {
        name: 'Kubernetes',
        url: 'https://kubernetes.io/docs/home/',
        icon: <SiKubernetes />,
        tooltip: 'Container orchestration expertise',
    },
    {
        name: 'OpenShift',
        url: 'https://docs.openshift.com/',
        icon: <SiRedhatopenshift />,
        tooltip: 'Cloud-native development with OpenShift',
    },
    {
        name: 'Jenkins',
        url: 'https://www.jenkins.io/doc/',
        icon: <SiJenkins />,
        tooltip: 'CI/CD pipeline automation',
    },
    {
        name: 'GitHub Actions',
        url: 'https://docs.github.com/en/actions',
        icon: <SiGithubactions />,
        tooltip: 'Automated workflows with GitHub Actions',
    },
    {
        name: 'Harness',
        url: 'https://docs.harness.io/',
        icon: <SiRocket />,
        tooltip: 'Continuous delivery with Harness',
    },
    {
        name: 'Splunk',
        url: 'https://docs.splunk.com/Documentation',
        icon: <SiSplunk />,
        tooltip: 'Log analysis and monitoring',
    },
    {
        name: 'Generative AI',
        url: 'https://openai.com/research/generative-models',
        icon: <TbBrandOpenai />,
        tooltip: 'Exploring AI-driven development',
    }
];

function Skills() {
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
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {skills.map((skill, index) => (
                        <Tooltip key={index} title={skill.tooltip} arrow placement="top">
                            <Chip
                                icon={skill.icon}
                                label={skill.name}
                                clickable
                                component="a"
                                href={skill.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    background: 'var(--chip-bg)',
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
                    ))}
                </Box>
            </Box>
        </Box>
    );
}

export default Skills;
