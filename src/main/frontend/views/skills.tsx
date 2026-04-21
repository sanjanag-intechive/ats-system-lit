import { useEffect } from 'react';
import '../components/skills-view';

export default function Skills() {
    useEffect(() => {
        const root = document.getElementById('skills-root');
        if (root && !root.querySelector('skills-view')) {
            root.appendChild(document.createElement('skills-view'));
        }
    }, []);

    return <div id="skills-root"></div>;
}
