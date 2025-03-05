class CarouselSlider {
    constructor(carouselContainer) {
        this.container = carouselContainer;
        this.carousel = this.container.querySelector('.slider');
        this.carouselInner = this.container.querySelector('.slider-inner');
        this.items = Array.from(this.container.querySelectorAll('.slider-item'));
        this.itemsCount = this.container.querySelectorAll('.slider-item').length;
        this.visibleItems = parseFloat(this.container.getAttribute('data-items-visible')) ?? 3;
        this.itemsToMove = parseFloat(this.container.getAttribute('data-items-move')) ?? 1;
        this.activeView = 0
        console.log(this.carouselInner.scrollWidth);
        
        this.slideNext = this.container.querySelector('.slider-control--next');
        this.slidePrev = this.container.querySelector('.slider-control--prev');

        this.initStyle();
        this.getSizes();
        this.createIndicators();
        this.handleEvents();
        this.setNewActiveView(this.activeView);
    }

    initStyle() {
        this.container.style.setProperty('--slider-visible-items', this.visibleItems);
    }

    getSizes() {
        this.carouselWidth = this.carousel.offsetWidth;
        this.carouselInnerWidth = this.carouselInner.scrollWidth;
        this.itemWidth = this.carouselInnerWidth / this.itemsCount;
        this.totalViews = Math.ceil((this.itemsCount + (this.itemsToMove - this.visibleItems)) / this.itemsToMove);
    }

    createIndicators() {
        const indicators = document.createElement('div');
        this.indicators = [];

        indicators.classList.add('slider-indicators');

        for (let i = 0; i < this.totalViews; i++) {
            const indicator = document.createElement('button');
            indicator.classList.add('slider-indicator');
            indicator.setAttribute('type', 'button');
            indicator.setAttribute('aria-label', `Show slide ${i + 1}`);

            if(i === this.activeView) {
                indicator.classList.add('--active');
            }
            
            this.indicators.push(indicator);
            
            indicators.appendChild(indicator);
        }
        
        this.container.appendChild(indicators);
        
        this.items.forEach((item, index) => {
            const scrollPosition = item.offsetLeft - this.carousel.offsetLeft;
            console.log(item, scrollPosition);
        })
    }

    moveCarousel(index) {
        console.log('click to indicator', index);
        
        const move = index * this.itemsToMove;

        const itemIndex = index * this.itemsToMove;
        const scrollPosition =  this.items[itemIndex].offsetLeft - this.carousel.offsetLeft;

        this.indicators[this.activeView].classList.remove('--active');

        if (index === this.totalViews - 1) {
            this.carousel.scrollTo({
                left: this.carouselInnerWidth ,
                behavior: 'smooth'
            });
        }
        else {
            this.carousel.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
        }

        this.activeView = this.setNewActiveView(index);
    }

    setNewActiveView(index) {

        this.indicators[index].classList.add('--active');


        if (index >= this.totalViews - 1) {
            this.slideNext.disabled = true;
            this.slidePrev.disabled = false;
        }
        else if(index <= 0) {
            this.slidePrev.disabled = true;
            this.slideNext.disabled = false;
        }
        else {
            this.slidePrev.disabled = false;
            this.slideNext.disabled = false;
        }

        return index;
    }

    handleEvents() {
        this.carousel.addEventListener('wheel', event => event.preventDefault());

        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.moveCarousel(index);
            });
        });
        this.slideNext.addEventListener('click', () => {
            this.moveCarousel(this.activeView + 1);
        });
        this.slidePrev.addEventListener('click', () => {
            this.moveCarousel(this.activeView - 1);
        });

    }
}   

export function initCarouselSlider() {
    document.querySelectorAll('.slider-container').forEach(carouselContainer => new CarouselSlider(carouselContainer));
}