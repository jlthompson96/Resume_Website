import { useEffect, useState } from 'react';
import { Button } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';

async function writeClipboard(value) {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        return;
    }

    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'absolute';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    document.body.removeChild(field);
}

function CopyButton({ value, label }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) {
            return undefined;
        }
        const timer = window.setTimeout(() => setCopied(false), 2000);
        return () => window.clearTimeout(timer);
    }, [copied]);

    const handleCopy = async () => {
        try {
            await writeClipboard(value);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <Button
            className="no-print"
            size="small"
            onClick={handleCopy}
            startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
            aria-label={copied ? `${label} copied` : `Copy ${label}`}
            sx={{ minWidth: 0, px: 1.25, flexShrink: 0, alignSelf: { xs: 'flex-start', sm: 'center' } }}
        >
            {copied ? 'Copied!' : 'Copy'}
        </Button>
    );
}

export default CopyButton;
