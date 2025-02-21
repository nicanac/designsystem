/**
 * Autocomplete class add dropdown to input element, listens to user input and filter results in dropdown.
 */
class Autocomplete {
    /**
     * Constructor for the Autocomplete class.
     * @param {HTMLSelectElement} input - The native select element to be enhanced.
     */
    constructor(input) {
        if (!(input instanceof Element)) {
            console.error('Invalid input: Not a DOM element.');
            return;
        }
        if (input.tagName !== 'INPUT' || input.type !== 'text') {
            console.error('Invalid input: Not an input type text element.');
            return;
        }

        this.input = input;
        this.dropdown = input.parentElement?.querySelector('.form-autocomplete-dropdown');
        this.list = this.dropdown?.querySelector('.form-autocomplete-list');
        this.items = Array.from(this.dropdown?.querySelectorAll('.form-autocomplete-item') || []);
        this.data = this.items.map(item => item.textContent);
        
        this.state = {
            inputValue: '',
            matchingIndexes: [],
            focusedItemIndex: -1,
            isVisible: false,
            isFirstChange: true
        };

        if (!this.dropdown || !this.list || !this.data.length) return;
        
        this.handleClickOutside = this.handleClickOutside.bind(this);
        this.initEventListeners();
    }

    /**
     * Creates the event listeners.
     */
    initEventListeners() {
        this.input.addEventListener('input', this.handleInput.bind(this));
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => this.selectItem(index));
            item.addEventListener('focus', () => this.state.focusedItemIndex = index);
        });
        document.addEventListener('keydown', this.handleKeydown.bind(this));
        document.addEventListener('click', this.handleClickOutside);
    }

    /**
     * Handles when the input value changes.
     */
    handleInput() {
        this.state.inputValue = this.input.value.toLowerCase();
        this.updateMatchingIndexes();
        this.highlightResults();
        this.updateDropdownVisibility();
    }

    /**
     * Updates list of matching indexes.
     */
    updateMatchingIndexes() {
        this.state.matchingIndexes = this.data
            .map((item, index) => item.toLowerCase().includes(this.state.inputValue) ? index : -1)
            .filter(index => index !== -1);
    }

    /**
     * Toggles dropdown visibilty and handles its position.
     */
    updateDropdownVisibility() {
        const shouldShow = this.state.matchingIndexes.length > 0 && this.state.inputValue.length > 0;
        this.state.isVisible = shouldShow;
        
        if (this.state.isFirstChange) {
            this.state.isFirstChange = false;
            this.dropdown.classList.remove('dropup');
            this.dropdown.style.opacity = 0;
            this.dropdown.classList.toggle('show', shouldShow);
            const dropdownRect = this.dropdown.getBoundingClientRect();
            const dropdownTooLow = dropdownRect.y + dropdownRect.height > window.innerHeight;

            this.dropdown.classList.toggle('dropup', dropdownTooLow);
            this.dropdown.style.opacity = (shouldShow ? 1 : 0);
        } else {
            this.dropdown.classList.toggle('show', shouldShow);
        }

        this.input.setAttribute('aria-expanded', shouldShow);
        


        if(this.state.inputValue.length === 0 || !this.state.inputValue) {
            this.state.isFirstChange = true;   
        }

        if (!shouldShow) {
            this.state.focusedItemIndex = -1;
        }
    }

    /**
     * Highlights matching strings in results list.
     */
    highlightResults() {
        const safeInputValue = this.state.inputValue.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const regex = new RegExp(`(${safeInputValue})`, 'gi');

        this.items.forEach((item, index) => {
            const isMatch = this.state.matchingIndexes.includes(index);
            item.style.display = isMatch ? '' : 'none';
            item.tabIndex = isMatch ? 0 : -1;
            
            if (this.state.inputValue.length > 0 && isMatch) {
                item.innerHTML = item.textContent.replace(regex, '<strong>$1</strong>');
            } else {
                item.innerHTML = item.textContent;
            }
        });
    }

    /**
     * Handles item selection.
     * @param {number} index - The index of the item.
     */
    selectItem(index) {
        this.input.value = this.data[index];
        this.closeDropdown();
    }

    /**
     * Closes the dropdown
     * @param {boolean} resetFocus - Resets focus on input after closing dropdown.
     */
    closeDropdown(resetFocus = true) {
        this.dropdown.classList.remove('show');
        this.input.setAttribute('aria-expanded', false);
        this.state.isVisible = false;
        this.state.focusedItemIndex = -1;

        if(resetFocus) {
            this.input.focus();
            this.input.classList.add('is-focused');
        }
    }

    /**
     * Handles the input keydown event.
     * @param {Event} event - The event object.
     */
    handleKeydown(event) {
        if (!this.state.isVisible) return;

        const keyHandlers = {
            ArrowDown: () => this.handleArrowDown(event),
            ArrowUp: () => this.handleArrowUp(event),
            Enter: () => this.handleEnter(),
            Escape: () => this.closeDropdown()
        };

        const handler = keyHandlers[event.key];
        if (handler) handler();
    }

    /**
     * Handles the arrow down key event.
     * @param {Event} event - The event object.
     */
    handleArrowDown(event) {
        event.preventDefault();
        const { matchingIndexes, focusedItemIndex } = this.state;
        
        if (document.activeElement === this.input) {
            this.items[matchingIndexes[0]]?.focus();
            this.state.focusedItemIndex = matchingIndexes[0];
        } else {
            const currentIndex = matchingIndexes.indexOf(focusedItemIndex);
            if (currentIndex < matchingIndexes.length - 1) {
                const nextIndex = matchingIndexes[currentIndex + 1];
                this.items[nextIndex]?.focus();
                this.state.focusedItemIndex = nextIndex;
            }
        }
    }

    /**
     * Handles the arrow up key event.
     * @param {Event} event - The event object.
     */
    handleArrowUp(event) {
        event.preventDefault();
        const { matchingIndexes, focusedItemIndex } = this.state;
        
        if (document.activeElement === this.input) {
            const lastIndex = matchingIndexes[matchingIndexes.length - 1];
            this.items[lastIndex]?.focus();
            this.state.focusedItemIndex = lastIndex;
        } else {
            const currentIndex = matchingIndexes.indexOf(focusedItemIndex);
            if (currentIndex > 0) {
                const prevIndex = matchingIndexes[currentIndex - 1];
                this.items[prevIndex]?.focus();
                this.state.focusedItemIndex = prevIndex;
            }
        }
    }

    /**
     * Handles the arrow ENTER key event.
     * @param {Event} event - The event object.
     */
    handleEnter() {
        if (this.items.includes(document.activeElement)) {
            this.selectItem(this.state.focusedItemIndex);
        }
    }

    /**
     * Handles the click outside dropdown event.
     * @param {Event} event - The event object.
     */
    handleClickOutside(event) {
        if (this.state.isVisible && 
            !this.dropdown.contains(event.target) && 
            !this.input.contains(event.target)) {
            this.closeDropdown(false);
        }
    }

    /**
     * Destoys the autocomplete binded events.
     */
    destroy() {
        document.removeEventListener('click', this.handleClickOutside);
        document.removeEventListener('keydown', this.handleKeydown.bind(this));
    }
}

/**
 * Initializes all autoComplete elements on the page.
 */
export function initAutocompletes() {
    document.querySelectorAll('.form-autocomplete').forEach(input => new Autocomplete(input));
}