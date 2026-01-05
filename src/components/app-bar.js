/**
 * AppBar Custom Element
 * Displays the application header with branding and description
 */
class AppBar extends HTMLElement {
    constructor() {
        super();
    }

    /**
     * Called when element is added to DOM
     */
    connectedCallback() {
        this.render();
    }

    /**
     * Render the app bar component
     */
    render() {
        this.innerHTML = `
            <header class="app-bar">
                <div class="app-bar-content">
                    <div class="app-branding">
                        <h1><i class="fas fa-sticky-note"></i> NoteFlow</h1>
                        <p class="app-subtitle">
                            <i class="fas fa-pen-fancy"></i> Aplikasi pencatatan modern dengan API
                        </p>
                    </div>
                    <div class="app-version">
                        <span class="version-badge">v2.0</span>
                    </div>
                </div>
            </header>
        `;
    }
}

// Register the custom element
customElements.define('app-bar', AppBar);
