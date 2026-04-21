import { useEffect } from 'react';
import '../components/pipeline-view';

export default function Pipeline() {
    useEffect(() => {
        const root = document.getElementById('pipeline-root');
        if (root && !root.querySelector('pipeline-view')) {
            root.appendChild(document.createElement('pipeline-view'));
        }
    }, []);

    return <div id="pipeline-root"></div>;
}
