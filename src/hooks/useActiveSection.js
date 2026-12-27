import { useEffect, useState } from 'react';

const HEADER_OFFSET = 96;

function resolveActiveSection(sectionIds) {
    let current = sectionIds[0] || '';
    const scrolledToBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    if (scrolledToBottom && sectionIds.length > 0) {
        return sectionIds[sectionIds.length - 1];
    }

    for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) {
            continue;
        }
        if (element.getBoundingClientRect().top - HEADER_OFFSET <= 8) {
            current = id;
        }
    }

    return current;
}

export function useActiveSection(sectionIds) {
    const [activeSection, setActiveSection] = useState(sectionIds[0] || '');

    useEffect(() => {
        const updateActive = () => {
            setActiveSection(resolveActiveSection(sectionIds));
        };

        updateActive();

        const observed = sectionIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        let observer;
        if (typeof IntersectionObserver !== 'undefined' && observed.length > 0) {
            observer = new IntersectionObserver(updateActive, {
                rootMargin: '-80px 0px -40% 0px',
                threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1],
            });
            observed.forEach((element) => observer.observe(element));
        }

        window.addEventListener('scroll', updateActive, { passive: true });
        window.addEventListener('resize', updateActive);

        return () => {
            observer?.disconnect();
            window.removeEventListener('scroll', updateActive);
            window.removeEventListener('resize', updateActive);
        };
    }, [sectionIds]);

    return activeSection;
}
