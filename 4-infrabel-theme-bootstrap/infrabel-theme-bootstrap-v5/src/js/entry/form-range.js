/**
 * RangeSlider class to enhance native input range element (1 or 2) with custom styling and functionality.
 */
class RangeSlider {
    /**
     * Constructor for the RangeSlider class.
     * @param {HTMLDivElement} container - The div container element containing the range input(s).
     */
    constructor(container) {
        if (!(container instanceof Element)) {
            console.error('Invalid container: Not a DOM element.');
            return;
        }

        this.container = container;
        this.minRange = container.querySelector('.form-range-min');
        if (!this.minRange || this.minRange.type !== 'range') {
            console.error('No element with class "form-range-min" of type "range" found in the container.');
            return;
        }
        this.initializeProperties();
        this.createElements();
        this.setupEventListeners();
        this.updateValues();
    }
    
    /**
     * Initializes the properties of the RangeSlider object from the attributes of the container element and the range inputs.
     */
    initializeProperties() {
        this.minRule = Number(this.minRange.getAttribute('min'));
        this.maxRule = Number(this.minRange.getAttribute('max'));

        const stepAttr = this.minRange.getAttribute('step');
        const parsedStep = Number(stepAttr);
        this.stepRule = !isNaN(parsedStep) && parsedStep > 0 ? parsedStep : 1;
        
        if (isNaN(this.minRule) || isNaN(this.maxRule) || isNaN(this.stepRule)) {
            console.error('Invalid "min", "max" or "step" attribute value for the range input.');
            return;
        }
        
        if (this.minRule >= this.maxRule) {
            console.error(`Invalid range: min (${this.minRule}) should be less than max (${this.maxRule}).`);
            return;
        }

        if (this.stepRule <= 0) {
            console.error(`Invalid step value: step (${this.stepRule}) should be a positive number.`);
            return;
        }

        this.customSteps = this.container.getAttribute('data-steps')?.split(',').map(num => parseInt(num.trim(), 10)) ?? false;
        this.linkedInput = this.container.hasAttribute('data-linked-input') ? 
            document.getElementById(this.container.dataset.linkedInput) : false;
        if (this.linkedInput && this.linkedInput.type !== 'text') {
            console.error('Linked input element is not of type "text".');
            return;
        }

        this.maxRange = this.container.querySelector('.form-range-max');
        if (this.maxRange && this.maxRange.type !== 'range') {
            console.error(' "form-range-max" must be input of type "range"');
            return;
        }
        
        this.isDualRange = this.maxRange !== null;
        
        this.valuePrefix = this.container.dataset.valuePrefix?.trim() ?? false;
        this.valueSuffix = this.container.dataset.valueSuffix?.trim() ?? false;
        this.showSteps = this.container.hasAttribute('data-show-steps');
        this.showStepValues = this.container.hasAttribute('data-show-step-values');
    }
    
    /**
     * Creates the custom slider DOM elements and appends them to the container element.
     */
  createElements() {
    try {
        // Create and append all required elements in a structured way
        const elements = [
            {
                name: 'sliderTrack',
                creator: () => this.createSliderTrack(),
                append: (el) => this.container.prepend(el),
                required: true
            },
            {
                name: 'sliderSteps',
                creator: () => this.createSliderSteps(),
                append: (el) => this.container.appendChild(el),
                required: true
            },
            {
                name: 'minThumb',
                creator: () => this.createThumb(this.minRange.value, '-min'),
                append: (el) => this.container.appendChild(el),
                required: true
            },
            {
                name: 'maxThumb',
                creator: () => this.createThumb(this.maxRange.value, '-max'),
                append: (el) => this.container.appendChild(el),
                required: this.isDualRange,
                condition: this.isDualRange
            }
        ];

        // Process each element definition
        elements.forEach(({ name, creator, append, required, condition = true }) => {
            if (!condition) return;
            
            try {
                const element = creator();
                if (element) {
                    append(element);
                    this[name] = element;
                } else if (required) {
                    console.warn(`Required element ${name} could not be created`);
                }
            } catch (elementError) {
                console.error(`Error creating ${name}:`, elementError);
                // Only rethrow if this is a required element that would break functionality
                if (required) {
                    throw new Error(`Failed to create required element: ${name}`);
                }
            }
        });
    } catch (error) {
        console.error('Critical error in slider creation:', error);
        // Add a visual indicator that the slider failed to initialize properly
        this.container.classList.add('slider-init-failed');
    }
}
    
