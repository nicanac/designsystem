class RangeSlider {
    constructor(container) {
        this.container = container;
        this.minRange = container.querySelector('.form-range-min');
        if(!this.minRange) return;

        this.minRule = Number(this.minRange.getAttribute('min'));
        this.maxRule = Number(this.minRange.getAttribute('max'));
        this.stepRule = Number(this.minRange.getAttribute('step'));
        this.customSteps = container.getAttribute('data-steps')?.split(',').map(num => parseInt(num.trim(), 10)) || false;
        this.linkedInput = (container.hasAttribute('data-linked-input'))? document.getElementById(container.dataset.linkedInput): false;
        this.maxRange = container.querySelector('.form-range-max');
        this.isDualRange = this.maxRange !== null;
        
        this.valuePrefix = container.dataset.valuePrefix || false;
        this.valueSuffix = container.dataset.valueSuffix || false;
        this.showSteps = container.hasAttribute('data-show-steps');
        this.showStepValues = container.hasAttribute('data-show-step-values');

        this.sliderTrack = this.createSliderTrack();
        container.prepend(this.sliderTrack);

        this.sliderSteps = this.createSliderSteps();
        container.appendChild(this.sliderSteps);


        this.minThumb = this.createThumb(this.minRange.value, '-min');
        container.appendChild(this.minThumb);

        if (this.isDualRange) {
            this.maxThumb = this.createThumb(this.maxRange.value, '-max');
            container.appendChild(this.maxThumb);

            this.maxRange.addEventListener("input", () => {
                this.maxThumb.classList.add('--dragging');
                this.requestUpdate();
            });

            this.maxRange.addEventListener("mouseup", () => this.maxThumb.classList.remove('--dragging'));
            this.maxRange.addEventListener("touchend", () => this.maxThumb.classList.remove('--dragging'));
        }

        this.minRange.addEventListener("input", () => {
            this.minThumb.classList.add('--dragging');
            this.requestUpdate();
        });

        this.minRange.addEventListener("mouseup", () => this.minThumb.classList.remove('--dragging'));
        this.minRange.addEventListener("touchend", () => this.minThumb.classList.remove('--dragging'));

        if(this.linkedInput) {
            this.linkedInputEvents();
        }

        this.updateValues();
    }

    createSliderTrack() {
        const track = document.createElement('div');
        track.classList.add('form-range-track');
        return track;
    }

    createThumb(value, classnameModifyer = '') {
        const thumb = document.createElement('div');
        thumb.classList.add('form-range-thumb', 'form-range-thumb' + classnameModifyer);

        if(!this.linkedInput) {
            const tooltip = document.createElement('div');
            tooltip.classList.add('tooltip', 'bs-tooltip-top', 'form-range-tooltip', 'form-range-tooltip' + classnameModifyer);
    
            const tooltipArrow = document.createElement('span');
            tooltipArrow.classList.add('tooltip-arrow');
    
            const tooltipInner = document.createElement('div');
            tooltipInner.classList.add('tooltip-inner');
    
            const tooltipValue = document.createElement('span');
            tooltipValue.classList.add('tooltip-value');
            tooltipValue.textContent = value;
            
            if (this.valuePrefix) {
                const prefix = document.createElement('span');
                prefix.classList.add('tooltip-prefix');
                prefix.textContent = this.valuePrefix + ' ';
                tooltipInner.appendChild(prefix);
            }
            
            tooltipInner.appendChild(tooltipValue);
            
            if (this.valueSuffix) {
                const suffix = document.createElement('span');
                suffix.classList.add('tooltip-suffix');
                suffix.textContent = ' ' + this.valueSuffix;
                tooltipInner.appendChild(suffix);
            }
            
            tooltip.appendChild(tooltipInner);
            tooltip.appendChild(tooltipArrow);
            thumb.appendChild(tooltip);
        }
        
        return thumb;
    }

    createSliderSteps() {
        const stepsline = document.createElement('div');
        stepsline.classList.add('form-range-steps');

        const stepMin = this.createStepForSlider(this.minRule);
        const stepMax = this.createStepForSlider(this.maxRule);
        stepsline.appendChild(stepMin);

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
                    stepsline.appendChild(step);
                }
            });
        }

        stepsline.appendChild(stepMax);
        
        return stepsline;
    }
    
    createStepForSlider(stepValue, showValues = true) {
        const stepPercent = (stepValue - this.minRule) / (this.maxRule - this.minRule) * 100;
        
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

    requestUpdate() {
        if (!this.animationFrameRequested) {
            this.animationFrameRequested = true;
            requestAnimationFrame(() => {
                this.updateValues();
                this.animationFrameRequested = false;
            });
        }
    }

    updateValues() {
        let min = parseInt(this.minRange.value);
        let max = this.isDualRange ? parseInt(this.maxRange.value) : min;

        if (this.isDualRange && min >= max - this.stepRule) {
            if (document.activeElement === this.minRange) {
                this.minRange.value = max - this.stepRule;
                min = this.minRange.value
                
            } else if (document.activeElement === this.maxRange) {
                this.maxRange.value = min + this.stepRule;
                max = this.maxRange.value
            }
        }

        let minPercent = ((min - this.minRange.min) / (this.minRange.max - this.minRange.min)) * 100;
        let maxPercent = this.isDualRange ? ((max - this.maxRange.min) / (this.maxRange.max - this.maxRange.min)) * 100 : minPercent;

        if(this.linkedInput) {
            let inputVal = (this.valuePrefix) ?  this.valuePrefix + ' ' : '';
            inputVal += min;
            
            if(this.isDualRange) {
                inputVal += " - " + max;
            }

            inputVal += (this.valueSuffix) ?  ' ' + this.valueSuffix: '';

            this.linkedInput.value = inputVal;
        }
        else {
            this.minThumb.querySelector('.tooltip-inner .tooltip-value').textContent = min;
            if (this.isDualRange) this.maxThumb.querySelector('.tooltip-inner .tooltip-value').textContent = max;
        }

        this.minThumb.style.left = `${minPercent}%`;
        this.minThumb.style.transform = `translateX(${minPercent * -0.16}px)`;
        
        if (this.isDualRange) {
            this.maxThumb.style.left = `${maxPercent}%`;
            this.maxThumb.style.transform = `translateX(${maxPercent * -0.16}px)`;
        }

        this.sliderTrack.style.left = this.isDualRange ? `${minPercent}%` : `0%`;
        this.sliderTrack.style.width = this.isDualRange ? `${maxPercent - minPercent}%` : `${minPercent}%`;

    }

    linkedInputEvents() {
        this.linkedInput.addEventListener("change", () => {
            let val = this.linkedInput.value;
            let valArray = val.split('-') // Sépare par "-"
                .map(num => num.match(/\d+/)) 
                .filter(Boolean)
                .map(num => parseInt(num[0], 10));

            if(!valArray) return;

            this.minRange.value = valArray[0];
            this.minRange.dispatchEvent(new Event("input", { bubbles: true }));
            
            if(this.isDualRange) {
                this.maxRange.value = valArray[1] || valArray[0];
                this.maxRange.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }
}

export function InitRangeSliders() {
    document.querySelectorAll('.form-range-container').forEach(container => {
        new RangeSlider(container);
    });
}
