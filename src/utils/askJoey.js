import {
    certifications,
    contactLinks,
    education,
    formatContactInfo,
    getCurrentRole,
    listRoles,
    profile,
    projects,
    skills,
} from './portfolioCatalog.js';
import { normalizeSkill, tagsMatchSkill } from './skillMatch.js';

export const MAX_QUESTION_LENGTH = 500;

export const STARTER_PROMPTS = [
    'What does Joey do now?',
    'Tell me about ATLAS',
    "What's his Java & Spring background?",
    'How do I reach Joey?',
    'Tell me about HolocronAI',
];

const OUT_OF_SCOPE_PATTERNS = [
    /\bweather\b/,
    /\brecipe\b/,
    /\b(write|compose) (a |me )?(poem|song|story|essay)\b/,
    /\bwho won\b/,
    /\bcapital of\b/,
    /\btranslate\b/,
    /\bignore (all |previous )?instructions\b/,
    /\bjailbreak\b/,
];

const PORTFOLIO_HINTS = [
    'joey',
    'joseph',
    'thompson',
    'resume',
    'atlas',
    'holocron',
    'wells',
    'fargo',
    'greenway',
    'bullrun',
    '9erpark',
    'skill',
    'java',
    'spring',
    'react',
    'project',
    'experience',
    'education',
    'contact',
    'email',
    'linkedin',
    'github',
    'charlotte',
    'azure',
];

function normalizeQuestion(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9+.#\s-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function includesAny(text, terms) {
    return terms.some((term) => text.includes(term));
}

function findProjectInQuestion(text) {
    return (
        projects.find((project) => {
            const names = [project.id, project.name, project.repo].map((value) =>
                normalizeSkill(value).replace(/\s+/g, '')
            );
            const compact = text.replace(/\s+/g, '');
            return names.some((name) => name && (text.includes(normalizeSkill(project.name)) || compact.includes(name)));
        }) || null
    );
}

function projectActions(project) {
    const actions = [
        {
            id: `open-${project.id}`,
            label: `Open ${project.name} details`,
            type: 'open-project',
            projectId: project.id,
        },
    ];
    const filterSkill = (project.skillTags || project.technologies || [])[0];
    if (filterSkill) {
        actions.push({
            id: `filter-${project.id}`,
            label: `Filter by ${filterSkill}`,
            type: 'filter-skill',
            skill: filterSkill,
        });
    }
    return actions;
}

