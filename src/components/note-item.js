/**
 * NoteItem Custom Element
 * Displays individual note with title, body, date, and action buttons
 */
class NoteItem extends HTMLElement {
    constructor() {
        super();
    }

    /**
     * Called when element is added to DOM
     */
    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    /**
     * Define which attributes to observe for changes
     * @returns {Array} Array of attribute names to observe
     */
    static get observedAttributes() {
        return ['note-id', 'title', 'body', 'created-at', 'archived'];
    }

    /**
     * Called when observed attributes change
     * @param {string} name - Attribute name
     * @param {string} oldValue - Previous value
     * @param {string} newValue - New value
     */
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
            this.setupEventListeners();
        }
    }

    /**
     * Format date string to Indonesian locale
     * @param {string} dateString - ISO date string
     * @returns {string} Formatted date string
     */
    formatDate(dateString) {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        };
        return date.toLocaleDateString('id-ID', options);
    }

    /**
     * Render the note item component
     */
    render() {
        const noteId = this.getAttribute('note-id') || '';
        const title = this.getAttribute('title') || 'Tanpa Judul';
        const body = this.getAttribute('body') || 'Tanpa konten';
        const createdAt =
            this.getAttribute('created-at') || new Date().toISOString();
        const archived = this.getAttribute('archived') === 'true';

        this.innerHTML = `
            <article class="note-item ${archived ? 'archived' : ''}">
                <div class="note-content">
                    <h3 class="note-title">
                        <i class="fas fa-file-alt"></i> ${this.escapeHtml(title)}
                    </h3>
                    <p class="note-body">${this.escapeHtml(body)}</p>
                    <time class="note-date">
                        <i class="fas fa-clock"></i> ${this.formatDate(createdAt)}
                    </time>
                    ${archived ? '<span class="archived-badge"><i class="fas fa-archive"></i> Diarsipkan</span>' : ''}
                </div>
                <div class="note-actions">
                    ${
                        archived
                            ? `<button class="action-btn unarchive-btn" data-note-id="${noteId}" title="Batalkan Arsip">
                               <i class="fas fa-undo"></i>
                           </button>`
                            : `<button class="action-btn archive-btn" data-note-id="${noteId}" title="Arsipkan">
                               <i class="fas fa-archive"></i>
                           </button>`
                    }
                    <button class="action-btn delete-btn" data-note-id="${noteId}" title="Hapus">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </article>
        `;
    }

    /**
     * Setup event listeners for note actions
     */
    setupEventListeners() {
        this.setupActionButton(
            '.delete-btn',
            this.dispatchDeleteEvent.bind(this)
        );
        this.setupActionButton(
            '.archive-btn',
            this.dispatchArchiveEvent.bind(this)
        );
        this.setupActionButton(
            '.unarchive-btn',
            this.dispatchUnarchiveEvent.bind(this)
        );
    }

    /**
     * Setup individual action button event listener
     * @param {string} selector - Button selector
     * @param {Function} handler - Event handler function
     * @private
     */
    setupActionButton(selector, handler) {
        const button = this.querySelector(selector);
        if (button) {
            button.addEventListener('click', e => {
                const noteId = e.target.closest(selector).dataset.noteId;
                if (noteId) {
                    handler(noteId);
                }
            });
        }
    }

    /**
     * Dispatch delete event
     * @param {string} noteId - Note ID to delete
     */
    dispatchDeleteEvent(noteId) {
        this.dispatchNoteEvent('note-delete', noteId);
    }

    /**
     * Dispatch archive event
     * @param {string} noteId - Note ID to archive
     */
    dispatchArchiveEvent(noteId) {
        this.dispatchNoteEvent('note-archive', noteId);
    }

    /**
     * Dispatch unarchive event
     * @param {string} noteId - Note ID to unarchive
     */
    dispatchUnarchiveEvent(noteId) {
        this.dispatchNoteEvent('note-unarchive', noteId);
    }

    /**
     * Dispatch custom note event
     * @param {string} eventType - Event type name
     * @param {string} noteId - Note ID
     * @private
     */
    dispatchNoteEvent(eventType, noteId) {
        const event = new CustomEvent(eventType, {
            detail: { noteId },
            bubbles: true,
        });
        document.dispatchEvent(event);
    }

    /**
     * Escape HTML to prevent XSS attacks
     * @param {string} text - Text to escape
     * @returns {string} Escaped HTML string
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Register the custom element
customElements.define('note-item', NoteItem);
