import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { experiences, projects } from '../data';
import {
    flattenExperienceRoles,
    tagsMatchSelectedSkills,
} from '../utils/skillMatch';

const SkillFilterContext = createContext(null);

export function SkillFilterProvider({ children }) {
    const [selectedSkills, setSelectedSkills] = useState([]);

    const toggleSkill = useCallback((skillName) => {
        setSelectedSkills((current) =>
            current.includes(skillName)
                ? current.filter((name) => name !== skillName)
                : [...current, skillName]
        );
    }, []);

    const setSkillFilter = useCallback((skillName) => {
        if (!skillName) {
            setSelectedSkills([]);
            return;
        }
        setSelectedSkills([skillName]);
    }, []);

    const clearFilters = useCallback(() => {
        setSelectedSkills([]);
    }, []);

    const matchingRoles = useMemo(() => {
        const roles = flattenExperienceRoles(experiences);
        if (selectedSkills.length === 0) {
            return roles;
        }
        return roles.filter((role) => tagsMatchSelectedSkills(role.tags, selectedSkills));
    }, [selectedSkills]);

    const matchingProjects = useMemo(() => {
        if (selectedSkills.length === 0) {
            return projects;
        }
        return projects.filter((project) =>
            tagsMatchSelectedSkills(project.skillTags || project.technologies, selectedSkills)
        );
    }, [selectedSkills]);

    const value = useMemo(
        () => ({
            selectedSkills,
            isFiltering: selectedSkills.length > 0,
            toggleSkill,
            setSkillFilter,
            clearFilters,
            matchingRoles,
            matchingProjects,
            matchCount: matchingRoles.length + matchingProjects.length,
        }),
        [selectedSkills, toggleSkill, setSkillFilter, clearFilters, matchingRoles, matchingProjects]
    );

    return (
        <SkillFilterContext.Provider value={value}>
            {children}
        </SkillFilterContext.Provider>
    );
}

export function useSkillFilter() {
    const context = useContext(SkillFilterContext);
    if (!context) {
        throw new Error('useSkillFilter must be used within SkillFilterProvider');
    }
    return context;
}
