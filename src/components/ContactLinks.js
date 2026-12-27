import { Box, Link } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import { contactLinks } from '../data';
import CopyButton from './CopyButton';

const items = [
    {
        key: 'email',
        label: 'Email',
        value: contactLinks.email,
        display: contactLinks.email,
        href: `mailto:${contactLinks.email}`,
        icon: <EmailIcon />,
    },
    {
        key: 'linkedin',
        label: 'LinkedIn',
        value: contactLinks.linkedin,
        display: 'linkedin.com/in/joseph-l-thompson',
        href: contactLinks.linkedin,
        icon: <LinkedInIcon />,
    },
    {
        key: 'github',
        label: 'GitHub',
        value: contactLinks.github,
        display: 'github.com/jlthompson96',
        href: contactLinks.github,
        icon: <GitHubIcon />,
    },
];

function ContactLinks({ compact = false }) {
    return (
        <Box
            className="contact-links"
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 1.25,
                alignItems: compact ? 'stretch' : 'center',
            }}
        >
            {items.map((item) => (
                <Box
                    key={item.key}
                    sx={{
                        display: 'flex',
                        flexWrap: { xs: 'wrap', sm: 'nowrap' },
                        alignItems: 'center',
                        justifyContent: compact ? 'space-between' : 'center',
                        gap: 1,
                        width: '100%',
                        maxWidth: 640,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, flex: 1 }}>
                        <Box sx={{ color: 'var(--color-primary)', display: 'flex' }}>{item.icon}</Box>
                        <Link
                            href={item.href}
                            target={item.key === 'email' ? undefined : '_blank'}
                            rel={item.key === 'email' ? undefined : 'noopener noreferrer'}
                            underline="hover"
                            sx={{
                                color: 'var(--color-text)',
                                overflowWrap: 'anywhere',
                            }}
                        >
                            {item.display}
                        </Link>
                    </Box>
                    <CopyButton value={item.value} label={item.label} />
                </Box>
            ))}
        </Box>
    );
}

export default ContactLinks;
