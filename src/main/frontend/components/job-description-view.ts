import { LitElement, html, css } from 'lit';
import './app-sidebar';
import './app-stepper';

class JobDescriptionView extends LitElement {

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
    max-width: 800px;
}

        . actions {
        margin-top: 20px;
        display: flex;
        gap: 12px;
    } 
        textarea {
    display: block;
    width: 100%;
    min-height: 100px;
    margin-bottom: 14px;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid #d1d5db;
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

    render() {
        return html`
<div class="layout">

    <app-sidebar></app-sidebar>

    <div class="main">
    <h1>Job Description</h1>

        <app-stepper .activeStep=${3}></app-stepper>

        <div class="card">
<textarea placeholder="Job Summary"></textarea>
    <textarea placeholder="Roles and Responsibilities"></textarea>
    <textarea placeholder="Technical Qualification"></textarea>
    <textarea placeholder="Generic Qualification"></textarea>

            <div class="actions">
        <button @click=${() => window.location.href='/skills'}>
        Back
        </button>

        <button @click=${() => window.location.href='/posting'}>
        Next
        </button>
        </div>

</div>
</div>
</div>
    `;
    }
}

customElements.define('job-description-view', JobDescriptionView);
