import { useEffect } from 'react';
import '../components/dashboard-view';

export default function Dashboard() {
    useEffect(() => {
        const root = document.getElementById('dashboard-root');
        if (root && !root.querySelector('dashboard-view')) {
            root.appendChild(document.createElement('dashboard-view'));
        }
    }, []);

    return <div id="dashboard-root"></div>;
}
