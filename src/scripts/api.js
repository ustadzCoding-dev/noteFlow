/**
 * Notes API Service
 * Handles all communication with Notes API V2
 * Provides centralized API methods with consistent error handling
 */

const API_BASE_URL = 'https://notes-api.dicoding.dev/v2';
const API_TIMEOUT = 10000; // 10 seconds

class NotesAPI {
    /**
     * Get all notes from API
     * @returns {Promise<Array>} Array of notes
     */
    static async getAllNotes() {
        return this.makeRequest('/notes', 'GET', null, 'Failed to fetch notes');
    }

    /**
     * Get archived notes from API
     * @returns {Promise<Array>} Array of archived notes
     */
    static async getArchivedNotes() {
        return this.makeRequest(
            '/notes/archived',
            'GET',
            null,
            'Failed to fetch archived notes'
        );
    }

    /**
     * Create a new note
     * @param {Object} noteData - Note data {title, body}
     * @returns {Promise<Object>} Created note object
     */
    static async createNote(noteData) {
        this.validateNoteData(noteData);
        return this.makeRequest(
            '/notes',
            'POST',
            noteData,
            'Failed to create note'
        );
    }

    /**
     * Delete a note by ID
     * @param {string} noteId - Note ID to delete
     * @returns {Promise<boolean>} Success status
     */
    static async deleteNote(noteId) {
        this.validateNoteId(noteId);
        await this.makeRequest(
            `/notes/${noteId}`,
            'DELETE',
            null,
            'Failed to delete note'
        );
        return true;
    }

    /**
     * Archive a note by ID
     * @param {string} noteId - Note ID to archive
     * @returns {Promise<boolean>} Success status
     */
    static async archiveNote(noteId) {
        this.validateNoteId(noteId);
        await this.makeRequest(
            `/notes/${noteId}/archive`,
            'POST',
            null,
            'Failed to archive note'
        );
        return true;
    }

    /**
     * Unarchive a note by ID
     * @param {string} noteId - Note ID to unarchive
     * @returns {Promise<boolean>} Success status
     */
    static async unarchiveNote(noteId) {
        this.validateNoteId(noteId);
        await this.makeRequest(
            `/notes/${noteId}/unarchive`,
            'POST',
            null,
            'Failed to unarchive note'
        );
        return true;
    }

    /**
     * Make HTTP request with consistent error handling
     * @param {string} endpoint - API endpoint
     * @param {string} method - HTTP method
     * @param {Object|null} data - Request body data
     * @param {string} errorMessage - Default error message
     * @returns {Promise<any>} API response data
     * @private
     */
    static async makeRequest(endpoint, method, data, errorMessage) {
        try {
            const config = {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            if (data) {
                config.body = JSON.stringify(data);
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);
            config.signal = controller.signal;

            const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
            clearTimeout(timeoutId);

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || errorMessage);
            }

            return result.data || result;
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error(
                    'Request timeout - please check your connection'
                );
            }
            console.error(`API Error (${method} ${endpoint}):`, error);
            throw error;
        }
    }

    /**
     * Validate note data before API call
     * @param {Object} noteData - Note data to validate
     * @private
     */
    static validateNoteData(noteData) {
        if (!noteData || typeof noteData !== 'object') {
            throw new Error('Note data is required and must be an object');
        }

        if (
            !noteData.title ||
            typeof noteData.title !== 'string' ||
            noteData.title.trim().length === 0
        ) {
            throw new Error(
                'Note title is required and must be a non-empty string'
            );
        }

        if (
            !noteData.body ||
            typeof noteData.body !== 'string' ||
            noteData.body.trim().length === 0
        ) {
            throw new Error(
                'Note body is required and must be a non-empty string'
            );
        }
    }

    /**
     * Validate note ID before API call
     * @param {string} noteId - Note ID to validate
     * @private
     */
    static validateNoteId(noteId) {
        if (
            !noteId ||
            typeof noteId !== 'string' ||
            noteId.trim().length === 0
        ) {
            throw new Error(
                'Note ID is required and must be a non-empty string'
            );
        }
    }
}

export default NotesAPI;
