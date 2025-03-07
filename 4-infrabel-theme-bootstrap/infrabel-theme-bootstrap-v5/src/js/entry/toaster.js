/**
 * Toast Severity Types
 * You can add new severities here and they'll work automatically
 */
const ToastSeverity = {
    SUCCESS: 'success',
    INFO: 'info',
    WARNING: 'warning',
    ERROR: 'error',
    CRITICAL: 'critical',
};

/**
 * Default Toast Configuration
 */
const DEFAULT_TOAST_CONFIG = {
    // Timing settings
    messageLife: 10000,              // Toast display time in ms
    updateInterval: 50,              // Update interval for animations

    // Positioning
    position: 'top-right',           // Possible values: 'top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'

    // Progress indicator
    showProgressCircle: true,        // Whether to show the progress circle
    progressCircleRadius: 15,        // Radius of the progress circle

    // Interaction
    closeOnClick: true,              // Whether to close the toast when clicked
    pauseOnHover: true,              // Whether to pause the timer when hovering

    // Animation
    animationDuration: 300,          // Duration of animations in ms

    // Templates
    templates: {
        toast: `
            <div id="{{id}}" class="p-toast-item p-toast-{{severity}}">
                <div class="p-toast-message">
                    <div class="p-toast-message-content">
                        <div class="p-toastmessage-header">
                            {{#if showIcon}}
                            <span class="{{iconClass}}"></span>
                            {{/if}}
                            <span>{{summary}}</span>
                        </div>
                        <div class="p-toastmessage-close">
                            {{progressCircle}}
                        </div>
                    </div>
                    <div class="p-toast-detail-section">
                        <p class="p-toast-detail">{{detail}}</p>
                        {{#if hasAction}}
                        <button class="p-button p-button-link" data-action="true">{{actionLabel}}</button>
                        {{/if}}
                        {{#if hasLink}}
                        <a class="p-button p-button-link" href="{{link}}" target="_blank">{{linkLabel}}</a>
                        {{/if}}
                    </div>
                </div>
            </div>
        `,
        progressCircle: `
            <svg class="progress-ring" width="34" height="34">
                {{#if showProgress}}
                <circle class="circle-bkg" stroke-width="2" r="{{radius}}" cx="50%" cy="50%"></circle>
                <circle class="circle" stroke-width="2" r="{{radius}}" cx="50%" cy="50%"></circle>
                {{else}}
                <circle class="circle-bkg-static" fill="rgba(0, 0, 0, 0.1)" r="11" cx="50%" cy="50%"></circle>
                {{/if}}
                <g class="close-icon" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <line x1="11" y1="11" x2="23" y2="23"></line>
                    <line x1="23" y1="11" x2="11" y2="23"></line>
                </g>
            </svg>
        `
    }
};

// Store global config
let toastConfig = { ...DEFAULT_TOAST_CONFIG };

/**
 * Creates the toast container if it doesn't exist already
 */
function createToastContainer (config) {
    if (!document.getElementById('toast-container')) {
        const container = document.createElement('div');
        container.id = 'toast-container';

        // Set position classes
        let positionClass = 'p-toast-top-right';
        switch (config.position) {
            case 'top-left':
                positionClass = 'p-toast-top-left';
                break;
            case 'bottom-right':
                positionClass = 'p-toast-bottom-right';
                break;
            case 'bottom-left':
                positionClass = 'p-toast-bottom-left';
                break;
            case 'top-center':
                positionClass = 'p-toast-top-center';
                break;
            case 'bottom-center':
                positionClass = 'p-toast-bottom-center';
                break;
            default:
                positionClass = 'p-toast-top-right';
        }

        container.className = `p-toast p-component ${positionClass}`;
        document.body.appendChild(container);
    }
    return document.getElementById('toast-container');
}

/**
 * Initializes the toast manager
 */
function initToastManager (config) {
    // Create container
    const container = createToastContainer(config);

    // Create and attach the toast manager instance
    if (!window.toastManager) {
        window.toastManager = new ToastManager(container, config);
    } else {
        // Update configuration if manager already exists
        window.toastManager.updateConfig(config);
    }

    return window.toastManager;
}

/**
 * Initialize toast handlers for touch events
 */
function initTouchEvents () {
    if (window.toastManager) {
        document.addEventListener('touchend', (e) => {
            window.toastManager.handleTouch(e);
        }, { passive: true });

        document.addEventListener('touchcancel', (e) => {
            window.toastManager.handleTouch(e);
        }, { passive: true });
    }
}

