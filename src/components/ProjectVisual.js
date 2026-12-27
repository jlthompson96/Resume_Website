import { Box } from '@mui/material';

const svgStyle = {
    display: 'block',
    width: '100%',
    height: 'auto',
};

function Frame({ title, children }) {
    return (
        <Box
            className="project-visual"
            sx={{
                border: '1px solid var(--color-border)',
                background: 'var(--color-paper)',
                boxShadow: 'var(--card-glow)',
                overflow: 'hidden',
            }}
        >
            <svg viewBox="0 0 760 230" role="img" aria-label={title} style={svgStyle}>
                <rect width="760" height="230" fill="var(--color-bg)" />
                {children}
            </svg>
        </Box>
    );
}

function Node({ x, y, w, h, label, sub }) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="4"
                fill="var(--color-paper)"
                stroke="var(--color-primary)"
                strokeWidth="1.6"
            />
            <text
                x={x + w / 2}
                y={y + (sub ? 28 : 34)}
                textAnchor="middle"
                fill="var(--color-text)"
                fontSize="13"
                fontFamily="inherit"
            >
                {label}
            </text>
            {sub ? (
                <text
                    x={x + w / 2}
                    y={y + 48}
                    textAnchor="middle"
                    fill="var(--color-text-secondary)"
                    fontSize="11"
                    fontFamily="inherit"
                >
                    {sub}
                </text>
            ) : null}
        </g>
    );
}

function Arrow({ x1, y1, x2, y2, label }) {
    const midX = (x1 + x2) / 2;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 9;
    const leftX = x2 - head * Math.cos(angle - Math.PI / 7);
    const leftY = y2 - head * Math.sin(angle - Math.PI / 7);
    const rightX = x2 - head * Math.cos(angle + Math.PI / 7);
    const rightY = y2 - head * Math.sin(angle + Math.PI / 7);
    const lineEndX = x2 - 8 * Math.cos(angle);
    const lineEndY = y2 - 8 * Math.sin(angle);

    return (
        <g>
            <line x1={x1} y1={y1} x2={lineEndX} y2={lineEndY} stroke="var(--color-secondary)" strokeWidth="1.6" />
            <polygon points={`${x2},${y2} ${leftX},${leftY} ${rightX},${rightY}`} fill="var(--color-secondary)" />
            {label ? (
                <text
                    x={midX}
                    y={Math.max(y1, y2) + 18}
                    textAnchor="middle"
                    fill="var(--color-secondary)"
                    fontSize="10"
                    fontFamily="inherit"
                >
                    {label}
                </text>
            ) : null}
        </g>
    );
}

function AtlasVisual() {
    return (
        <Frame title="ATLAS architecture: browser HUD, Raspberry Pi 5, and Windows LM Studio over WireGuard">
            <text x="24" y="28" fill="var(--color-primary)" fontSize="14" fontFamily="inherit">
                ATLAS · Pi holds secrets · desktop runs the model
            </text>
            <Node x={24} y={78} w={168} h={70} label="Browser HUD" sub="Svelte + TLS" />
            <Arrow x1={192} y1={113} x2={248} y2={113} />
            <Node x={248} y={64} w={196} h={98} label="Raspberry Pi 5" sub="secrets · HUD · voice" />
            <Arrow x1={444} y1={113} x2={512} y2={113} label="WireGuard" />
            <Node x={512} y={64} w={224} h={98} label="Windows desktop" sub="LM Studio · local LLM" />
            <text x="380" y="206" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="12" fontFamily="inherit">
                No cloud speech · no hosted LLM · no telemetry
            </text>
        </Frame>
    );
}