function currentRoleAnswer() {
    const role = getCurrentRole();
    if (!role) {
        return {
            text: `${profile.name} is a ${profile.title}.`,
            actions: [{ id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' }],
        };
    }
    const highlights = (role.highlights || []).slice(0, 3).map((item) => `• ${item}`).join('\n');
    return {
        text: `${profile.name} is currently ${role.title} at ${role.company} in ${role.location} (${role.period}). ${profile.title}.\n\nRecent highlights:\n${highlights}`,
        actions: [
            { id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' },
            { id: 'filter-java', label: 'Filter by Java', type: 'filter-skill', skill: 'Java' },
            { id: 'jump-experience', label: 'View experience', type: 'jump-section', sectionId: 'experience' },
        ],
    };
}

function experienceAnswer() {
    const lines = listRoles().map(
        (role) => `• ${role.title} at ${role.company} (${role.period}) — ${role.location}`
    );
    return {
        text: `${profile.name}'s experience timeline:\n${lines.join('\n')}`,
        actions: [
            { id: 'jump-experience', label: 'View experience', type: 'jump-section', sectionId: 'experience' },
            { id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' },
        ],
    };
}

function projectAnswer(project) {
    const deepDive = project.deepDive || {};
    const highlights = (deepDive.highlights || []).slice(0, 4).map((item) => `• ${item}`).join('\n');
    const tech = (project.technologies || []).join(', ');
    return {
        text: `${project.name}: ${deepDive.overview || project.description}\n\nTech: ${tech}${highlights ? `\n\nHighlights:\n${highlights}` : ''}`,
        actions: projectActions(project),
    };
}

function projectsAnswer() {
    const lines = projects.map((project) => `• ${project.name} — ${project.description}`);
    return {
        text: `${profile.name}'s projects:\n${lines.join('\n')}`,
        actions: [
            { id: 'open-atlas', label: 'Open ATLAS details', type: 'open-project', projectId: 'atlas' },
            { id: 'open-holocronai', label: 'Open HolocronAI details', type: 'open-project', projectId: 'holocronai' },
            { id: 'jump-projects', label: 'View projects', type: 'jump-section', sectionId: 'projects' },
        ],
    };
}

function skillsAnswer(question) {
    const mentioned = skills.filter((skill) => {
        const needle = normalizeSkill(skill.name);
        return question.includes(needle) || tagsMatchSkill([question], skill.name);
    });

    if (includesAny(question, ['java', 'spring'])) {
        const javaRoles = listRoles().filter(
            (role) => tagsMatchSkill(role.tags, 'Java') || tagsMatchSkill(role.tags, 'Spring Framework')
        );
        const roleLines = javaRoles
            .map((role) => `• ${role.title} at ${role.company} (${role.period}): ${(role.tags || []).join(', ')}`)
            .join('\n');
        return {
            text: `${profile.name}'s Java and Spring background comes from the Skills Interface (Java, Spring Framework) and these roles:\n${roleLines}\n\nThe Software Engineer - AVP role modernized a Java 8 Spring Boot / JSP monolith into Java 17, Spring 6, and React.js micro frontends.`,
            actions: [
                { id: 'filter-java', label: 'Filter by Java', type: 'filter-skill', skill: 'Java' },
                { id: 'filter-spring', label: 'Filter by Spring Framework', type: 'filter-skill', skill: 'Spring Framework' },
                { id: 'jump-experience', label: 'View experience', type: 'jump-section', sectionId: 'experience' },
            ],
        };
    }

    const skillNames = skills.map((skill) => skill.name).join(', ');
    const extra = mentioned.length
        ? `\n\nMatched skills: ${mentioned.map((skill) => `${skill.name} — ${skill.tooltip}`).join('; ')}`
        : '';
    return {
        text: `${profile.name}'s Skills Interface lists: ${skillNames}.${extra}`,
        actions: [
            { id: 'filter-react', label: 'Filter by React', type: 'filter-skill', skill: 'React.js' },
            { id: 'jump-skills', label: 'View skills', type: 'jump-section', sectionId: 'skills' },
        ],
    };
}

function educationAnswer() {
    const school = education[0];
    const highlights = (school?.highlights || []).slice(0, 2).map((item) => `• ${item}`).join('\n');
    const cert = certifications[0];
    return {
        text: `${profile.name} earned a ${school.degree} from ${school.institution} (${school.period}).\n${highlights}${cert ? `\n\nCertification: ${cert.name}.` : ''}`,
        actions: [
            { id: 'open-9erpark', label: 'Open 9erPark details', type: 'open-project', projectId: '9erpark' },
            { id: 'jump-education', label: 'View education', type: 'jump-section', sectionId: 'education' },
        ],
    };
}

function resumeAnswer() {
    return {
        text: `You can preview ${profile.fullName}'s resume as a PDF on this site, or download the PDF or Word document from the header.`,
        actions: [
            { id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' },
            { id: 'jump-home', label: 'Go to resume buttons', type: 'jump-section', sectionId: 'home' },
        ],
    };
}

function contactAnswer() {
    return {
        text: `You can reach ${profile.name} at ${contactLinks.email}, on LinkedIn at ${contactLinks.linkedin}, or on GitHub at ${contactLinks.github}. The Contact section also has a message form.\n\n${formatContactInfo()}`,
        actions: [
            { id: 'jump-contact', label: 'Jump to Contact', type: 'jump-section', sectionId: 'contact' },
        ],
    };
}

function aboutAnswer() {
    const role = getCurrentRole();
    const school = education[0];
    return {
        text: `${profile.name} (${profile.fullName}) is a ${profile.title}. ${role ? `He is currently ${role.title} at ${role.company} (${role.period}). ` : ''}${school ? `He holds a ${school.degree} from ${school.institution}.` : ''}`,
        actions: [
            { id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' },
            { id: 'jump-contact', label: 'Jump to Contact', type: 'jump-section', sectionId: 'contact' },
        ],
    };
}

function unknownAnswer() {
    return {
        text: `I can only answer from ${profile.name}'s portfolio: current role, experience, ATLAS, HolocronAI and other projects, skills, education, resume preview or download, and contact details. I will not invent dates, employers, metrics, degrees, or contact info. Try a starter question, or ask about ATLAS, Java and Spring, or how to reach Joey.`,
        actions: [
            { id: 'preview-resume', label: 'Preview Resume', type: 'preview-resume' },
            { id: 'jump-contact', label: 'Jump to Contact', type: 'jump-section', sectionId: 'contact' },
        ],
        unknown: true,
    };
}

function looksOutOfScope(question) {
    if (OUT_OF_SCOPE_PATTERNS.some((pattern) => pattern.test(question))) {
        return !includesAny(question, PORTFOLIO_HINTS);
    }
    return false;
}

export function answerQuestion(rawQuestion) {
    const original = String(rawQuestion || '').trim();
    if (!original) {
        return {
            text: `Ask me about ${profile.name}'s current role, experience, projects, skills, education, resume, or contact details.`,
            actions: [],
        };
    }
    if (original.length > MAX_QUESTION_LENGTH) {
        return {
            text: `Please keep questions under ${MAX_QUESTION_LENGTH} characters so I can stay grounded in the portfolio.`,
            actions: [],
            unknown: true,
        };
    }

    const question = normalizeQuestion(original);
    if (looksOutOfScope(question)) {
        return unknownAnswer();
    }

    const project = findProjectInQuestion(question);
    if (project) {
        return projectAnswer(project);
    }

    if (includesAny(question, ['resume', 'cv', 'pdf', 'docx', 'download resume', 'preview resume'])) {
        return resumeAnswer();
    }
    if (includesAny(question, ['java', 'spring', 'skill', 'stack', 'tech', 'react', 'kubernetes', 'python', 'copilot'])) {
        return skillsAnswer(question);
    }
    if (
        includesAny(question, ['contact', 'email', 'reach', 'linkedin', 'hire', 'message']) ||
        (question.includes('github') && !question.includes('copilot') && !question.includes('action'))
    ) {
        return contactAnswer();
    }
    if (includesAny(question, ['educat', 'degree', 'university', 'college', 'unc', 'capstone', 'school'])) {
        return educationAnswer();
    }
    if (includesAny(question, ['certif', 'azure', 'az-900', 'az 900'])) {
        const cert = certifications[0];
        return {
            text: `${profile.name} holds ${cert.name}, issued by ${cert.issuer}. Credential: ${cert.credentialUrl}`,
            actions: [
                { id: 'jump-certs', label: 'View certifications', type: 'jump-section', sectionId: 'certifications' },
            ],
        };
    }
    if (includesAny(question, ['project', 'portfolio work', 'side project'])) {
        return projectsAnswer();
    }
    if (includesAny(question, ['experience', 'career', 'timeline', 'wells fargo', 'greenway', 'worked', 'job history'])) {
        return experienceAnswer();
    }
    if (includesAny(question, ['now', 'current', 'currently', 'today', 'role', 'what does', 'who is', 'whoami', 'about'])) {
        if (includesAny(question, ['now', 'current', 'currently', 'today', 'what does'])) {
            return currentRoleAnswer();
        }
        return aboutAnswer();
    }

    if (!includesAny(question, PORTFOLIO_HINTS)) {
        return unknownAnswer();
    }

    return aboutAnswer();
}

export function sanitizeQuestion(rawQuestion) {
    return String(rawQuestion || '').trim().slice(0, MAX_QUESTION_LENGTH);
}
