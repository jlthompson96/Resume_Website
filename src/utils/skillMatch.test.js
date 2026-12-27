import {
    flattenExperienceRoles,
    tagMatchesSkill,
    tagsMatchSelectedSkills,
    tagsMatchSkill,
} from './skillMatch';
import { experiences, projects } from '../data';

test('matches React.js aliases used in roles and projects', () => {
    expect(tagMatchesSkill('React', 'React.js')).toBe(true);
    expect(tagMatchesSkill('React.js', 'React.js')).toBe(true);
    expect(tagMatchesSkill('React 19', 'React.js')).toBe(true);
    expect(tagMatchesSkill('Java', 'React.js')).toBe(false);
});

test('matches Spring Framework aliases from role descriptions', () => {
    expect(tagsMatchSkill(['Spring Boot'], 'Spring Framework')).toBe(true);
    expect(tagsMatchSkill(['Spring 6'], 'Spring Framework')).toBe(true);
    expect(tagsMatchSkill(['Splunk'], 'Spring Framework')).toBe(false);
});

test('matches Generative AI to AI work and local LLM projects', () => {
    const senior = flattenExperienceRoles(experiences).find((role) => role.id === 'senior-software-engineer');
    const atlas = projects.find((project) => project.id === 'atlas');
    const holocron = projects.find((project) => project.id === 'holocronai');
    const parking = projects.find((project) => project.id === '9erpark');

    expect(tagsMatchSkill(senior.tags, 'Generative AI')).toBe(true);
    expect(tagsMatchSkill(atlas.skillTags, 'Generative AI')).toBe(true);
    expect(tagsMatchSkill(holocron.skillTags, 'Generative AI')).toBe(true);
    expect(tagsMatchSkill(parking.skillTags, 'Generative AI')).toBe(false);
});

test('requires any selected skill when multiple filters are active', () => {
    expect(tagsMatchSelectedSkills(['MongoDB'], ['React.js', 'MongoDB'])).toBe(true);
    expect(tagsMatchSelectedSkills(['Swift'], ['React.js', 'MongoDB'])).toBe(false);
    expect(tagsMatchSelectedSkills(['Swift'], [])).toBe(true);
});
