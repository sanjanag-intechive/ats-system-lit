import { LitElement, html, css } from 'lit';
import './app-sidebar';
import './app-stepper';

class SkillsView extends LitElement {

    skills = [1, 2, 3];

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
    border-radius: 14px;
    max-width: 900px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th, td {
    border: 1px solid #e5e7eb;
    padding: 12px;
}

input {
    width: 100%;
    padding: 10px;
    border: none;
    outline: none;
}

.actions {
    margin-top: 20px;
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
`;

    addSkill() {
        this.skills = [...this.skills, this.skills.length + 1];
        this.requestUpdate();
    }

    render() {
        return html`
<div class="layout">

    <app-sidebar></app-sidebar>

    <div class="main">
<h1>Skills</h1>

<app-stepper .activeStep=${2}></app-stepper>

<div class="card">

    <table>
        <thead>
            <tr>
                <th>Technical Skill</th>
<th>Minimum Experience</th>
</tr>
</thead>

<tbody>
${this.skills.map(() => html`
                                    <tr>
                                        <td><input placeholder="Skill"></td>
                                        <td><input placeholder="Years"></td>
                                    </tr>
                                `)}
</tbody>
</table>

<div class="actions">
<button @click=${this.addSkill}>+ Add Skill</button>

<button @click=${() => window.location.href='/new-requirement'}>
Back
</button>

<button @click=${() => window.location.href='/job-description'}>
Next
</button>
</div>

</div>
</div>
</div>
    `;
    }
}

customElements.define('skills-view', SkillsView);
