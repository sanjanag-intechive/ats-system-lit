import { LitElement, html, css } from 'lit';

class AppSidebar extends LitElement {

    static styles = css`
        :host {
            display: block;
        }

        .sidebar {
            width: 250px;
            min-height: 100vh;
            background: rgba(15, 23, 42, 0.92);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            color: white;
            padding: 28px 18px;
            box-shadow: 8px 0 30px rgba(0,0,0,0.08);
            position: sticky;
            top: 0;
        }

        .logo {
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 36px;
            color: white;
            letter-spacing: 0.5px;
        }

        .nav {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px 16px;
            border-radius: 14px;
            cursor: pointer;
            color: #cbd5e1;
            font-size: 15px;
            transition: all 0.25s ease;
        }

        .item:hover {
            background: rgba(99,102,241,0.12);
            transform: translateX(4px);
            color: white;
        }

        .active {
            background: linear-gradient(135deg, rgba(99,102,241,0.25), rgba(79,70,229,0.35));
            color: white;
            box-shadow: 0 0 18px rgba(99,102,241,0.25);
        }

        .icon {
            font-size: 16px;
            width: 18px;
            text-align: center;
        }
    `;

    get currentPath() {
        return window.location.pathname;
    }

    navigate(path: string) {
        window.location.href = path;
    }

    item(path: string, icon: string, label: string) {
        const active = this.currentPath.includes(path);

        return html`
            <div
                class="item ${active ? 'active' : ''}"
                @click=${() => this.navigate(path)}
            >
                <span class="icon">${icon}</span>
                <span>${label}</span>
            </div>
        `;
    }

    render() {
        return html`
            <div class="sidebar">

                <div class="logo">HR Portal</div>

                <div class="nav">

                    ${this.item('/dashboard', '📊', 'Dashboard')}

                    ${this.item('/jobs', '📁', 'Requirements')}

                    ${this.item('/pipeline', '📌', 'Tracking')}

                    ${this.item('/interviews', '📅', 'Interviews')}

                    ${this.item('/candidates', '👤', 'Candidates')}

                </div>

            </div>
        `;
    }
}

customElements.define('app-sidebar', AppSidebar);
