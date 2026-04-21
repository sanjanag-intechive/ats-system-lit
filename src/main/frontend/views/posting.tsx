import { useEffect } from 'react';
import '../components/posting-view';

export default function Posting() {
    useEffect(() => {
        const root = document.getElementById('posting-root');
        if (root && !root.querySelector('posting-view')) {
            root.appendChild(document.createElement('posting-view'));
        }
    }, []);

    return <div id="posting-root"></div>;
}
