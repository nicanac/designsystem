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
    // Add new severity types here as needed
    // CRITICAL: 'critical',
    // CUSTOM: 'custom'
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
    animationDuration: 300           // Duration of animations in ms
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
     * Add a toast with the specified parameters
     */
    add (severity, summary, detail, options = {}) {
        // Extract options with defaults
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

        // Create toast element with class structure matching Angular component
        const toastEl = document.createElement('div');
        toastEl.id = id;
        toastEl.className = `p-toast-item p-toast-${severity}`;

        // Create message container - matches Angular structure
        const messageContainer = document.createElement('div');
        messageContainer.className = 'p-toast-message';

        // Create the top part of the toast (header + close button)
        const topRow = document.createElement('div');
        topRow.className = 'p-toast-message-content';

        // Create header with icon and summary
        const header = document.createElement('div');
        header.className = 'p-toastmessage-header';

        // Default icons by severity if not specified and icon is enabled
        let iconClass = icon;
        if (showIcon && !icon) {
            switch (severity) {
                case ToastSeverity.SUCCESS:
                    iconClass = 'fa fa-check-circle';
                    break;
                case ToastSeverity.INFO:
                    iconClass = 'fa fa-info-circle';
                    break;
                case ToastSeverity.WARNING:
                    iconClass = 'fa fa-exclamation-triangle';
                    break;
                case ToastSeverity.ERROR:
                    iconClass = 'fa fa-exclamation-circle';
                    break;
            }
        }

        // Icon
        if (showIcon && iconClass) {
            const iconEl = document.createElement('span');
            iconEl.className = iconClass;
            header.appendChild(iconEl);
        }

        // Summary text
        const summaryEl = document.createElement('span');
        summaryEl.textContent = summary;
        header.appendChild(summaryEl);

        // Close button area with progress circle
        const closeArea = document.createElement('div');
        closeArea.className = 'p-toastmessage-close';

        // Create SVG container for progress circle with X icon
        const progressCircle = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        progressCircle.setAttribute('class', 'progress-ring');
        progressCircle.setAttribute('width', '34');
        progressCircle.setAttribute('height', '34');

        // Make SVG clickable to close toast
        progressCircle.style.cursor = 'pointer';
        progressCircle.addEventListener('click', () => this.delete(toastEl));

        if (showProgress && !sticky) {
            // Set circumference for progress animation
            progressCircle.style.setProperty('--circumference', this.progressCircleCircumference);

            // Background circle
            const circleBase = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circleBase.setAttribute('class', 'circle-bkg');
            circleBase.setAttribute('stroke-width', '2');
            circleBase.setAttribute('r', this.progressCircleRadius);
            circleBase.setAttribute('cx', '50%');
            circleBase.setAttribute('cy', '50%');

            // Progress circle
            const circlePath = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circlePath.setAttribute('class', 'circle');
            circlePath.setAttribute('stroke-width', '2');
            circlePath.setAttribute('r', this.progressCircleRadius);
            circlePath.setAttribute('cx', '50%');
            circlePath.setAttribute('cy', '50%');

            progressCircle.appendChild(circleBase);
            progressCircle.appendChild(circlePath);
        } else {
            // For sticky toasts, create a simple circle background
            const circleBase = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circleBase.setAttribute('class', 'circle-bkg-static');
            circleBase.setAttribute('fill', 'rgba(0, 0, 0, 0.1)');
            circleBase.setAttribute('r', '11');
            circleBase.setAttribute('cx', '50%');
            circleBase.setAttribute('cy', '50%');

            progressCircle.appendChild(circleBase);
        }

        // Add X icon inside the circle
        // Create X using lines for better control and consistency
        const closeIconGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        closeIconGroup.setAttribute('class', 'close-icon');
        closeIconGroup.setAttribute('stroke', 'currentColor');
        closeIconGroup.setAttribute('stroke-width', '2');
        closeIconGroup.setAttribute('stroke-linecap', 'round');

        // Create X with two lines
        const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line1.setAttribute('x1', '11');
        line1.setAttribute('y1', '11');
        line1.setAttribute('x2', '23');
        line1.setAttribute('y2', '23');

        const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line2.setAttribute('x1', '23');
        line2.setAttribute('y1', '11');
        line2.setAttribute('x2', '11');
        line2.setAttribute('y2', '23');

        closeIconGroup.appendChild(line1);
        closeIconGroup.appendChild(line2);
        progressCircle.appendChild(closeIconGroup);

        closeArea.appendChild(progressCircle);

        // Append header and close area to top row
        topRow.appendChild(header);
        topRow.appendChild(closeArea);

        // Create detail content section
        const contentSection = document.createElement('div');
        contentSection.className = 'p-toast-detail-section';

        // Detail message
        const detailEl = document.createElement('p');
        detailEl.className = 'p-toast-detail';
        detailEl.textContent = detail;
        contentSection.appendChild(detailEl);

        // Link or action button
        if (link || action) {
            if (link && !action) {
                // Create link similar to inf-link
                const linkEl = document.createElement('a');
                linkEl.className = 'p-button p-button-link';
                linkEl.href = link;
                linkEl.textContent = linkLabel || link;
                linkEl.target = '_blank';
                contentSection.appendChild(linkEl);
            } else if (action && typeof action === 'function') {
                // Create action button
                const actionBtn = document.createElement('button');
                actionBtn.className = 'p-button p-button-link';
                actionBtn.textContent = linkLabel || 'Action';
                actionBtn.addEventListener('click', action);
                contentSection.appendChild(actionBtn);
            }
        }

        // Append all elements to toast
        messageContainer.appendChild(topRow);
        messageContainer.appendChild(contentSection);
        toastEl.appendChild(messageContainer);

        // Store toast data with configured life
        this.toasts.set(id, {
            element: toastEl,
            createdAt: Date.now(),
            sticky: sticky,
            life: life
        });

        // Initialize elapsed time
        this.elapsedTimesByMessage.set(id, 0);

        // Add event listeners
        if (this.pauseOnHover) {
            toastEl.addEventListener('mouseenter', () => this.delay(id));
            toastEl.addEventListener('mouseleave', () => this.resume(id));
        }

        // If closeOnClick is enabled, allow clicking anywhere to dismiss
        if (this.config.closeOnClick) {
            toastEl.addEventListener('click', (e) => {
                // Only close if not clicking a button or link
                if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && !e.target.closest('button') && !e.target.closest('a')) {
                    this.delete(toastEl);
                }
            });
        }

        // Touch handling for swipe to dismiss
        toastEl.addEventListener('touchstart', (e) => {
            this.touchedToast = toastEl;
            const touch = e.touches[0];
            this.touchInfo = {
                x: touch.pageX,
                y: touch.pageY,
                time: Date.now()
            };
        }, { passive: true });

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
                    // Update progress circle
                    const progressCircle = toast.element.querySelector('.progress-ring');
                    if (progressCircle) {
                        const percentage = this.progressCircleCircumference * (1 - remainingRatio);
                        progressCircle.style.setProperty('--percentage', percentage);
                    }

                    hasActiveToasts = true;
                }
            } catch (error) {
                console.error('Error updating toast:', error);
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