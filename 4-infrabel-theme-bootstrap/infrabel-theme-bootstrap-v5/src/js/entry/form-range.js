class RangeSlider {
    constructor(container) {
        this.container = container;
        this.minRange = container.querySelector('.min-range');
        this.maxRange = container.querySelector('.max-range');
        this.isDualRange = this.maxRange !== null;
        this.valuePrefix = container.dataset.valuePrefix || false;
        this.valueSuffix = container.dataset.valueSuffix || false;

        console.log(this.valuePrefix, this.valueSuffix);
        
        this.sliderTrack = this.createSliderTrack();
        container.prepend(this.sliderTrack);

        this.minThumb = this.createThumb(this.minRange.value);
        container.appendChild(this.minThumb);

        if (this.isDualRange) {
            this.maxThumb = this.createThumb(this.maxRange.value);
            container.appendChild(this.maxThumb);
            this.maxRange.addEventListener("input", () => this.updateValues());
        }

        this.minRange.addEventListener("input", () => this.updateValues());
        this.updateValues();
    }

    createSliderTrack() {
        const track = document.createElement('div');
        track.classList.add('form-range-track');
        return track;
    }

    createThumb(value) {
        const thumb = document.createElement('div');
        thumb.classList.add('form-range-thumb');

        const tooltip = document.createElement('div');
        tooltip.classList.add('tooltip', 'bs-tooltip-top');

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
            console.log(this.valueSuffix);
            
            const suffix = document.createElement('span');  
            suffix.classList.add('tooltip-suffix');
            suffix.textContent = ' ' + this.valueSuffix;
            tooltipInner.appendChild(suffix);
        }

        tooltip.appendChild(tooltipInner);
        tooltip.appendChild(tooltipArrow);
        thumb.appendChild(tooltip);

        return thumb;
    }

    updateValues() {
        let min = parseInt(this.minRange.value);
        let max = this.isDualRange ? parseInt(this.maxRange.value) : min;

        if (this.isDualRange && min > max - 5) {
            this.minRange.value = max - 5;
            min = max - 5;
        }

        let minPercent = ((min - this.minRange.min) / (this.minRange.max - this.minRange.min)) * 100;
        let maxPercent = this.isDualRange ? ((max - this.maxRange.min) / (this.maxRange.max - this.maxRange.min)) * 100 : minPercent;

        this.minThumb.querySelector('.tooltip-inner .tooltip-value').textContent = min;
        if (this.isDualRange) this.maxThumb.querySelector('.tooltip-inner .tooltip-value').textContent = max;

        this.minThumb.style.left = `calc(${minPercent}% + (${8 - minPercent * 0.16}px))`;
        if (this.isDualRange) {
            this.maxThumb.style.left = `calc(${maxPercent}% + (${8 - maxPercent * 0.16}px))`;
        }

        this.sliderTrack.style.left = this.isDualRange ? `${minPercent}%` : `0%`;
        this.sliderTrack.style.width = this.isDualRange ? `${maxPercent - minPercent}%` : `${minPercent}%`;
    }
}

export function InitRangeSliders() {
    document.querySelectorAll('.form-range-container').forEach(container => {
        new RangeSlider(container);
    });
}