    /**
     * Sets up event listeners for the range inputs to detect when the user is currently interacting with the input (dragging or typing).
     */
    setupEventListeners() {
        this.minRange.addEventListener("mousedown", () => this.minThumb.classList.add('--dragging'));
        this.minRange.addEventListener("touchstart", () => this.minThumb.classList.add('--dragging'));
        this.minRange.addEventListener("input", () => {
            this.minThumb.classList.add('--dragging');
            this.requestUpdate();
        });
        
        this.minRange.addEventListener("mouseup", () => this.minThumb.classList.remove('--dragging'));
        this.minRange.addEventListener("touchend", () => this.minThumb.classList.remove('--dragging'));
        
        if (this.isDualRange) {
            this.maxRange.addEventListener("mousedown", () => this.maxThumb.classList.add('--dragging'));
            this.maxRange.addEventListener("touchstart", () => this.maxThumb.classList.add('--dragging'));
            this.maxRange.addEventListener("input", () => {
                this.maxThumb.classList.add('--dragging');
                this.requestUpdate();
            });
            
            this.maxRange.addEventListener("mouseup", () => this.maxThumb.classList.remove('--dragging'));
            this.maxRange.addEventListener("touchend", () => this.maxThumb.classList.remove('--dragging'));
        }
        
        if (this.linkedInput) {
            this.linkedInputEventListeners();
        }
    }

    /**
     * Creates and returns a div element representing the slider track.
     * @returns {HTMLDivElement} The slider track element.
     */
    createSliderTrack() {
        const track = document.createElement('div');
        track.classList.add('form-range-track');
        return track;
    }

    /**
     * Creates a thumb element for the range slider with optional tooltip.
     *
     * @param {number|string} value - The initial value to be displayed in the tooltip.
     * @param {string} [classnameModifier=''] - A modifier to differentiate the thumb's CSS class.
     * @returns {HTMLElement} The created thumb element.
     */
    createThumb(value, classnameModifier = '') {
        const thumbTemplate = `
            <div class="form-range-thumb form-range-thumb${classnameModifier}">
                ${!this.linkedInput ? `
                    <div class="tooltip bs-tooltip-top form-range-tooltip form-range-tooltip${classnameModifier}">
                        <div class="tooltip-inner">
                            ${this.valuePrefix ? `<span class="tooltip-prefix">${this.valuePrefix} </span>` : ''}
                            <span class="tooltip-value">${value}</span>
                            ${this.valueSuffix ? `<span class="tooltip-suffix"> ${this.valueSuffix}</span>` : ''}
                        </div>
                        <span class="tooltip-arrow"></span>
                    </div>
                ` : ''}
            </div>
        `;
        
        const template = document.createElement('template');
        template.innerHTML = thumbTemplate.trim();
        
        return template.content.firstChild;
    }

    /**
     * Creates the slider steps based on the stepRule or customSteps parameters.
     * If showSteps is false, it will only display the start and end steps (min & max values).
     * @returns {HTMLDivElement} The created steps element.
     */
    createSliderSteps() {
        const stepsline = document.createElement('div');
        stepsline.classList.add('form-range-steps');
        
        let stepMin, stepMax;
        try {
            stepMin = this.createStepForSlider(this.minRule);
        } catch (error) {
            console.error('Error creating min step:', error);
        }
        
        try {
            stepMax = this.createStepForSlider(this.maxRule);
        } catch (error) {
            console.error('Error creating max step:', error);
        }

        if (stepMin) stepsline.appendChild(stepMin);
        else console.warn('Warning: Failed to create min step');

        if(this.showSteps) {
            let stepValues = [];
            
            if(this.customSteps) {
                stepValues = this.customSteps;
            }
            else if (this.stepRule) {
                const valuesRange = this.maxRule - this.minRule;
                stepValues = Array.from({length: Math.ceil(valuesRange / this.stepRule) + 0}, (v, k) => k * this.stepRule + this.minRule);
            }
            
            stepValues.forEach((stepValue, index) => {
                if(stepValue > this.minRule && stepValue < this.maxRule) {
                    const step = this.createStepForSlider(stepValue, this.showStepValues);
                    if (step) stepsline.appendChild(step);
                    else console.warn(`Warning: Failed to create step for value ${stepValue}`);
                }
            });
        }

        if (stepMax) stepsline.appendChild(stepMax);
        else console.warn('Warning: Failed to create max step');
        
        return stepsline;
    }
    
