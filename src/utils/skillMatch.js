const SKILL_ALIASES = {
    java: ['java', 'java 8', 'java 17'],
    'react.js': ['react', 'react.js', 'react 19', 'reactjs'],
    'spring framework': ['spring', 'spring framework', 'spring boot', 'spring 6'],
    'oracle db': ['oracle', 'oracle db', 'oracle database'],
    mongodb: ['mongodb', 'mongo'],
    kubernetes: ['kubernetes', 'k8s'],
    openshift: ['openshift', 'ocp', 'openshift container platform'],
    jenkins: ['jenkins'],
    'github actions': ['github actions'],
    harness: ['harness'],
    splunk: ['splunk', 'splunk observability', 'splunk observability cloud'],
    'generative ai': [
        'generative ai',
        'github copilot',
        'ai agents',
        'ai tooling',
        'llm',
        'llms',
        'lm studio',
        'ollama',
    ],
};

export function normalizeSkill(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/\.js\b/g, ' js')
        .replace(/[^a-z0-9+]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export function getSkillAliases(skillName) {
    const rawKey = String(skillName || '').toLowerCase().trim();
    const aliases = SKILL_ALIASES[rawKey] || SKILL_ALIASES[normalizeSkill(skillName)] || [skillName];
    return [...new Set(aliases.map(normalizeSkill).filter(Boolean))];
}

function tokensAlign(left, right) {
    if (!left || !right) {
        return false;
    }
    if (left === right) {
        return true;
    }
    return left.startsWith(`${right} `) || right.startsWith(`${left} `);
}

export function tagMatchesSkill(tag, skillName) {
    const normalizedTag = normalizeSkill(tag);
    return getSkillAliases(skillName).some((alias) => tokensAlign(normalizedTag, alias));
}

export function tagsMatchSkill(tags, skillName) {
    return (tags || []).some((tag) => tagMatchesSkill(tag, skillName));
}

export function tagsMatchSelectedSkills(tags, selectedSkills) {
    if (!selectedSkills || selectedSkills.length === 0) {
        return true;
    }
    return selectedSkills.some((skill) => tagsMatchSkill(tags, skill));
}

export function flattenExperienceRoles(experiences) {
    return experiences.flatMap((company) =>
        company.positions.map((position) => ({
            ...position,
            company: company.company,
            location: company.location,
            companyPeriod: company.totalPeriod,
        }))
    );
}
