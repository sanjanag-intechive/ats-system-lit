
import { LitElement, html, css } from 'lit';
import { DashboardEndpoint } from 'Frontend/generated/endpoints';
import '@vaadin/charts';
import './app-sidebar';

class DashboardView extends LitElement {

    stats: any = {
        totalJobs: 0,
        openJobs: 0,
        totalApplications: 0,
        totalCandidates: 0
    };

    today = '';
    greeting = '';

    static properties = {
        today: { type: String },
        greeting: { type: String }
    };

    static styles = css`
        :host {
            display: block;
            min-height: 100vh;
            background: linear-gradient(180deg, #f8fafc, #eef2ff);
            font-family: Inter, Arial, sans-serif;
        }

        .layout {
            display: flex;
            min-height: 100vh;
        }

        .main {
            flex: 1;
            padding: 34px;
            overflow-y: auto;
        }

        .hero {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }

        h1 {
            font-size: 32px;
            margin: 0;
            color: #1e293b;
            font-weight: 700;
        }

        .subtitle {
            color: #64748b;
            font-size: 13px;
            margin-top: 6px;
        }

        .hero-badge {
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            padding: 10px 18px;
            border-radius: 12px;
            font-weight: 600;
            font-size: 13px;
            box-shadow: 0 8px 20px rgba(99,102,241,0.22);
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
            margin-bottom: 22px;
        }

        .card {
            background: rgba(255,255,255,0.95);
            backdrop-filter: blur(10px);
            padding: 22px;
            border-radius: 18px;
            box-shadow: 0 10px 24px rgba(15,23,42,0.05);
            transition: all 0.35s ease;
        }

        .card:hover {
            transform: translateY(-5px) scale(1.02);
            box-shadow: 0 18px 28px rgba(15,23,42,0.10);
        }

        .number {
            font-size: 28px;
            font-weight: 700;
            color: #0f172a;
        }

        .label {
            margin-top: 8px;
            color: #64748b;
            font-size: 13px;
        }

        .panel {
            margin-top: 22px;
            background: rgba(255,255,255,0.96);
            border-radius: 18px;
            padding: 22px;
            box-shadow: 0 10px 24px rgba(15,23,42,0.05);
        }

        .panel h3 {
            margin-bottom: 16px;
            color: #1e293b;
            font-size: 18px;
        }

        .actions {
            display: flex;
            gap: 12px;
            margin-top: 14px;
        }

        button {
            padding: 10px 16px;
            border: none;
            border-radius: 10px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: white;
            cursor: pointer;
            font-size: 13px;
        }

        .chip {
            display: inline-block;
            padding: 6px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 600;
        }

        .green {
            background: #dcfce7;
            color: #166534;
        }

        .orange {
            background: #fef3c7;
            color: #92400e;
        }

        .blue {
            background: #dbeafe;
            color: #1d4ed8;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        td, th {
            padding: 12px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 13px;
            text-align: left;
        }

        th {
            color: #475569;
        }

        vaadin-chart {
            height: 240px;
            margin-top: 14px;
        }

        .calendar {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 10px;
            margin-top: 14px;
        }

        .day {
            background: #f8fafc;
            border-radius: 10px;
            padding: 12px;
            text-align: center;
            font-size: 12px;
        }

        .today-box {
            background: #6366f1;
            color: white;
        }
    `;

    async firstUpdated() {
        const data = await DashboardEndpoint.getStats();

        this.stats = data ?? {
            totalJobs: 0,
            openJobs: 0,
            totalApplications: 0,
            totalCandidates: 0
        };

        const hour = new Date().getHours();

        if (hour < 12) {
            this.greeting = 'Good Morning';
        } else if (hour < 18) {
            this.greeting = 'Good Afternoon';
        } else {
            this.greeting = 'Good Evening';
        }

        this.today = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });

        this.requestUpdate();
    }

    render() {
        return html`
            <div class="layout">

                <app-sidebar></app-sidebar>

                <div class="main">

                    <div class="hero">

                        <div>
                            <h1>${this.greeting ? `${this.greeting}, Recruiter` : 'Welcome Recruiter'}</h1>
                            <div class="subtitle">${this.today}</div>
                        </div>

                        <div class="hero-badge">
                            ATS Dashboard
                        </div>

                    </div>

                    <div class="grid">

                        <div class="card">
                            <div class="number">${this.stats.totalJobs}</div>
                            <div class="label">Total Requirements</div>
                        </div>

                        <div class="card">
                            <div class="number">${this.stats.openJobs}</div>
                            <div class="label">Open Jobs</div>
                        </div>

                        <div class="card">
                            <div class="number">${this.stats.totalApplications}</div>
                            <div class="label">Applications</div>
                        </div>

                        <div class="card">
                            <div class="number">${this.stats.totalCandidates}</div>
                            <div class="label">Candidates</div>
                        </div>

                    </div>

                    <div class="panel">
                        <h3>Quick Actions</h3>

                        <div class="actions">
                            <button @click=${() => window.location.href='/new-requirement'}>+ Add Requirement</button>
                            <button @click=${() => window.location.href='/interviews'}>Schedule Interview</button>
                            <button @click=${() => window.location.href='/candidates'}>Add Candidate</button>
                        </div>
                    </div>

                    <div class="panel">
                        <h3>Notifications</h3>

                        <table>
                            <tbody>
                                <tr>
                                    <td>Priya Sharma moved to shortlist</td>
                                    <td><span class="chip green">Shortlisted</span></td>
                                </tr>

                                <tr>
                                    <td>Backend interview scheduled</td>
                                    <td><span class="chip orange">Pending</span></td>
                                </tr>

                                <tr>
                                    <td>Python requirement published</td>
                                    <td><span class="chip blue">Live</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="panel">
                        <h3>Hiring Trend</h3>

                        <vaadin-chart>
                            <vaadin-chart-series
                                title="Applications"
                                .values=${[12, 18, 24, 16, 28, 32]}>
                            </vaadin-chart-series>
                        </vaadin-chart>
                    </div>

                    <div class="panel">
                        <h3>Recruiter Calendar</h3>

                        <div class="calendar">
                            <div class="day">Mon</div>
                            <div class="day">Tue</div>
                            <div class="day today-box">Wed</div>
                            <div class="day">Thu</div>
                            <div class="day">Fri</div>
                            <div class="day">Sat</div>
                            <div class="day">Sun</div>
                        </div>
                    </div>

                </div>
            </div>
        `;
    }
}

customElements.define('dashboard-view', DashboardView);

