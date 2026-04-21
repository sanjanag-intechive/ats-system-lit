import { LitElement, html, css } from 'lit';

class AppStepper extends LitElement {

    activeStep = 1;

    static properties = {
        activeStep: { type: Number }
    };

    static styles = css`
    .stepper {
    display: flex;
    align-items: center;
    gap: 24px;
    margin: 30px 0;
}

.step {
    display: flex;
    align-items: center;
    gap: 12px;
}

.circle {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid #d1d5db;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
    font-weight: 600;
    background: white;
}

.active {
    background: #6366f1;
    color: white;
    border: none;
}

.line {
    width: 60px;
    height: 2px;
    background: #e5e7eb;
}
`;

    renderStep(number: number, label: string) {
        return html`
<div class="step">
<div class="circle ${this.activeStep === number ? 'active' : ''}">
    ${number}
</div>
<span>${label}</span>
</div>
    `;
    }

    render() {
        return html`
<div class="stepper">

    ${this.renderStep(1, 'Basic Info')}
<div class="line"></div>

${this.renderStep(2, 'Skills')}
<div class="line"></div>

${this.renderStep(3, 'Description')}
<div class="line"></div>

${this.renderStep(4, 'Posting')}

</div>
    `;
    }
}

customElements.define('app-stepper', AppStepper);
