import { LitElement, html, css } from 'lit';
import { JobEndpoint } from 'Frontend/generated/endpoints';
import './app-sidebar';

class JobsView extends LitElement {

    jobs: any[] = [];
    search = '';
    selectedJob: any = null;
    drawerOpen = false;

    static properties = {
        jobs: { type: Array },
        search: { type: String },
        selectedJob: { type: Object },
        drawerOpen: { type: Boolean }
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

        input {
            padding: 12px;
            border-radius: 10px;
            border: 1px solid #e2e8f0;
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
            overflow: hidden;
            box-shadow: 0 10px 24px rgba(15,23,42,0.05);
        }

        th, td {
            padding: 14px;
            border-bottom: 1px solid #f1f5f9;
            text-align: left;
            font-size: 13px;
        }

        .chip {
            padding: 6px 10px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
        }

        .open {
            background: #dcfce7;
            color: #166534;
        }

        .draft {
            background: #f1f5f9;
            color: #475569;
        }

        .closed {
            background: #fee2e2;
            color: #991b1b;
        }

        .actions {
            display: flex;
            gap: 8px;
        }

        .action-btn {
            background: #f8fafc;
            padding: 6px 10px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 11px;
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

        .drawer input {
            width: 100%;
            margin-bottom: 14px;
        }
    `;

    async firstUpdated() {
        await this.loadJobs();
    }

    async loadJobs() {
        this.jobs = await JobEndpoint.getAllJobs() ?? [];
        this.requestUpdate();
    }

    get filteredJobs() {
        return this.jobs.filter(j =>
            j.title?.toLowerCase().includes(this.search.toLowerCase())
        );
    }

    renderStatus(status: string) {
        if (status === 'OPEN') {
            return html`<span class="chip open">Open</span>`;
        }

        if (status === 'CLOSED') {
            return html`<span class="chip closed">Closed</span>`;
        }

        return html`<span class="chip draft">Draft</span>`;
    }

    async deleteJob(id: number) {
        await JobEndpoint.deleteJob(id);
        await this.loadJobs();
    }

    async duplicateJob(job: any) {
        await JobEndpoint.createJob({
            title: job.title + ' Copy',
            department: job.department,
            location: job.location
        });

        await this.loadJobs();
    }

    async saveEdit() {
        await JobEndpoint.updateJob(this.selectedJob.id, {
            title: this.selectedJob.title,
            department: this.selectedJob.department,
            location: this.selectedJob.location
        });

        this.drawerOpen = false;
        await this.loadJobs();
    }

    render() {
        return html`
            <div class="layout">

                <app-sidebar></app-sidebar>

                <div class="main">

                    <div class="toolbar">

                        <input
                            placeholder="Search requirement..."
                            @input=${(e:any) => this.search = e.target.value}
                        >

                        <button @click=${() => window.location.href='/new-requirement'}>
                            + Add Requirement
                        </button>

                    </div>

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Role</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            ${this.filteredJobs.map(job => html`
                                <tr>

                                    <td>${job.id}</td>
                                    <td>${job.title}</td>
                                    <td>${job.location}</td>
                                    <td>${this.renderStatus(job.status)}</td>

                                    <td>

                                        <div class="actions">

                                            <div class="action-btn"
                                                @click=${() => {
                                                    this.selectedJob = {...job};
                                                    this.drawerOpen = true;
                                                }}>
                                                Edit
                                            </div>

                                            <div class="action-btn"
                                                @click=${() => this.deleteJob(job.id)}>
                                                Delete
                                            </div>

                                            <div class="action-btn"
                                                @click=${() => this.duplicateJob(job)}>
                                                Duplicate
                                            </div>

                                        </div>

                                    </td>

                                </tr>
                            `)}

                        </tbody>

                    </table>

                    ${this.drawerOpen ? html`

                        <div class="drawer">

                            <h3>Edit Requirement</h3>

                            <input
                                .value=${this.selectedJob?.title ?? ''}
                                @input=${(e:any) => this.selectedJob.title = e.target.value}
                            >

                            <input
                                .value=${this.selectedJob?.location ?? ''}
                                @input=${(e:any) => this.selectedJob.location = e.target.value}
                            >

                            <button @click=${this.saveEdit}>
                                Save
                            </button>

                        </div>

                    ` : ''}

                </div>

            </div>
        `;
    }
}

customElements.define('jobs-view', JobsView);
