/**
 * NoteForm Custom Element
 * Provides form interface for adding new notes with real-time validation
 */
class NoteForm extends HTMLElement {
    constructor() {
        super();
        this.titleInput = null;
        this.bodyTextarea = null;
        this.submitButton = null;
        this.form = null;
    }

    /**
     * Called when element is added to DOM
     */
    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    /**
     * Render the form component
     */
    render() {
        this.innerHTML = `
            <form class="note-form" id="noteForm">
                <h2 class="form-title">
                    <i class="fas fa-plus-circle"></i> Tambah Catatan Baru
                </h2>
                
                <div class="form-group">
                    <label for="noteTitle">
                        <i class="fas fa-heading"></i> Judul Catatan
                    </label>
                    <input 
                        type="text" 
                        id="noteTitle" 
                        class="form-input" 
                        placeholder="Masukkan judul catatan..."
                        required
                        minlength="3"
                        maxlength="100"
                    >
                    <span class="error-message" id="titleError"></span>
                </div>

                <div class="form-group">
                    <label for="noteBody">
                        <i class="fas fa-align-left"></i> Isi Catatan
                    </label>
                    <textarea 
                        id="noteBody" 
                        class="form-textarea" 
                        placeholder="Tulis isi catatan di sini..."
                        required
                        minlength="10"
                        maxlength="1000"
                        rows="6"
                    ></textarea>
                    <span class="error-message" id="bodyError"></span>
                </div>

                <button type="submit" class="form-button" id="submitButton">
                    <i class="fas fa-save"></i> Tambah Catatan
                </button>
            </form>
        `;
    }

    /**
     * Setup event listeners for form interactions and validation
     */
    setupEventListeners() {
        this.form = this.querySelector('#noteForm');
        this.titleInput = this.querySelector('#noteTitle');
        this.bodyTextarea = this.querySelector('#noteBody');
        this.submitButton = this.querySelector('#submitButton');

        // Set initial button state
        this.submitButton.disabled = true;

        // Real-time validation
        this.titleInput.addEventListener('input', () => this.validateTitle());
        this.bodyTextarea.addEventListener('input', () => this.validateBody());

        // Form submission
        this.form.addEventListener('submit', e => this.handleSubmit(e));
    }

    /**
     * Validate title input in real-time
     * @returns {boolean} True if valid, false otherwise
     */
    validateTitle() {
        const titleError = this.querySelector('#titleError');
        const title = this.titleInput.value.trim();

        if (title.length === 0) {
            this.showError(
                this.titleInput,
                titleError,
                'Judul tidak boleh kosong'
            );
            return false;
        } else if (title.length < 3) {
            this.showError(
                this.titleInput,
                titleError,
                'Judul minimal 3 karakter'
            );
            return false;
        } else if (title.length > 100) {
            this.showError(
                this.titleInput,
                titleError,
                'Judul maksimal 100 karakter'
            );
            return false;
        } else {
            this.clearError(this.titleInput, titleError);
            return true;
        }
    }

    /**
     * Validate body textarea in real-time
     * @returns {boolean} True if valid, false otherwise
     */
    validateBody() {
        const bodyError = this.querySelector('#bodyError');
        const body = this.bodyTextarea.value.trim();

        if (body.length === 0) {
            this.showError(
                this.bodyTextarea,
                bodyError,
                'Isi catatan tidak boleh kosong'
            );
            return false;
        } else if (body.length < 10) {
            this.showError(
                this.bodyTextarea,
                bodyError,
                'Isi catatan minimal 10 karakter'
            );
            return false;
        } else if (body.length > 1000) {
            this.showError(
                this.bodyTextarea,
                bodyError,
                'Isi catatan maksimal 1000 karakter'
            );
            return false;
        } else {
            this.clearError(this.bodyTextarea, bodyError);
            return true;
        }
    }

    /**
     * Show validation error message
     * @param {HTMLElement} input - Input element
     * @param {HTMLElement} errorElement - Error message element
     * @param {string} message - Error message text
     */
    showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
        this.updateSubmitButton();
    }

    /**
     * Clear validation error message
     * @param {HTMLElement} input - Input element
     * @param {HTMLElement} errorElement - Error message element
     */
    clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
        this.updateSubmitButton();
    }

    /**
     * Update submit button state based on validation
     */
    updateSubmitButton() {
        const isValid = this.isFormValid();
        this.submitButton.disabled = !isValid;
    }

    /**
     * Check if form is valid
     * @returns {boolean} Form validity status
     * @private
     */
    isFormValid() {
        const titleValue = this.titleInput.value.trim();
        const bodyValue = this.bodyTextarea.value.trim();

        return (
            titleValue.length >= 3 &&
            titleValue.length <= 100 &&
            bodyValue.length >= 10 &&
            bodyValue.length <= 1000
        );
    }

    /**
     * Handle form submission
     * @param {Event} e - Submit event
     */
    async handleSubmit(e) {
        e.preventDefault();

        if (!this.validateForm()) {
            return;
        }

        const noteData = this.getFormData();

        if (window.notesApp) {
            await window.notesApp.addNote(noteData);
            this.resetForm();
        } else {
            console.error('NotesApp instance not found on window object');
        }
    }

    /**
     * Validate entire form
     * @returns {boolean} Form validation result
     * @private
     */
    validateForm() {
        const isValidTitle = this.validateTitle();
        const isValidBody = this.validateBody();
        return isValidTitle && isValidBody;
    }

    /**
     * Get form data as object
     * @returns {Object} Form data object
     * @private
     */
    getFormData() {
        return {
            title: this.titleInput.value.trim(),
            body: this.bodyTextarea.value.trim(),
        };
    }

    /**
     * Reset form to initial state
     */
    resetForm() {
        this.form.reset();
        this.clearError(this.titleInput, this.querySelector('#titleError'));
        this.clearError(this.bodyTextarea, this.querySelector('#bodyError'));

        // Reset button state after form reset
        setTimeout(() => {
            this.submitButton.disabled = true;
        }, 50);
    }
}

// Register the custom element
customElements.define('note-form', NoteForm);