    /**
     * Creates a single step element for the sliderSteps element based on the given step value.
     * @param {number} stepValue - The value of the step to be created.
     * @param {boolean} [showValues=true] - Whether to display the step value as content of the step element.
     * @returns {HTMLSpanElement} The created step element.
     */
    createStepForSlider(stepValue, showValues = true) {
        if (typeof stepValue !== 'number' || isNaN(stepValue)) {
            console.warn(`[createStepForSlider] Invalid stepValue:`, stepValue);
            return null;
        }

        const range = this.maxRule - this.minRule;
        if (range === 0) {
            console.warn('[minRule and maxRule are equal, cannot compute step position.');
            return null;
        }

        const stepPercent = ((stepValue - this.minRule) / range) * 100;
        if (isNaN(stepPercent) || stepPercent < 0 || stepPercent > 100) {
            console.warn(`Computed stepPercent is invalid:`, stepPercent);
            return null;
        }

        const step = document.createElement('span');
        step.classList.add('step');
        step.style.left = `${stepPercent}%`;

        if(showValues) {
            const stepContent = document.createElement('span');
            stepContent.textContent = stepValue;
            step.appendChild(stepContent);
        }

        return step;
    }

    /**
     * Requests an update of the slider's state by scheduling a requestAnimationFrame call.
     */
    requestUpdate() {
        if (!this.animationFrameRequested) {
            this.animationFrameRequested = true;
            requestAnimationFrame(() => {
                this.updateValues();
                this.animationFrameRequested = false;
            });
        }
    }

    /**
     * Updates the slider's state by validating the values, calculating the thumb positions, updating the displayed values, thumb positions and track position.
     */
    updateValues() {
        const [min, max] = this.validateRangeValues();
        const [minPercent, maxPercent] = this.calculateThumbsPositions(min, max);
        
        this.updateValueDisplay(min, max);
        this.updateThumbPositions(minPercent, maxPercent);
        this.updateTrackPosition(minPercent, maxPercent);
    }
    
    /**
     * Validates the range values of the slider to ensure they are within the specified range and step
     * and to avoid thumb overlap in dual range mode.
     * @returns {Array<number>} An array containing the validated min and max values as integers.
     */
    validateRangeValues() {
        let min = parseInt(this.minRange.value);
        let max = this.isDualRange ? parseInt(this.maxRange.value) : min;
    
        // Check if the values are valid integers
        if (isNaN(min) || isNaN(max)) {
            console.error('Invalid value for the range slider:', {
                minRange: this.minRange,
                maxRange: this.maxRange,
            });
            return false;
        }

        // Check if min and max follow the rules
        if(min < this.minRule || max > this.maxRule) {
            console.error('Min or Max value exceed the minRule or maxRule limit.')
            return false;
        }
        
        // Avoid thumb overlap
        if (this.isDualRange && min >= max - this.stepRule) {
            if (document.activeElement === this.minRange) {
                this.minRange.value = max - this.stepRule;
                min = parseInt(this.minRange.value);
            } else if (document.activeElement === this.maxRange) {
                this.maxRange.value = min + this.stepRule;
                max = parseInt(this.maxRange.value);
            }
        }
        
        return [min, max];
    }
    
    /**
     * Calculates the positions of the range slider thumbs as percentages values
     * @param {number} min - The minimum value of the range slider.
     * @param {number} max - The maximum value of the range slider.
     * @returns {Array<number>} An array containing the calculated positions
     * of the minimum and maximum thumbs as percentages.
     */
    calculateThumbsPositions(min, max) {
        if (min < this.minRule || max > this.maxRule) {
            console.error('Min or Max value does not follow the minRule or maxRule limit.')
            return false;
        }
        const minPercent = ((min - this.minRange.min) / (this.minRange.max - this.minRange.min)) * 100;
        const maxPercent = this.isDualRange ? 
            ((max - this.maxRange.min) / (this.maxRange.max - this.maxRange.min)) * 100 : 
            minPercent;
        
        return [minPercent, maxPercent];
    }
    
    /**
     * Updates the displayed values of the slider if an input element is linked to the slider.
     * @param {number} min - The minimum value of the range slider.
     * @param {number} max - The maximum value of the range slider.
     */
    updateValueDisplay(min, max) {
        if (this.linkedInput) {
            let inputVal = (this.valuePrefix) ? this.valuePrefix + ' ' : '';
            inputVal += min;
            
            if (this.isDualRange) {
                inputVal += " - " + max;
            }
    
            inputVal += (this.valueSuffix) ? ' ' + this.valueSuffix : '';
            this.linkedInput.value = inputVal;
        } else {
            this.minThumb.querySelector('.tooltip-inner .tooltip-value').textContent = min;
            if (this.isDualRange) {
                this.maxThumb.querySelector('.tooltip-inner .tooltip-value').textContent = max;
            }
        }
    }
    