/**
 * Main function to initialize the toast system
 * @param {Object} customConfig - Custom configuration options
 */
export function initToaster (customConfig = {}) {
    // Merge custom config with defaults
    toastConfig = {
        ...DEFAULT_TOAST_CONFIG,
        ...customConfig
    };

    const toastManager = initToastManager(toastConfig);
    initTouchEvents();

    // Add convenience methods to window for global access
    window.toast = {
        // Generic method
        show: (severity, summary, detail, options = {}) =>
            toastManager.showToast(ToastSeverity[severity.toUpperCase()] || 'info', summary, detail, options),

        // Add all generated methods automatically
        ...Object.entries(ToastSeverity).reduce((acc, [key, value]) => {
            acc[key.toLowerCase()] = (summary, detail, options = {}) =>
                toastManager.showToast(value, summary, detail, options);
            return acc;
        }, {}),

        // Other methods
        deleteAll: () => toastManager.deleteAll(),
        getConfig: () => ({ ...toastConfig }), // Return a copy of current config
        updateConfig: (newConfig) => {
            toastConfig = {
                ...toastConfig,
                ...newConfig
            };
            toastManager.updateConfig(toastConfig);
        }
    };

    // Make initToaster available globally
    window.initToaster = initToaster;

    return toastManager;
}

/**
 * Custom element for toast container - allows using <inf-toast> tag like in Angular
 */
class InfToast extends HTMLElement {
    connectedCallback () {
        // Initialize toast manager when element is connected to DOM
        if (!window.toastManager && window.initToaster) {
            window.initToaster();
        }
    }
}

// Define the custom element if not already defined
if (typeof customElements !== 'undefined' && !customElements.get('inf-toast')) {
    customElements.define('inf-toast', InfToast);
}

/**
 * Toast Manager Class
 * Handles creation and management of toast notifications
 */
class ToastManager {
    constructor(container, config) {
        this.container = container;
        this.toasts = new Map();
        this.isToastPaused = false;
        this.touchInfo = { x: 0, y: 0, time: 0 };
        this.touchedToast = null;
        this.updateIntervalId = null;
        this.elapsedTimesByMessage = new Map();

        // Initialize with config
        this.updateConfig(config);

        // Generate methods for each severity type
        this._initializeSeverityMethods();
    }

    /**
     * Update the configuration
     */
    updateConfig (config) {
        this.config = config;
        this.messageLife = config.messageLife;
        this.updateInterval = config.updateInterval;
        this.progressCircleRadius = config.progressCircleRadius;
        this.progressCircleCircumference = Math.PI * 2 * this.progressCircleRadius;
        this.pauseOnHover = config.pauseOnHover;

        // Update container position class if needed
        if (this.container) {
            const positionClasses = [
                'p-toast-top-right',
                'p-toast-top-left',
                'p-toast-bottom-right',
                'p-toast-bottom-left',
                'p-toast-top-center',
                'p-toast-bottom-center'
            ];

            // Remove all position classes
            positionClasses.forEach(cls => {
                this.container.classList.remove(cls);
            });

            // Add new position class
            let positionClass = 'p-toast-top-right';
            switch (config.position) {
                case 'top-left':
                    positionClass = 'p-toast-top-left';
                    break;
                case 'bottom-right':
                    positionClass = 'p-toast-bottom-right';
                    break;
                case 'bottom-left':
                    positionClass = 'p-toast-bottom-left';
                    break;
                case 'top-center':
                    positionClass = 'p-toast-top-center';
                    break;
                case 'bottom-center':
                    positionClass = 'p-toast-bottom-center';
                    break;
            }

            this.container.classList.add(positionClass);
        }
    }

