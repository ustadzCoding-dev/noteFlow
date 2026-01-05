/**
 * Main Notes Application Class
 * Handles note management, API integration, and user interactions
 * Submission 2: RESTful API Integration
 */

import NotesAPI from './api.js';

class NotesApp {
    constructor() {
        this.notes = [];
        this.archivedNotes = [];
        this.notesContainer = null;
        this.loadingIndicator = null;
        this.notificationSystem = null;
        this.isShowingArchived = false;
        this.init();
    }

    /**
     * Initialize the application
     * Ensures DOM is ready before setup
     */
    async init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            await this.setup();
        }
    }

    /**
     * Setup application after DOM is ready
     * Initializes DOM references, event listeners, and loads initial data
     */
    async setup() {
        this.initializeDOMReferences();
        this.setupEventListeners();
        await this.loadNotesFromAPI();
    }

    /**
     * Initialize DOM element references
     * @private
     */
    initializeDOMReferences() {
        this.notesContainer = document.getElementById('notes-container');
        this.loadingIndicator = document.querySelector('loading-indicator');
        this.notificationSystem = document.querySelector('notification-system');

        if (!this.notesContainer) {
            throw new Error('Required DOM element "notes-container" not found');
        }
    }

    /**
     * Load notes data from API based on current view mode
     * Handles both regular and archived notes
     */
    async loadNotesFromAPI() {
        try {
            this.showLoading('Memuat catatan...');

            const notes = this.isShowingArchived
                ? await NotesAPI.getArchivedNotes()
                : await NotesAPI.getAllNotes();

            if (this.isShowingArchived) {
                this.archivedNotes = notes;
            } else {
                this.notes = notes;
            }

            this.renderNotes(notes);
        } catch (error) {
            console.error('Failed to load notes:', error);
            this.showError(`Gagal memuat catatan: ${error.message}`);
            this.renderEmptyState();
        } finally {
            this.hideLoading();
        }
    }

    /**
     * Render notes to the DOM using custom elements
     * @param {Array} notesToRender - Array of notes to render
     */
    renderNotes(notesToRender = null) {
        if (!this.notesContainer) {
            console.error('Notes container not found');
            return;
        }

        const notes = notesToRender || this.getCurrentNotes();
        this.clearNotesContainer();

        if (notes.length === 0) {
            this.renderEmptyState();
            return;
        }

        this.renderNoteElements(notes);
    }

    /**
     * Get current notes based on view mode
     * @returns {Array} Current notes array
     * @private
     */
    getCurrentNotes() {
        return this.isShowingArchived ? this.archivedNotes : this.notes;
    }

    /**
     * Clear notes container
     * @private
     */
    clearNotesContainer() {
        this.notesContainer.innerHTML = '';
    }

    /**
     * Render note elements to container
     * @param {Array} notes - Notes to render
     * @private
     */
    renderNoteElements(notes) {
        const fragment = document.createDocumentFragment();

        notes.forEach(note => {
            const noteElement = this.createNoteElement(note);
            fragment.appendChild(noteElement);
        });

        this.notesContainer.appendChild(fragment);
    }

    /**
     * Create a single note element
     * @param {Object} note - Note data object
     * @returns {HTMLElement} Note element
     * @private
     */
    createNoteElement(note) {
        const noteElement = document.createElement('note-item');
        noteElement.setAttribute('note-id', note.id);
        noteElement.setAttribute('title', note.title);
        noteElement.setAttribute('body', note.body);
        noteElement.setAttribute('created-at', note.createdAt);
        noteElement.setAttribute(
            'archived',
            note.archived?.toString() || 'false'
        );
        return noteElement;
    }

    /**
     * Render empty state when no notes are available
     */
    renderEmptyState() {
        const { message, icon, subtitle } = this.getEmptyStateContent();

        this.notesContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <i class="${icon}"></i>
                </div>
                <h3 class="empty-state-title">
                    <i class="fas fa-info-circle"></i> ${message}
                </h3>
                <p class="empty-state-subtitle">
                    <i class="fas fa-arrow-left"></i> ${subtitle}
                </p>
            </div>
        `;
    }

    /**
     * Get empty state content based on current view
     * @returns {Object} Empty state content object
     * @private
     */
    getEmptyStateContent() {
        return this.isShowingArchived
            ? {
                  message: 'Belum ada catatan yang diarsipkan',
                  icon: 'fas fa-archive',
                  subtitle:
                      'Arsipkan beberapa catatan untuk melihatnya di sini',
              }
            : {
                  message: 'Belum ada catatan',
                  icon: 'fas fa-sticky-note',
                  subtitle: 'Mulai dengan menambahkan catatan pertama Anda!',
              };
    }

    /**
     * Setup event listeners for the application
     */
    setupEventListeners() {
        this.setupButtonEventListeners();
        this.setupNoteActionListeners();
    }

    /**
     * Setup button event listeners
     * @private
     */
    setupButtonEventListeners() {
        const refreshBtn = document.getElementById('refreshBtn');
        const archiveToggleBtn = document.getElementById('archiveToggleBtn');

        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshNotes());
        }

        if (archiveToggleBtn) {
            archiveToggleBtn.addEventListener('click', () =>
                this.toggleArchiveView()
            );
        }
    }

    /**
     * Setup note action event listeners
     * @private
     */
    setupNoteActionListeners() {
        const noteActions = [
            {
                event: 'note-delete',
                handler: e => this.handleDeleteNote(e.detail.noteId),
            },
            {
                event: 'note-archive',
                handler: e => this.handleArchiveNote(e.detail.noteId),
            },
            {
                event: 'note-unarchive',
                handler: e => this.handleUnarchiveNote(e.detail.noteId),
            },
        ];

        noteActions.forEach(({ event, handler }) => {
            document.addEventListener(event, handler);
        });
    }

    /**
     * Add a new note via API
     * @param {Object} noteData - The note data object {title, body}
     */
    async addNote(noteData) {
        try {
            this.showLoading('Menyimpan catatan...');

            const newNote = await NotesAPI.createNote({
                title: noteData.title,
                body: noteData.body,
            });

            // Refresh notes to show the new addition
            await this.loadNotesFromAPI();

            this.showSuccess('🎉 Catatan berhasil ditambahkan!');
        } catch (error) {
            this.showError('Gagal menambahkan catatan: ' + error.message);
        } finally {
            this.hideLoading();
        }
    }

    /**
     * Delete a note via API with confirmation
     * @param {string} noteId - ID of note to delete
     */
    async handleDeleteNote(noteId) {
        if (
            !this.confirmAction(
                'Apakah Anda yakin ingin menghapus catatan ini?'
            )
        ) {
            return;
        }

        await this.performNoteAction(
            () => NotesAPI.deleteNote(noteId),
            'Menghapus catatan...',
            '🗑️ Catatan berhasil dihapus!',
            'Gagal menghapus catatan'
        );
    }

    /**
     * Archive a note via API
     * @param {string} noteId - ID of note to archive
     */
    async handleArchiveNote(noteId) {
        await this.performNoteAction(
            () => NotesAPI.archiveNote(noteId),
            'Mengarsipkan catatan...',
            '📁 Catatan berhasil diarsipkan!',
            'Gagal mengarsipkan catatan',
            'warning'
        );
    }

    /**
     * Unarchive a note via API
     * @param {string} noteId - ID of note to unarchive
     */
    async handleUnarchiveNote(noteId) {
        await this.performNoteAction(
            () => NotesAPI.unarchiveNote(noteId),
            'Membatalkan arsip...',
            '↩️ Catatan berhasil dikembalikan!',
            'Gagal membatalkan arsip'
        );
    }

    /**
     * Perform a note action with consistent error handling
     * @param {Function} apiCall - API function to call
     * @param {string} loadingMessage - Loading message
     * @param {string} successMessage - Success message
     * @param {string} errorPrefix - Error message prefix
     * @param {string} notificationType - Type of success notification
     * @private
     */
    async performNoteAction(
        apiCall,
        loadingMessage,
        successMessage,
        errorPrefix,
        notificationType = 'success'
    ) {
        try {
            this.showLoading(loadingMessage);
            await apiCall();
            await this.loadNotesFromAPI();

            const notificationMethod = `show${notificationType.charAt(0).toUpperCase() + notificationType.slice(1)}`;
            if (notificationType === 'warning') {
                this.showWarning(successMessage);
            } else if (notificationType === 'info') {
                this.showInfo(successMessage);
            } else {
                this.showSuccess(successMessage);
            }
        } catch (error) {
            console.error(`${errorPrefix}:`, error);
            this.showError(`${errorPrefix}: ${error.message}`);
        } finally {
            this.hideLoading();
        }
    }

    /**
     * Show confirmation dialog
     * @param {string} message - Confirmation message
     * @returns {boolean} User confirmation result
     * @private
     */
    confirmAction(message) {
        return confirm(message);
    }

    /**
     * Refresh notes from API
     */
    async refreshNotes() {
        await this.loadNotesFromAPI();
    }

    /**
     * Toggle between normal and archived notes view
     */
    async toggleArchiveView() {
        this.isShowingArchived = !this.isShowingArchived;

        const archiveToggleBtn = document.getElementById('archiveToggleBtn');
        if (archiveToggleBtn) {
            if (this.isShowingArchived) {
                archiveToggleBtn.innerHTML =
                    '<i class="fas fa-list"></i> Lihat Catatan';
            } else {
                archiveToggleBtn.innerHTML =
                    '<i class="fas fa-archive"></i> Lihat Arsip';
            }
        }

        await this.loadNotesFromAPI();
    }

    /**
     * Show loading indicator
     * @param {string} message - Loading message
     */
    showLoading(message = 'Loading...') {
        if (this.loadingIndicator) {
            this.loadingIndicator.show(message);
        }
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        if (this.loadingIndicator) {
            this.loadingIndicator.hide();
        }
    }

    /**
     * Show success message
     * @param {string} message - Success message
     */
    showSuccess(message) {
        if (this.notificationSystem) {
            this.notificationSystem.showSuccess(message);
        } else {
            alert('✅ ' + message);
        }
    }

    /**
     * Show error message
     * @param {string} message - Error message
     */
    showError(message) {
        if (this.notificationSystem) {
            this.notificationSystem.showError(message);
        } else {
            alert('❌ ' + message);
        }
    }

    /**
     * Show info message
     * @param {string} message - Info message
     */
    showInfo(message) {
        if (this.notificationSystem) {
            this.notificationSystem.showInfo(message);
        } else {
            alert('ℹ️ ' + message);
        }
    }

    /**
     * Show warning message
     * @param {string} message - Warning message
     */
    showWarning(message) {
        if (this.notificationSystem) {
            this.notificationSystem.showWarning(message);
        } else {
            alert('⚠️ ' + message);
        }
    }
}

export default NotesApp;