    /**
     * Updates the positions of the range slider thumbs
     * @param {number} minPercent - The calculated position of the minimum thumb as a percentage
     * @param {number} maxPercent - The calculated position of the maximum thumb as a percentage
     */
    updateThumbPositions(minPercent, maxPercent) {
        this.minThumb.style.left = `${minPercent}%`;
        this.minThumb.style.transform = `translateX(${minPercent * -0.16}px)`;
        
        if (this.isDualRange) {
            this.maxThumb.style.left = `${maxPercent}%`;
            this.maxThumb.style.transform = `translateX(${maxPercent * -0.16}px)`;
        }
    }
    
    /**
     * Updates the position and width of the range slider track based on the thumb positions.
     * @param {number} minPercent - The calculated position of the minimum thumb as a percentage
     * @param {number} maxPercent - The calculated position of the maximum thumb as a percentage
     */
    updateTrackPosition(minPercent, maxPercent) {
        this.sliderTrack.style.left = this.isDualRange ? `${minPercent}%` : '0%';
        this.sliderTrack.style.width = this.isDualRange ? `${maxPercent - minPercent}%` : `${minPercent}%`;
    }

    /**
     * Attaches an event listener to the linked input element to handle changes.
     * When the input value changes, it updates the minRange and maxRange values accordingly. 
     */
    linkedInputEventListeners() {
        this.linkedInput.addEventListener("change", () => {
            try {
                // Get the input value and sanitize it
                let val = this.linkedInput.value;
                
                // Strip any non-numeric, non-dash, non-whitespace characters
                val = val.replace(/[^\d\s\-]/g, '');
                
                // Extract numeric values using a strict pattern
                const numbers = [];
                const matches = val.match(/\d+/g);
                
                // If no valid numbers found, exit early
                if (!matches || matches.length === 0) {
                    console.warn('No valid numeric values found in input');
                    return;
                }
                
                // Parse matches as numbers and validate range
                matches.forEach(match => {
                    const num = parseInt(match, 10);
                    
                    // Validate the number is within allowed range
                    if (!isNaN(num) && num >= this.minRule && num <= this.maxRule) {
                        numbers.push(num);
                    }
                });
                
                // If no valid numbers within range, exit early
                if (numbers.length === 0) {
                    console.warn('No valid numbers within allowed range found in input');
                    return;
                }
                
                // Update min range with first valid number
                this.minRange.value = numbers[0];
                this.minRange.dispatchEvent(new Event("input", { bubbles: true }));
                
                // Update max range if in dual mode and we have a second value
                if (this.isDualRange) {
                    const maxValue = numbers.length > 1 ? numbers[1] : numbers[0];
                    
                    // Ensure max is greater than or equal to min
                    if (maxValue >= numbers[0]) {
                        this.maxRange.value = maxValue;
                        this.maxRange.dispatchEvent(new Event("input", { bubbles: true }));
                    } else if (numbers.length > 1) {
                        // If second number is smaller than first, swap them
                        this.minRange.value = maxValue;
                        this.maxRange.value = numbers[0];
                        
                        // Dispatch events after updating both values
                        this.minRange.dispatchEvent(new Event("input", { bubbles: true }));
                        this.maxRange.dispatchEvent(new Event("input", { bubbles: true }));
                    }
                }
            } catch (error) {
                console.error('Error processing input value:', error);
            }
        });
        this.linkedInput.addEventListener("change", () => {
            let val = this.linkedInput.value;
            let valArray = val.split('-')
                .map(num => num.match(/\d+/)) 
                .filter(Boolean)
                .map(num => parseInt(num[0], 10));

            if(!valArray) return;

            this.minRange.value = valArray[0];
            this.minRange.dispatchEvent(new Event("input", { bubbles: true }));
            
            if(this.isDualRange) {
                this.maxRange.value = valArray[1] ?? valArray[0];
                this.maxRange.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }
}

/**
 * Initializes all input range containers on the page.
 */
export function InitRangeSliders() {
    document.querySelectorAll('.form-range-container').forEach(container => {
        new RangeSlider(container);
    });
}