    /**
     * Render a template with data
     * @param {string} template - Template string with {{placeholders}}
     * @param {Object} data - Data to inject into template
     */
    renderTemplate (template, data) {
        return template.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
            // Handle conditional sections
            if (key.startsWith('#if ')) {
                const condition = key.substring(4);
                return data[condition] ? '' : false;
            }
            if (key.startsWith('/if')) {
                return '';
            }

            // Regular variable replacement
            return data[key.trim()] !== undefined ? data[key.trim()] : '';
        }).replace(/false.*?{{\/if}}/gs, ''); // Remove conditional blocks that evaluated to false
    }

    /**
     * Add a toast with the specified parameters
     */
    add (severity, summary, detail, options = {}) {
        // Extract options with defaults as before
        const {
            icon = null,
            link = null,
            linkLabel = null,
            action = null,
            sticky = false,
            life = this.messageLife,
            showIcon = true,
            showProgress = this.config.showProgressCircle
        } = options;

        const id = Math.random().toString(36).substring(2);

        // Determine icon class
        let iconClass = icon;
        if (showIcon && !icon) {
            switch (severity) {
                case ToastSeverity.SUCCESS: iconClass = 'fa fa-check-circle'; break;
                case ToastSeverity.INFO: iconClass = 'fa fa-info-circle'; break;
                case ToastSeverity.WARNING: iconClass = 'fa fa-exclamation-triangle'; break;
                case ToastSeverity.ERROR: iconClass = 'fa fa-exclamation-circle'; break;
            }
        }

        // Render progress circle template
        const progressCircle = this.renderTemplate(
            this.config.templates.progressCircle,
            {
                showProgress: showProgress && !sticky,
                radius: this.progressCircleRadius
            }
        );

        // Render toast template
        const toastHtml = this.renderTemplate(
            this.config.templates.toast,
            {
                id,
                severity,
                summary,
                detail,
                showIcon: showIcon && iconClass,
                iconClass,
                progressCircle,
                hasAction: !!action,
                actionLabel: linkLabel || 'Action',
                hasLink: !!link,
                link,
                linkLabel: linkLabel || link
            }
        );

        // Create element from HTML string
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = toastHtml.trim(); // Trim whitespace

        // Make sure we get an actual Element, not a text node
        let toastEl = null;
        for (let i = 0; i < tempContainer.childNodes.length; i++) {
            if (tempContainer.childNodes[i].nodeType === Node.ELEMENT_NODE) {
                toastEl = tempContainer.childNodes[i];
                break;
            }
        }

        // Safety check
        if (!toastEl) {
            console.error('Failed to create toast element');
            return null;
        }

        // The rest of the code would remain similar,
        // attaching event listeners and adding to container

        // Store toast data
        this.toasts.set(id, {
            element: toastEl,
            createdAt: Date.now(),
            sticky: sticky,
            life: life
        });

        // Initialize elapsed time
        this.elapsedTimesByMessage.set(id, 0);

        // Add event listeners for close button (add this code)
        const closeIcon = toastEl.querySelector('.p-toastmessage-close');
        if (closeIcon) {
            closeIcon.addEventListener('click', () => {
                this.delete(toastEl);
            });
        }

        // Add event listener for closing on toast click if enabled
        if (this.config.closeOnClick) {
            toastEl.addEventListener('click', (e) => {
                // Don't close if clicking on action buttons or links
                if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
                    return;
                }
                this.delete(toastEl);
            });
        }

        // Existing hover event listeners
        if (this.pauseOnHover) {
            toastEl.addEventListener('mouseenter', () => this.delay(id));
            toastEl.addEventListener('mouseleave', () => this.resume(id));
        }

        // Add other event listeners as in the original code

        // Add toast to container
        this.container.appendChild(toastEl);

        // Start update interval if needed
        if (this.toasts.size === 1 && !this.updateIntervalId) {
            this.startUpdateInterval();
        }

        return id;
    }

    /**
     * Create a toast with any severity
     * @param {string} severity - Severity value from ToastSeverity
     * @param {string} summary - Toast heading
     * @param {string} detail - Toast message
     * @param {Object} options - Configuration options
     * @returns {string} Toast ID
     */
    showToast (severity, summary, detail, options = {}) {
        return this.add(
            severity,
            summary,
            detail,
            options
        );
    }

    /**
     * Dynamically create methods for each severity type
     * @private
     */
    _initializeSeverityMethods () {
        // Create methods for all severity types
        Object.entries(ToastSeverity).forEach(([key, value]) => {
            // Skip if method already exists (to avoid overriding custom methods)
            if (typeof this[key.toLowerCase()] === 'function') return;

            // Create method (e.g., success(), info(), warning(), error())
            this[key.toLowerCase()] = (summary, detail, options = {}) => {
                return this.showToast(value, summary, detail, options);
            };
        });
    }

    /**
     * Update the toast progress indicators
     */
    updateToasts () {
        if (this.isToastPaused) return;

        let hasActiveToasts = false;

        this.toasts.forEach((toast, id) => {
            if (toast.sticky) {
                hasActiveToasts = true;
                return;
            }

            try {
                // Check if toast element is valid DOM element
                if (!toast.element || !(toast.element instanceof Element)) {
                    console.warn('Invalid toast element found for ID:', id);
                    this.toasts.delete(id);
                    this.elapsedTimesByMessage.delete(id);
                    return;
                }

                // Update elapsed time
                const elapsed = this.elapsedTimesByMessage.get(id) || 0;
                const newElapsed = elapsed + this.updateInterval;
                this.elapsedTimesByMessage.set(id, newElapsed);

                // Use toast-specific life or default
                const lifeToUse = toast.life || this.messageLife;

                // Update progress indicators
                const remainingRatio = 1 - (newElapsed / lifeToUse);

                if (remainingRatio <= 0) {
                    // Remove toast when time expires
                    this.delete(toast.element);
                } else {
                    // Update progress circle if it exists
                    const circle = toast.element.querySelector('.progress-ring circle.circle');
                    if (circle) {
                        // Calculate stroke-dashoffset based on remaining time
                        const offset = this.progressCircleCircumference * remainingRatio;
                        circle.style.strokeDashoffset = offset;

                        // Make sure the circle is properly initialized with the correct circumference
                        if (!circle.style.strokeDasharray) {
                            circle.style.strokeDasharray = this.progressCircleCircumference;
                        }
                    }

                    hasActiveToasts = true;
                }
            } catch (error) {
                console.error('Error updating toast:', error);
                // Clean up problematic toast
                this.toasts.delete(id);
                this.elapsedTimesByMessage.delete(id);
            }
        });

        // Stop interval if no active toasts
        if (!hasActiveToasts) {
            this.stopUpdateInterval();
        }
    }

    /**
     * Start the update interval
     */
    startUpdateInterval () {
        if (!this.updateIntervalId) {
            this.updateIntervalId = setInterval(() => this.updateToasts(), this.updateInterval);
        }
    }

    /**
     * Stop the update interval
     */
    stopUpdateInterval () {
        if (this.updateIntervalId) {
            clearInterval(this.updateIntervalId);
            this.updateIntervalId = null;
        }
    }

    /**
     * Remove a toast
     */
    delete (toastEl) {
        // Get toast ID
        const id = toastEl.id;

        // Add exit animation
        toastEl.classList.add('p-toast-message-exit');

        // Remove after animation
        setTimeout(() => {
            try {
                if (toastEl.parentNode) {
                    toastEl.parentNode.removeChild(toastEl);
                }
                this.toasts.delete(id);
                this.elapsedTimesByMessage.delete(id);

                // Stop interval if no toasts left
                if (this.toasts.size === 0) {
                    this.stopUpdateInterval();
                }
            } catch (error) {
                console.error('Error removing toast:', error);
            }
        }, this.config.animationDuration); // Use configured animation duration
    }

    /**
     * Delete all toasts
     */
    deleteAll () {
        this.toasts.forEach((toast) => {
            this.delete(toast.element);
        });
    }

    /**
     * Pause toast timers (e.g., on hover)
     */
    delay (toastId) {
        if (this.pauseOnHover) {
            this.isToastPaused = true;
        }
    }

    /**
     * Resume toast timers
     */
    resume (toastId) {
        this.isToastPaused = false;
    }

    /**
     * Handle document-level touch events for swipe detection
     */
    handleTouch (event) {
        if (!this.touchedToast) return;

        if (event.type === 'touchend' || event.type === 'touchcancel') {
            const touch = event.changedTouches[0];
            const deltaX = touch.pageX - this.touchInfo.x;
            const deltaTime = Date.now() - this.touchInfo.time;

            // Detect swipe
            if (deltaTime < 500 && Math.abs(deltaX) > 60) {
                if (deltaX > 0) { // Right swipe
                    this.delete(this.touchedToast);
                }
            }

            this.touchedToast = null;
        }
    }
}

// Auto-initialize toaster system when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if not already initialized
    if (!window.toast) {
        console.log('Auto-initializing toast system');
        initToaster();
    }
});

// Create a global safeguard function for HTML onclick handlers
window.showToast = function (severity, summary, detail, options = {}) {
    // Initialize if not already initialized
    if (!window.toast) {
        console.warn('Toast was not initialized, initializing now...');
        initToaster();
    }

    // Now call the toast function safely
    return window.toast[severity.toLowerCase()](summary, detail, options);
};