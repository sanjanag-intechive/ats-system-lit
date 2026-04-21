
import { LitElement, html, css } from 'lit';
import { CandidateEndpoint } from 'Frontend/generated/endpoints';
import './app-sidebar';

class CandidatesView extends LitElement {

    candidates: any[] = [];
    search = '';
    drawerOpen = false;

    form = {
        fullName: '',
        email: '',
        phone: '',
        position: '',
        status: 'APPLIED'
    };

    static properties = {
        candidates: { type: Array },
        search: { type: String },
        drawerOpen: { type: Boolean },
        form: { type: Object }
    };

    static styles = css`
        :host {
            display: block;
            min-height: 100vh;
            background: linear-gradient(180deg, #f8fafc, #eef2ff);
            font-family: Inter;
        }

        .layout {
            display: flex;
            min-height: 100vh;
        }

        .main {
            flex: 1;
            padding: 34px;
        }

        .toolbar {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
        }

        input, select {
            padding: 12px;
            border-radius: 10px;
            border: 1px solid #e2e8f0;
            width: 280px;
        }

        button {
            padding: 10px 16px;
            border: none;
            border-radius: 10px;
            background: #6366f1;
            color: white;
            cursor: pointer;
        }

        table {
            width: 100%;
            background: white;
            border-radius: 18px;
            border-collapse: collapse;
            box-shadow: 0 10px 24px rgba(15,23,42,0.05);
        }

        th, td {
            padding: 14px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 13px;
            text-align: left;
        }

        .chip {
            padding: 6px 10px;
            border-radius: 999px;
            font-size: 11px;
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

        .drawer {
            position: fixed;
            top: 0;
            right: 0;
            width: 360px;
            height: 100%;
            background: white;
            box-shadow: -10px 0 24px rgba(15,23,42,0.12);
            padding: 24px;
        }

        .drawer input,
        .drawer select {
            width: 100%;
            margin-bottom: 14px;
        }
    `;

    async firstUpdated() {
        this.candidates = await CandidateEndpoint.getAllCandidates() ?? [];
        this.requestUpdate();
    }

    get filteredCandidates() {
        return this.candidates.filter(c =>
            c.fullName?.toLowerCase().includes(this.search.toLowerCase())
        );
    }

    renderStatus(status: string) {
        if (status === 'SHORTLISTED') {
            return html`<span class="chip green">Shortlisted</span>`;
        }

        if (status === 'INTERVIEW') {
            return html`<span class="chip orange">Interview</span>`;
        }

        return html`<span class="chip blue">Applied</span>`;
    }

    async saveCandidate() {
        await CandidateEndpoint.createCandidate(this.form);

        this.candidates = await CandidateEndpoint.getAllCandidates() ?? [];

        this.drawerOpen = false;

        this.form = {
            fullName: '',
            email: '',
            phone: '',
            position: '',
            status: 'APPLIED'
        };
    }

    render() {
        return html`
            <div class="layout">

                <app-sidebar></app-sidebar>

                <div class="main">

                    <div class="toolbar">

                        <input
                            placeholder="Search candidate..."
                            @input=${(e:any) => this.search = e.target.value}
                        >

                        <button @click=${() => this.drawerOpen = true}>
                            + Add Candidate
                        </button>

                    </div>

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Position</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${this.filteredCandidates.map(c => html`
                                <tr>
                                    <td>${c.id}</td>
                                    <td>${c.fullName}</td>
                                    <td>${c.email}</td>
                                    <td>${c.phone}</td>
                                    <td>${c.position}</td>
                                    <td>${this.renderStatus(c.status)}</td>
                                </tr>
                            `)}

                        </tbody>

                    </table>

                    ${this.drawerOpen ? html`

                        <div class="drawer">

                            <h3>Add Candidate</h3>

                            <input
                                placeholder="Full Name"
                                @input=${(e:any) => this.form.fullName = e.target.value}
                            >

                            <input
                                placeholder="Email"
                                @input=${(e:any) => this.form.email = e.target.value}
                            >

                            <input
                                placeholder="Phone"
                                @input=${(e:any) => this.form.phone = e.target.value}
                            >

                            <input
                                placeholder="Position"
                                @input=${(e:any) => this.form.position = e.target.value}
                            >

                            <select
                                @change=${(e:any) => this.form.status = e.target.value}
                            >
                                <option>APPLIED</option>
                                <option>SHORTLISTED</option>
                                <option>INTERVIEW</option>
                            </select>

                            <button @click=${this.saveCandidate}>
                                Save Candidate
                            </button>

                        </div>

                    ` : ''}

                </div>

            </div>
        `;
    }
}

customElements.define('candidates-view', CandidatesView);

