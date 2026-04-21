import { LitElement, html, css } from 'lit';
import './app-sidebar';
import './app-stepper';

class PostingView extends LitElement {

    static styles = css`
        .layout {
            display: flex;
            min-height: 100vh;
            background: #f8fafc;
            font-family: Inter;
        }

        .main {
            flex: 1;
            padding: 40px;
        }

        .card {
            background: white;
            padding: 28px;
            border-radius: 18px;
            max-width: 900px;
            box-shadow: 0 8px 24px rgba(15,23,42,0.06);
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
        }

        input, select {
            width: 100%;
            padding: 12px;
            border-radius: 10px;
            border: 1px solid #d1d5db;
        }

        .actions {
            margin-top: 24px;
            display: flex;
            gap: 12px;
        }

        button {
            padding: 12px 18px;
            background: #6366f1;
            color: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
        }

        .secondary {
            background: #e2e8f0;
            color: #0f172a;
        }
    `;

    render() {
        return html`
            <div class="layout">

                <app-sidebar></app-sidebar>

                <div class="main">

                    <h1>Posting</h1>

                    <app-stepper .activeStep=${4}></app-stepper>

                    <div class="card">

                        <div class="grid">
                            <input placeholder="Requirement">
                            <select>
                                <option>Naukri</option>
                                <option>LinkedIn</option>
                                <option>Indeed</option>
                            </select>

                            <input placeholder="Posting Start Date">
                            <input placeholder="Posting End Date">

                            <input placeholder="Posted By">
                            <input placeholder="Job Link">
                        </div>

                        <div class="actions">
                            <button class="secondary"
                                @click=${() => window.location.href='/job-description'}>
                                Back
                            </button>

                            <button class="secondary">
                                Save Draft
                            </button>

                            <button>
                                Publish
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        `;
    }
}

customElements.define('posting-view', PostingView);
