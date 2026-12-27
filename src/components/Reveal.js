import { useEffect, useRef } from 'react';
import { useAppPreferences } from '../context/AppPreferencesContext';

function Reveal({ children, className = '' }) {
    const ref = useRef(null);
    const { motionEnabled } = useAppPreferences();

    useEffect(() => {
        const node = ref.current;
        if (!node) {
            return undefined;
        }

        if (!motionEnabled || typeof IntersectionObserver === 'undefined') {
            node.classList.add('is-visible');
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    node.classList.add('is-visible');
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: '0px 0px -8% 0px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [motionEnabled]);

    return (
        <div
            ref={ref}
            className={`reveal ${motionEnabled ? '' : 'is-visible'} ${className}`.trim()}
        >
            {children}
        </div>
    );
}

export default Reveal;
