
import { useEffect } from 'react';
import '../components/candidates-view';

export default function Candidates() {
    useEffect(() => {
        const root = document.getElementById('candidates-root');
        if (root && !root.querySelector('candidates-view')) {
            root.appendChild(document.createElement('candidates-view'));
        }
    }, []);

    return <div id="candidates-root"></div>;
}

