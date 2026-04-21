import { LitElement, html, css } from 'lit';

class StatusBadge extends LitElement {

    static properties = {
        status: { type: String }
    };

    status = '';

    static styles = css`
        .badge {
            padding: 6px 12px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
            display: inline-block;
        }

        .open {
            background: #dcfce7;
            color: #166534;
        }

        .draft {
            background: #e2e8f0;
            color: #475569;
        }

        .closed {
            background: #fee2e2;
            color: #991b1b;
        }
    `;

    render() {
        const cls =
            this.status === 'Open'
                ? 'open'
                : this.status === 'Closed'
                ? 'closed'
                : 'draft';

        return html`
            <span class="badge ${cls}">
                ${this.status}
            </span>
        `;
    }
}

customElements.define('status-badge', StatusBadge);