function HolocronVisual() {
    return (
        <Frame title="HolocronAI browser-only flow from chat UI to a local LLM">
            <text x="24" y="28" fill="var(--color-primary)" fontSize="14" fontFamily="inherit">
                HolocronAI · browser only · local model
            </text>
            <Node x={24} y={74} w={188} h={84} label="HolocronAI UI" sub="React 19 · localStorage" />
            <Arrow x1={212} y1={116} x2={286} y2={116} label="/v1 stream" />
            <Node x={286} y={74} w={196} h={84} label="Local LLM server" sub="LM Studio or Ollama" />
            <Arrow x1={482} y1={116} x2={548} y2={116} />
            <Node x={548} y={74} w={188} h={84} label="Personas" sub="chat · debate · missions" />
            <text x="380" y="206" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="12" fontFamily="inherit">
                No backend · chats stay in the browser
            </text>
        </Frame>
    );
}

function SpaceVisual() {
    return (
        <Frame title="Space Exploration flow from the web app to NASA APIs and news">
            <text x="24" y="28" fill="var(--color-primary)" fontSize="14" fontFamily="inherit">
                Space Exploration · NASA open data
            </text>
            <Node x={24} y={88} w={168} h={72} label="Web app" sub="React · Material UI" />
            <Arrow x1={192} y1={108} x2={248} y2={78} />
            <Arrow x1={192} y1={140} x2={248} y2={168} />
            <Node x={248} y={50} w={196} h={56} label="APOD / Mars" sub="NASA APIs" />
            <Node x={248} y={140} w={196} h={56} label="NASA News" sub="RSS feed" />
            <Arrow x1={444} y1={78} x2={516} y2={78} />
            <Arrow x1={444} y1={168} x2={516} y2={168} />
            <Node x={516} y={50} w={220} h={56} label="api.nasa.gov" />
            <Node x={516} y={140} w={220} h={56} label="nasa.gov RSS" />
        </Frame>
    );
}

function ParkVisual() {
    return (
        <Frame title="9erPark flow from building selection to live UNC Charlotte deck availability">
            <text x="24" y="28" fill="var(--color-primary)" fontSize="14" fontFamily="inherit">
                9erPark · UNC Charlotte parking
            </text>
            <Node x={28} y={78} w={180} h={84} label="iOS app" sub="Swift · SwiftUI" />
            <Arrow x1={208} y1={120} x2={276} y2={120} />
            <Node x={276} y={78} w={196} h={84} label="Live deck data" sub="REST parking feed" />
            <Arrow x1={472} y1={120} x2={540} y2={120} />
            <Node x={540} y={78} w={192} h={84} label="Campus decks" sub="availability · stats" />
            <text x="380" y="206" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="12" fontFamily="inherit">
                Capstone app for live parking availability
            </text>
        </Frame>
    );
}

function BullRunVisual() {
    return (
        <Frame title="BullRun architecture: React frontend, Spring Boot API, MongoDB, and market data">
            <text x="24" y="28" fill="var(--color-primary)" fontSize="14" fontFamily="inherit">
                BullRun · portfolio + literacy
            </text>
            <Node x={24} y={80} w={176} h={84} label="React UI" sub="search · portfolio" />
            <Arrow x1={200} y1={122} x2={264} y2={122} />
            <Node x={264} y={80} w={196} h={84} label="Spring Boot API" sub="stock data · users" />
            <Arrow x1={460} y1={104} x2={524} y2={82} />
            <Arrow x1={460} y1={140} x2={524} y2={162} />
            <Node x={524} y={52} w={212} h={58} label="MongoDB" sub="portfolio holdings" />
            <Node x={524} y={134} w={212} h={58} label="Market data" sub="Polygon.io" />
        </Frame>
    );
}

const VISUALS = {
    atlas: AtlasVisual,
    holocronai: HolocronVisual,
    'space-exploration': SpaceVisual,
    '9erpark': ParkVisual,
    bullrun: BullRunVisual,
};

function ProjectVisual({ projectId }) {
    const Visual = VISUALS[projectId];
    if (!Visual) {
        return null;
    }
    return <Visual />;
}

export default ProjectVisual;
