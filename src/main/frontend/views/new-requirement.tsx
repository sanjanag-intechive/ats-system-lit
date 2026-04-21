import { useEffect } from 'react';
import '../components/new-requirement-view';

export default function NewRequirement() {
    useEffect(() => {
        const root = document.getElementById('requirement-root');
        if (root && !root.querySelector('new-requirement-view')) {
            root.appendChild(document.createElement('new-requirement-view'));
        }
    }, []);

    return <div id="requirement-root"></div>;
}
