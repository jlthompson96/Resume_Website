import { useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';
import emailjs from '@emailjs/browser';
import { useAppPreferences } from '../context/AppPreferencesContext';
import ContactLinks from './ContactLinks';

function Contact() {
    const [sending, setSending] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');
    const { motionEnabled } = useAppPreferences();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        setStatus('');

        const serviceID = 'portfolio_site';
        const templateID = 'template_pdy1ppr';
        const publicKey = 'BfBU5ilkuLlm9zbYY';

        emailjs.send(serviceID, templateID, formData, publicKey)
            .then((response) => {
                console.log('SUCCESS!', response.status, response.text);
                setStatus('Transmission sent successfully!');
                setFormData({ name: '', email: '', message: '' });
            })
            .catch((error) => {
                console.error('FAILED...', error);
                setStatus('Error: Transmission failed.');
            })
            .finally(() => {
                setSending(false);
            });
    };

    return (
        <Box sx={{ py: 6 }}>
            <Typography
                variant="h4"
                gutterBottom
                sx={{ textShadow: 'var(--heading-glow)', mb: 4, color: 'var(--color-text)' }}
            >
                Transmission Hub
            </Typography>
            <Box
                component="form"
                className="contact-form"
                onSubmit={handleSubmit}
                sx={{
                    maxWidth: 500,
                    mx: 'auto',
                    p: 3,
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-paper)',
                }}
            >
                <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    fullWidth
                    sx={{ mb: 2 }}
                    required
                />
                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    fullWidth
                    sx={{ mb: 2 }}
                    required
                />
                <TextField
                    label="Message"
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    fullWidth
                    sx={{ mb: 2 }}
                    required
                />
                <Button type="submit" variant="contained" disabled={sending}>
                    {sending ? 'Encrypting...' : 'Send Transmission'}
                </Button>
                {status && (
                    <Typography
                        className="status-pulse"
                        sx={{
                            mt: 2,
                            color: status.includes('Error') ? 'var(--color-secondary)' : 'var(--color-primary)',
                            animation: motionEnabled ? 'pulse 1s infinite' : 'none',
                        }}
                    >
                        {status}
                    </Typography>
                )}
            </Box>
            <Box sx={{ maxWidth: 500, mx: 'auto', mt: 3 }}>
                <Typography sx={{ mb: 1.5, color: 'var(--color-text-secondary)', textAlign: 'center' }}>
                    Or copy a direct link
                </Typography>
                <ContactLinks compact />
            </Box>
        </Box>
    );
}

export default Contact;
