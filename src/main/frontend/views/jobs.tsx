import { useEffect } from 'react';
import '../components/jobs-view';

export default function Jobs() {
    useEffect(() => {
        const container = document.getElementById('jobs-root');
        if (container && !container.querySelector('jobs-view')) {
            const el = document.createElement('jobs-view');
            container.appendChild(el);
        }
    }, []);

    return <div id="jobs-root"></div>;
}
