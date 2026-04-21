
import { useEffect } from 'react';
import '../components/interviews-view';

export default function Interviews() {
    useEffect(() => {
        const root = document.getElementById('interviews-root');
        if (root && !root.querySelector('interviews-view')) {
            root.appendChild(document.createElement('interviews-view'));
        }
    }, []);

    return <div id="interviews-root"></div>;
}
