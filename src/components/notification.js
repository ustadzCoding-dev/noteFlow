/**
 * Notification Custom Element
 * Modern toast notifications untuk feedback yang lebih menarik
 */
class Notification extends HTMLElement {
    constructor() {
        super();
        this.notifications = [];
        this.container = null;
    }

    /**
     * Called when element is added to DOM
     */
    connectedCallback() {
        this.render();
        this.setupContainer();
    }

    /**
     * Render the notification container
     */
    render() {
        this.innerHTML = `
            <div class="notification-container" id="notificationContainer">
                <!-- Notifications will be added here dynamically -->
            </div>
        `;
        this.container = this.querySelector('#notificationContainer');
    }

    /**
     * Setup notification container styles
     */
    setupContainer() {
        if (this.container) {
            this.container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 12px;
                pointer-events: none;
            `;
        }
    }

    /**
     * Show success notification
     * @param {string} message - Success message
     * @param {number} duration - Duration in milliseconds
     */
    showSuccess(message, duration = 4000) {
        this.showNotification(message, 'success', duration);
    }

    /**
     * Show error notification
     * @param {string} message - Error message
     * @param {number} duration - Duration in milliseconds
     */
    showError(message, duration = 5000) {
        this.showNotification(message, 'error', duration);
    }

    /**
     * Show info notification
     * @param {string} message - Info message
     * @param {number} duration - Duration in milliseconds
     */
    showInfo(message, duration = 4000) {
        this.showNotification(message, 'info', duration);
    }

    /**
     * Show warning notification
     * @param {string} message - Warning message
     * @param {number} duration - Duration in milliseconds
     */
    showWarning(message, duration = 4000) {
        this.showNotification(message, 'warning', duration);
    }

    /**
     * Show notification with specified type
     * @param {string} message - Notification message
     * @param {string} type - Notification type (success, error, info, warning)
     * @param {number} duration - Duration in milliseconds
     */
    showNotification(message, type = 'info', duration = 4000) {
        const notification = this.createNotificationElement(message, type);

        // Add to container
        this.container.appendChild(notification);
        this.notifications.push(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        // Auto remove after duration
        setTimeout(() => {
            this.removeNotification(notification);
        }, duration);

        // Manual close button
        const closeBtn = notification.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.removeNotification(notification);
            });
        }
    }

    /**
     * Create notification element
     * @param {string} message - Notification message
     * @param {string} type - Notification type
     * @returns {HTMLElement} Notification element
     */
    createNotificationElement(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;

        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle',
        };

        const colors = {
            success: '#48bb78',
            error: '#e53e3e',
            warning: '#f6ad55',
            info: '#4299e1',
        };

        notification.style.cssText = `
            background: rgba(227, 221, 215, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(227, 221, 215, 0.2);
            border-left: 4px solid ${colors[type]};
            border-radius: 12px;
            padding: 16px 20px;
            min-width: 320px;
            max-width: 400px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
            color: rgba(227, 221, 215, 0.9);
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            line-height: 1.5;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            pointer-events: auto;
            position: relative;
            overflow: hidden;
        `;

        notification.innerHTML = `
            <div style="display: flex; align-items: flex-start; gap: 12px;">
                <div style="color: ${colors[type]}; font-size: 18px; margin-top: 2px; flex-shrink: 0;">
                    <i class="${icons[type]}"></i>
                </div>
                <div style="flex: 1; min-width: 0;">
                    <p style="margin: 0; word-wrap: break-word;">${this.escapeHtml(message)}</p>
                </div>
                <button class="notification-close" style="
                    background: none;
                    border: none;
                    color: rgba(227, 221, 215, 0.6);
                    cursor: pointer;
                    padding: 4px;
                    border-radius: 4px;
                    transition: all 0.2s ease;
                    flex-shrink: 0;
                    font-size: 16px;
                    line-height: 1;
                    margin-top: -2px;
                " onmouseover="this.style.color='rgba(227, 221, 215, 0.9)'; this.style.background='rgba(227, 221, 215, 0.1)'" 
                   onmouseout="this.style.color='rgba(227, 221, 215, 0.6)'; this.style.background='none'">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="notification-progress" style="
                position: absolute;
                bottom: 0;
                left: 0;
                height: 3px;
                background: ${colors[type]};
                width: 100%;
                transform-origin: left;
                animation: notificationProgress 4s linear forwards;
            "></div>
        `;

        // Add show class for animation
        notification.classList.add('notification-enter');

        return notification;
    }

    /**
     * Remove notification with animation
     * @param {HTMLElement} notification - Notification element to remove
     */
    removeNotification(notification) {
        if (!notification || !notification.parentNode) return;

        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';

        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }

            // Remove from array
            const index = this.notifications.indexOf(notification);
            if (index > -1) {
                this.notifications.splice(index, 1);
            }
        }, 300);
    }

    /**
     * Clear all notifications
     */
    clearAll() {
        this.notifications.forEach(notification => {
            this.removeNotification(notification);
        });
    }

    /**
     * Escape HTML to prevent XSS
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
customElements.define('notification-system', Notification);

// Add CSS animations
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification.show {
            transform: translateX(0) !important;
            opacity: 1 !important;
        }

        @keyframes notificationProgress {
            from {
                transform: scaleX(1);
            }
            to {
                transform: scaleX(0);
            }
        }

        .notification:hover .notification-progress {
            animation-play-state: paused;
        }

        @media (max-width: 480px) {
            .notification-container {
                left: 20px !important;
                right: 20px !important;
            }
            
            .notification {
                min-width: auto !important;
                max-width: none !important;
            }
        }
    `;
    document.head.appendChild(style);
}
