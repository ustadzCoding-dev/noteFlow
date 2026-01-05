/**
 * NoteFlow Application Entry Point
 * Submission 2: RESTful API + Webpack Integration
 */

// Import styles
import './styles/main.css';

// Import components
import './components/app-bar.js';
import './components/note-item.js';
import './components/note-form.js';
import './components/loading-indicator.js';
import './components/notification.js';

// Import main application
import NotesApp from './scripts/app.js';

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new NotesApp();

    // Expose to window for component communication
    window.notesApp = app;

    console.log('🚀 NoteFlow App initialized with API integration');
});
