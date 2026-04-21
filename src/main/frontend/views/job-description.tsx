import { useEffect } from 'react';
import '../components/job-description-view';

export default function JobDescription() {
    useEffect(() => {
        const root = document.getElementById('description-root');
        if (root && !root.querySelector('job-description-view')) {
            root.appendChild(document.createElement('job-description-view'));
        }
    }, []);

    return <div id="description-root"></div>;
}
