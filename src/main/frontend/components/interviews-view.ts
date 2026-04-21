
import { LitElement, html, css } from 'lit';
import '@vaadin/grid';
import './app-sidebar';
import './status-badge';

class InterviewsView extends LitElement {

    interviews = [
        {
            candidate: 'Rahul Mehta',
            role: 'Backend Developer',
            round: 'Technical',
            interviewer: 'Aditi',
            date: 'Today 3:00 PM',
            status: 'Open'
        },
        {
            candidate: 'Ananya Roy',
            role: 'Frontend Developer',
            round: 'HR',
            interviewer: 'Kiran',
            date: 'Tomorrow 11:00 AM',
            status: 'Draft'
        }
    ];

    static styles = css`
        :host {
            display: block;
            min-height: 100vh;
            background: linear-gradient(180deg, #f8fafc, #eef2ff);
            font-family: Inter;
        }

        .layout {
            display: flex;
        }

        .main {
            flex: 1;
            padding: 40px;
        }

        h1 {
            font-size: 40px;
            margin-bottom: 20px;
        }

        .cards {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px;
            margin-bottom: 24px;
        }

        .card {
            background: white;
            padding: 22px;
            border-radius: 18px;
            box-shadow: 0 10px 30px rgba(15,23,42,0.06);
        }

        .number {
            font-size: 28px;
            font-weight: 700;
        }

        .label {
            margin-top: 6px;
            color: #64748b;
        }

        vaadin-grid {
            border-radius: 18px;
            overflow: hidden;
            background: white;
            box-shadow: 0 10px 30px rgba(15,23,42,0.06);
        }
    `;

    render() {
        return html`
            <div class="layout">

                <app-sidebar></app-sidebar>

                <div class="main">

                    <h1>Interviews</h1>

                    <div class="cards">

                        <div class="card">
                            <div class="number">4</div>
                            <div class="label">Today</div>
                        </div>

                        <div class="card">
                            <div class="number">12</div>
                            <div class="label">This Week</div>
                        </div>

                        <div class="card">
                            <div class="number">5</div>
                            <div class="label">Pending Feedback</div>
                        </div>

                        <div class="card">
                            <div class="number">8</div>
                            <div class="label">Completed</div>
                        </div>

                    </div>

                    <vaadin-grid .items=${this.interviews} all-rows-visible>

                        <vaadin-grid-column path="candidate" header="Candidate" sortable></vaadin-grid-column>

                        <vaadin-grid-column path="role" header="Role"></vaadin-grid-column>

                        <vaadin-grid-column path="round" header="Round"></vaadin-grid-column>

                        <vaadin-grid-column path="interviewer" header="Interviewer"></vaadin-grid-column>

                        <vaadin-grid-column path="date" header="Schedule"></vaadin-grid-column>

                        <vaadin-grid-column
                            header="Status"
                            .renderer=${(root: HTMLElement, _: any, model: any) => {
                                root.innerHTML = '';
                                const badge = document.createElement('status-badge');
                                badge.setAttribute('status', model.item.status);
                                root.appendChild(badge);
                            }}>
                        </vaadin-grid-column>

                    </vaadin-grid>

                </div>
            </div>
        `;
    }
}

customElements.define('interviews-view', InterviewsView);

