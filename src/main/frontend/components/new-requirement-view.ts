import { LitElement, html, css } from 'lit';
import './app-sidebar';
import './app-stepper';

class NewRequirementView extends LitElement {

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

.grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
}

input {
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid #d1d5db;
}

button {
    margin-top: 20px;
    padding: 12px 18px;
    background: #6366f1;
    color: white;
    border: none;
    border-radius: 10px;
    cursor: pointer;
}
`;

    render() {
        return html`
<div class="layout">

    <app-sidebar></app-sidebar>

    <div class="main">
    <h1>New Requirement</h1>

<app-stepper .activeStep=${1}></app-stepper>

<div class="card">

<div class="grid">
<input placeholder="Client Name">
<input placeholder="Role">

<input placeholder="Department">
<input placeholder="Location">

<input placeholder="Experience">
<input placeholder="Joining Period">

<input placeholder="Employment Type">
<input placeholder="Salary Range">

<input placeholder="Open Positions">
<input placeholder="Hiring Manager">
    </div>

    <button @click=${() => window.location.href='/skills'}>
Next
</button>

</div>
</div>
</div>
    `;
    }
}

customElements.define('new-requirement-view', NewRequirementView);
