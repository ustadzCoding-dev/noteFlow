/**
 * LoadingIndicator Custom Element
 * Shows loading spinner during API requests
 */
class LoadingIndicator extends HTMLElement {
    constructor() {
        super();
        this.isVisible = false;
    }

    /**
     * Called when element is added to DOM
     */
    connectedCallback() {
        this.render();
        this.hide(); // Initially hidden
    }

    /**
     * Render the loading indicator component
     */
    render() {
        this.innerHTML = `
            <div class="loading-overlay">
                <div class="loading-content">
                    <div class="loading-spinner">
                        <i class="fas fa-spinner fa-spin"></i>
                    </div>
                    <p class="loading-text">Loading...</p>
                </div>
            </div>
        `;
    }

    /**
     * Show loading indicator
     * @param {string} message - Optional loading message
     */
    show(message = 'Loading...') {
        this.isVisible = true;
        this.style.display = 'flex';

        const textElement = this.querySelector('.loading-text');
        if (textElement) {
            textElement.textContent = message;
        }

        // Add animation class
        setTimeout(() => {
            this.classList.add('show');
        }, 10);
    }

    /**
     * Hide loading indicator
     */
    hide() {
        this.isVisible = false;
        this.classList.remove('show');

        // Hide after animation completes
        setTimeout(() => {
            this.style.display = 'none';
        }, 300);
    }

    /**
     * Check if loading indicator is currently visible
     * @returns {boolean} Visibility status
     */
    isShowing() {
        return this.isVisible;
    }
}

// Register the custom element
customElements.define('loading-indicator', LoadingIndicator);
