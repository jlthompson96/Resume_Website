import {
    certifications,
    contactLinks,
    education,
    experiences,
    profile,
    projects,
    skills,
} from '../data.js';
import { flattenExperienceRoles, normalizeSkill, tagMatchesSkill } from './skillMatch.js';

export function getCurrentRole() {
    const roles = flattenExperienceRoles(experiences);
    return roles[0] || null;
}

export function listRoles() {
    return flattenExperienceRoles(experiences);
}

export function listSkillNames() {
    const names = new Set(skills.map((skill) => skill.name));
    listRoles().forEach((role) => {
        (role.tags || []).forEach((tag) => names.add(tag));
    });
    projects.forEach((project) => {
        (project.skillTags || project.technologies || []).forEach((tag) => names.add(tag));
    });
    return [...names];
}

export function resolveSkillName(query) {
    const needle = normalizeSkill(query);
    if (!needle) {
        return null;
    }

    const catalog = skills.find((skill) => normalizeSkill(skill.name) === needle);
    if (catalog) {
        return catalog.name;
    }

    const aliasHit = skills.find((skill) => tagMatchesSkill(query, skill.name) || tagMatchesSkill(skill.name, query));
    if (aliasHit) {
        return aliasHit.name;
    }

    const names = listSkillNames();
    const exact = names.find((name) => normalizeSkill(name) === needle);
    if (exact) {
        const mapped = skills.find((skill) => tagMatchesSkill(exact, skill.name));
        return mapped ? mapped.name : exact;
    }

    const partial = names.find((name) => {
        const normalized = normalizeSkill(name);
        return normalized.startsWith(needle) || needle.startsWith(normalized);
    });
    if (!partial) {
        return null;
    }
    const mapped = skills.find((skill) => tagMatchesSkill(partial, skill.name));
    return mapped ? mapped.name : partial;
}

export function resolveProject(query) {
    const needle = normalizeSkill(query);
    if (!needle) {
        return null;
    }

    const exact = projects.find(
        (project) =>
            normalizeSkill(project.id) === needle ||
            normalizeSkill(project.name) === needle ||
            normalizeSkill(project.repo) === needle
    );
    if (exact) {
        return exact;
    }

    return (
        projects.find((project) => {
            const haystacks = [project.id, project.name, project.repo].map(normalizeSkill);
            return haystacks.some((value) => value.includes(needle) || needle.includes(value));
        }) || null
    );
}

export function formatExperienceTimeline() {
    return experiences
        .map((company) => {
            const roles = company.positions
                .map((position) => `  - ${position.title} (${position.period})`)
                .join('\n');
            return `${company.company} · ${company.location} · ${company.totalPeriod}\n${roles}`;
        })
        .join('\n\n');
}

export function formatSkillsList() {
    const grouped = skills.reduce((acc, skill) => {
        const category = skill.category || 'Skills';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(skill.name);
        return acc;
    }, {});

    return Object.entries(grouped)
        .map(([category, names]) => `${category}: ${names.join(', ')}`)
        .join('\n');
}

export function formatProjectsList() {
    return projects
        .map((project) => `${project.name} — ${project.description}`)
        .join('\n');
}

export function formatAboutSummary() {
    const current = getCurrentRole();
    const school = education[0];
    const cert = certifications[0];
    const lines = [
        `${profile.name} (${profile.fullName})`,
        profile.title,
        current
            ? `Current role: ${current.title} at ${current.company} (${current.period}), ${current.location}.`
            : null,
        school ? `Education: ${school.degree}, ${school.institution} (${school.period}).` : null,
        cert ? `Certification: ${cert.name}.` : null,
        `Contact: ${contactLinks.email}`,
    ];
    return lines.filter(Boolean).join('\n');
}

export function formatContactInfo() {
    return [
        `Email: ${contactLinks.email}`,
        `LinkedIn: ${contactLinks.linkedin}`,
        `GitHub: ${contactLinks.github}`,
    ].join('\n');
}

export function buildKnowledgeDump() {
    const roles = listRoles()
        .map((role) => {
            const highlights = (role.highlights || []).map((item) => `    - ${item}`).join('\n');
            return `- ${role.title} at ${role.company}, ${role.location} (${role.period})\n  Tags: ${(role.tags || []).join(', ')}\n${highlights}`;
        })
        .join('\n');

    const projectDump = projects
        .map((project) => {
            const deepDive = project.deepDive || {};
            const highlights = (deepDive.highlights || []).map((item) => `    - ${item}`).join('\n');
            return `- ${project.name} (${project.id}): ${project.description}\n  Tech: ${(project.technologies || []).join(', ')}\n  GitHub: ${project.github}${project.live ? `\n  Live: ${project.live}` : ''}\n  Overview: ${deepDive.overview || project.description}\n${highlights}`;
        })
        .join('\n');

    const educationDump = education
        .map((item) => {
            const highlights = (item.highlights || []).map((line) => `    - ${line}`).join('\n');
            return `- ${item.degree}, ${item.institution} (${item.period})\n${highlights}`;
        })
        .join('\n');

    const certDump = certifications
        .map((item) => `- ${item.name} (${item.issuer}): ${item.credentialUrl}`)
        .join('\n');

    return [
        `Name: ${profile.name} / ${profile.fullName}`,
        `Title: ${profile.title}`,
        `Location: ${profile.location}`,
        `Contact email: ${contactLinks.email}`,
        `LinkedIn: ${contactLinks.linkedin}`,
        `GitHub: ${contactLinks.github}`,
        '',
        'Skills Interface:',
        formatSkillsList(),
        '',
        'Experience:',
        roles,
        '',
        'Projects:',
        projectDump,
        '',
        'Education:',
        educationDump,
        '',
        'Certifications:',
        certDump,
        '',
        'Resume files: Joseph_Thompson_Resume.pdf and Joseph_Thompson_Resume.docx, available to preview or download on the site.',
    ].join('\n');
}

export {
    certifications,
    contactLinks,
    education,
    experiences,
    profile,
    projects,
    skills,
};
