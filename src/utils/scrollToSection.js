export function scrollToSection(sectionId, { reducedMotion = false, recruiterMode = false } = {}) {
    if (typeof document === 'undefined') {
        return false;
    }
    const section = document.getElementById(sectionId);
    if (!section) {
        return false;
    }
    section.scrollIntoView({
        behavior: reducedMotion || recruiterMode ? 'auto' : 'smooth',
        block: 'start',
    });
    return true;
}
