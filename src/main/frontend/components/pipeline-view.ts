 import { LitElement, html, css } from 'lit';
import '@vaadin/grid';
import './app-sidebar';
import './status-badge';

class PipelineView extends LitElement {

    candidates = [
        {
            name: 'Rahul Mehta',
            role: 'Backend Developer',
            stage: 'Shortlisted',
            recruiter: 'Aditi'
        },
        {
            name: 'Ananya Roy',
            role: 'Frontend Developer',
            stage: 'Interview',
            recruiter: 'Kiran'
        },
        {
            name: 'Priya Sharma',
            role: 'Python Developer',
            stage: 'Open',
            recruiter: 'Meera'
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

                    <h1>Tracking</h1>

                    <div class="cards">

                        <div class="card">
                            <div class="number">32</div>
                            <div class="label">In Review</div>
                        </div>

                        <div class="card">
                            <div class="number">18</div>
                            <div class="label">Interview</div>
                        </div>

                        <div class="card">
                            <div class="number">6</div>
                            <div class="label">Offer</div>
                        </div>

                        <div class="card">
                            <div class="number">9</div>
                            <div class="label">Rejected</div>
                        </div>

                    </div>

                    <vaadin-grid .items=${this.candidates} all-rows-visible>

                        <vaadin-grid-column path="name" header="Candidate" sortable></vaadin-grid-column>

                        <vaadin-grid-column path="role" header="Role" sortable></vaadin-grid-column>

                        <vaadin-grid-column path="recruiter" header="Recruiter"></vaadin-grid-column>

                        <vaadin-grid-column
                            header="Stage"
                            .renderer=${(root: HTMLElement, _: any, model: any) => {
                                root.innerHTML = '';
                                const badge = document.createElement('status-badge');
                                badge.setAttribute('status', model.item.stage);
                                root.appendChild(badge);
                            }}>
                        </vaadin-grid-column>

                    </vaadin-grid>

                </div>
            </div>
        `;
    }
}

customElements.define('pipeline-view', PipelineView);

