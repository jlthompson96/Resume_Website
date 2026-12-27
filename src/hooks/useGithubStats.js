import { useEffect, useState } from 'react';
import { fetchGithubStats } from '../utils/githubStats';

export function useGithubStats() {
    const [statsByRepo, setStatsByRepo] = useState({});

    useEffect(() => {
        let cancelled = false;

        fetchGithubStats().then((repos) => {
            if (!cancelled && repos && typeof repos === 'object') {
                setStatsByRepo(repos);
            }
        });

        return () => {
            cancelled = true;
        };
    }, []);

    return statsByRepo;
}
