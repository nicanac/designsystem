/**
 * CustomSelect class to enhance native select elements with custom styling and functionality.
 */
class CustomSelect {
    /**
     * Constructor for the CustomSelect class.
     * @param {HTMLSelectElement} input - The native select element to be enhanced.
     */
    constructor(input) {
        if (!(input instanceof Element)) {
            console.error('Invalid input: Not a DOM element.');
            return;
        }
        if (input.tagName !== 'SELECT') {
            console.error('Invalid input: Not a select element.');
            return;
        }

        this.input = input;
        this.id = input.id;
        this.wrapper = null;
        this.button = null;
        this.buttonLabel = null;
        this.dropdown = input.nextElementSibling?.classList.contains('select-dropdown-menu') ?
            input.nextElementSibling : null;
        this.dropdownItems = [];
        this.optionsList = [];
        this.placeholder = '';
        this.multiple = input.multiple || false;

        this.state = {
            disabled: input.disabled || false,
            value: this.multiple ?
                Array.from(input.selectedOptions).map(opt => opt.value).join(', ') :
                input.value || '',
            isVisible: false,
            focusedItemIndex: -1
        };

        this.init();
        this.initEventListeners();
    }

    init() {
        this.input.classList.add('absolute-hidden');
        this.createWrapper();
        this.createButton();
        this.generateOptionsList();
        this.createDropdown();
        this.updateButtonLabel();
        this.appendElements();
    }

    createWrapper() {
        this.wrapper = document.createElement('div');
        this.wrapper.classList.add('form-select-wrapper');
    }
    /**
     * Creates the button element that will be displayed instead of the native select.
     */
    createButton() {
        this.button = document.createElement('div');
        this.button.setAttribute('aria-expanded', false);
        this.button.classList = this.input.classList;
        this.button.classList.remove('absolute-hidden');
        this.button.classList.toggle('disabled', this.state.disabled);

        this.buttonLabel = document.createElement('span');
        this.buttonLabel.classList.add('form-select-label');
        this.button.appendChild(this.buttonLabel);
    }

    /**
    * Generates the list of options from the native select element.
    */
    generateOptionsList() {
        if (this.input.tagName === 'SELECT') {
            const options = this.input.querySelectorAll('option');
            options.forEach((option, index) => {
                if (index == 0 && (!option.value || option.value == '')) {
                    this.buttonLabel.classList.add('form-select-placeholder');
                    this.placeholder = option.textContent;
                    if (option.selected) {
                        this.buttonLabel.innerHTML = this.placeholder;
                    }
                } else {
                    const optionContent = (!this.dropdown) ? option.textContent :
                        this.dropdown.querySelector('.select-dropdown-item[data-value="' + option.value + '"]').innerHTML;

                    this.optionsList.push({
                        value: option.value,
                        text: optionContent,
                        disabled: option.disabled,
                        selected: option.selected,
                    });
                }
            });
        }
    }

    /**
     * Creates the dropdown element that will contain the list of options.
     */
    createDropdown() {
        if (!this.dropdown) {
            this.dropdown = this.createDropdownFromOptions();
        } else {
            this.updateDropdownItems();
        }
    }

    /**
    * Creates the dropdown element from the list of options.
    * @returns {HTMLDivElement} - The dropdown element.
    */
    createDropdownFromOptions() {
        const ul = document.createElement('ul');
        ul.classList.add('select-dropdown-list');
        ul.setAttribute('role', 'listbox');

        this.optionsList.forEach((option, index) => {
            const li = this.createDropdownItem(option, index);
            this.dropdownItems.push(li);
            ul.appendChild(li);
        });

        const dropdown = document.createElement('div');
        dropdown.classList.add('select-dropdown-menu');
        dropdown.appendChild(ul);
        return dropdown;
    }

    /**
     * Creates a dropdown item for the given option.
     * @param {object} option - The option object.
     * @param {number} index - The index of the option.
     * @returns {HTMLLIElement} - The dropdown item element.
     */
    createDropdownItem(option, index) {
        if (!option) {
            console.error('Invalid option provided to createDropdownItem.');
            return null;
        }
        if (typeof index !== 'number' || index < 0) {
            console.error('Invalid index provided to createDropdownItem.');
            return null;
        }

        const li = document.createElement('li');
        const liId = 'option-' + this.id + '-' + index;
        li.classList.add('select-dropdown-item');
        li.setAttribute('role', 'option');
        li.dataset.value = option.value;

        if (!this.multiple) {
            li.tabIndex = !option.disabled ? 0 : -1;
            li.classList.toggle('disabled', option.disabled);
            li.classList.toggle('selected', option.value == this.input.value);
            li.textContent = option.text;
        } else {
            li.classList.toggle('form-check');
            const checkbox = this.createCheckbox(option, liId);
            const label = this.createLabel(option, liId);
            li.appendChild(checkbox);
            li.appendChild(label);
        }

        return li;
    }

    /**
     * Creates a checkbox element for the given option.
     * @param {object} option - The option object.
     * @param {string} liId - The ID of the list item.
     * @returns {HTMLInputElement} - The checkbox element.
     */
    createCheckbox(option, liId) {
        const checkbox = document.createElement('input');
        checkbox.classList.add('form-check-input');
        checkbox.type = 'checkbox';
        checkbox.value = option.value;
        checkbox.checked = option.selected;
        checkbox.disabled = option.disabled;
        checkbox.id = liId;
        return checkbox;
    }

     /**
     * Creates a label element for the given option.
     * @param {object} option - The option object.
     * @param {string} liId - The ID of the list item.
     * @returns {HTMLLabelElement} - The label element.
     */
    createLabel(option, liId) {
        const label = document.createElement('label');
        label.classList.add('form-check-label');
        label.setAttribute('for', liId);
        label.innerHTML = option.text;
        return label;
    }

    /**
     * Updates the existing dropdown items list with the current state of the options.
     */
    updateDropdownItems() {
        this.dropdown.querySelector('.select-dropdown-list').setAttribute('role', 'listbox');
        
        this.dropdown.querySelectorAll('.select-dropdown-item').forEach((li, index) => {
            li.setAttribute('role', 'option');
            const option = this.optionsList[index];
            const liId = 'option-' + this.id + '-' + index;
            this.dropdownItems.push(li);

            if (!this.multiple) {
                li.classList.toggle('selected', option.selected);
                li.classList.toggle('disabled', option.disabled);
                li.tabIndex = !option.disabled ? 0 : -1;
            } else {
                li.classList.toggle('form-check');
                const checkbox = this.createCheckbox(option, liId);
                const label = this.createLabel(option, liId);
                li.innerHTML = "";
                li.appendChild(checkbox);
                li.appendChild(label);
            }
        });
    }
    
    /**
     * Updates the button label with the currently selected option(s).
     */
    updateButtonLabel() {
        this.optionsList.forEach((option) => {
            if (!this.multiple && option.value == this.state.value) {
                this.buttonLabel.classList.remove('form-select-placeholder');
                this.buttonLabel.innerHTML = option.text;
            } else if (this.multiple && option.selected && option.value && option.value.length > 0) {
                this.buttonLabel.classList.remove('form-select-placeholder');
                if (this.buttonLabel.innerHTML.length > 0) this.buttonLabel.innerHTML += ', ';
                this.buttonLabel.innerHTML += option.text;
            }
        });
    }

    /**
     * Appends the created elements to the DOM.
     */
    appendElements() {
        this.input.parentNode.insertBefore(this.wrapper, this.input.nextSibling);
        this.wrapper.appendChild(this.input);
        this.wrapper.appendChild(this.button);
        this.wrapper.appendChild(this.dropdown);
    }


    initEventListeners() {
        this.input.addEventListener('click', this.handleInputClick.bind(this));
        this.input.addEventListener('keydown', this.handleInputKeydown.bind(this));
        this.button.addEventListener('click', this.handleInputClick.bind(this));
        document.addEventListener('keydown', this.handleKeydown.bind(this));

        this.dropdownItems.forEach((item, index) => {
            if (!this.multiple) {
                item.addEventListener('click', () => this.selectItem(index));
            } else {
                item.querySelector('input').addEventListener('change', (event) => this.checkMultipleItem(event, index));
                item.querySelector('input').addEventListener('keydown', (event) => {
                    if (event.key === 'Enter') this.checkMultipleItem(event, index);
                });
            }
        });

        this.handleClickOutside = this.handleClickOutside.bind(this);
        document.addEventListener('click', this.handleClickOutside);
    }

    /**
     * Handles the dropdown visibility.
     */
    handleDropdown() {
        this.state.isVisible = !this.state.isVisible;
        this.state.focusedItemIndex = -1;
        this.dropdown.style.opacity = 0;
        this.dropdown.querySelector('.select-dropdown-list').scrollTop = 0;
        this.button.setAttribute('aria-expanded', this.state.isVisible);
        this.dropdown.classList.toggle('show', this.state.isVisible);

        if(this.state.isVisible) {
            requestAnimationFrame(() => {
                const dropdownRect = this.dropdown.getBoundingClientRect();
                const dropdownTooLow = dropdownRect.y + dropdownRect.height > window.innerHeight;
                this.dropdown.classList.toggle('dropup', dropdownTooLow);
                this.dropdown.style.opacity = 1;
            });
        }
        else {
            this.dropdown.classList.remove('dropup');
        }
    }

    /**
     * Selects an item in the dropdown.
     * @param {number} index - The index of the item to select.
     */
    selectItem(index) {
        const selectedOption = this.optionsList[index];

        this.input.value = selectedOption.value;
        this.buttonLabel.innerHTML = selectedOption.text;
        this.buttonLabel.classList.remove('form-select-placeholder');

        Array.from(this.input.options).forEach(option => {
            option.selected = (option.value === selectedOption.value);
        });

        this.dropdownItems.forEach((item, i) => item.classList.toggle('selected', i == index));
        this.handleDropdown();

        this.input.dispatchEvent(new Event('change', { bubbles: true }));
        this.input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    /**
     * Checks multiple items in the dropdown.
     * @param {Event} event - The event object.
     * @param {number} index - The index of the item to check.
     */
    checkMultipleItem(event, index) {
        if (event.target.type === 'checkbox') {
            event.stopPropagation();

            this.optionsList[index].selected = event.target.checked;

            const indexOffset = this.placeholder ? index + 1 : index;
            const option = this.input.options[indexOffset];
            option.selected = event.target.checked;

            this.state.value = this.optionsList
                .filter(opt => opt.selected)
                .map(opt => opt.value)
                .join(', ');
            
            if (this.state.value) {
                this.buttonLabel.classList.remove('form-select-placeholder');
                if (this.placeholder) {
                    this.input.options[0].selected = false;
                }
                this.buttonLabel.innerHTML = this.optionsList
                    .filter(opt => opt.selected)
                    .map(opt => opt.text)
                    .join(', ');
            } else {
                if (this.placeholder.length > 0) {
                    this.input.options[0].selected = true;
                }
                this.buttonLabel.innerHTML = this.placeholder;
                this.buttonLabel.classList.add('form-select-placeholder');
            }

            this.input.dispatchEvent(new Event('change', { bubbles: true }));
            this.input.dispatchEvent(new Event('input', { bubbles: true }));
        }
    }

    /**
     * Handles the input click event.
     * @param {Event} event - The event object.
     */
    handleInputClick(event) {
        this.handleDropdown();
    }

    /**
     * Handles the input keydown event.
     * @param {Event} event - The event object.
     */
    handleInputKeydown(event) {
        if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            this.handleDropdown();
        }
    }

    /**
     * Handles the keydown event.
     * @param {Event} event - The event object.
     */
    handleKeydown(event) {
        if (!this.state.isVisible) return;

        const keyHandlers = {
            ArrowDown: () => this.handleArrowDown(event),
            ArrowUp: () => this.handleArrowUp(event),
            Enter: () => this.handleEnter(event),
            Escape: () => this.handleDropdown(),
            ' ': () => this.handleEnter(event)
        };

        const handler = keyHandlers[event.key];
        if (handler) handler();
    }

    /**
     * Finds the next valid index in the dropdown.
     * @param {number} currentIndex - The current index.
     * @param {string} direction - The direction to search in.
     * @returns {number} - The next valid index.
     */
    findNextValidIndex(currentIndex, direction) {
        const increment = direction === 'down' ? 1 : -1;
        let nextIndex = currentIndex + increment;
        
        while (
            (direction === 'down' ? nextIndex < this.dropdownItems.length : nextIndex >= 0) && 
            this.optionsList[nextIndex].disabled
        ) {
            nextIndex += increment;
        }
        
        if (nextIndex >= this.dropdownItems.length || nextIndex < 0) return null;
        return nextIndex;
    }
    
    /**
     * Handles the arrow key event.
     * @param {Event} event - The event object.
     * @param {string} direction - The direction to move in.
     */
    handleArrowKey(event, direction) {
        event.preventDefault();
        
        let currentIndex = this.state.focusedItemIndex;
        if (direction === 'up' && currentIndex === -1) {
            currentIndex = this.dropdownItems.length;
        }
        
        const nextIndex = this.findNextValidIndex(currentIndex, direction);
        if (nextIndex === null) return;
        
        this.state.focusedItemIndex = nextIndex;
        
        const target = this.dropdownItems[nextIndex];
        this.multiple ? target.querySelector('input').focus() : target.focus();
    }
    
    /**
     * Handles the arrow down key event.
     * @param {Event} event - The event object.
     */
    handleArrowDown(event) {
        this.handleArrowKey(event, 'down');
    }
    
    /**
     * Handles the arrow up key event.
     * @param {Event} event - The event object.
     */
    handleArrowUp(event) {
        this.handleArrowKey(event, 'up');
    }

    /**
     * Handles the arrow ENTER key event.
     * @param {Event} event - The event object.
     */
    handleEnter(event) {
        if (this.dropdownItems.includes(document.activeElement)) {
            event.stopPropagation();
            this.selectItem(this.state.focusedItemIndex);
            setTimeout(() => this.input.focus(), 0);
        }
    }

    /**
     * Handles the click outside dropdown event.
     * @param {Event} event - The event object.
     */
    handleClickOutside(event) {
        if (this.state.isVisible && 
            !this.button.contains(event.target) &&
            !this.input.contains(event.target) &&
            !this.dropdown.contains(event.target)
        ) {
            this.handleDropdown();
        }
    }

    /**
     * Destoys the dropdown binded events.
     */
    destroy() {
        document.removeEventListener('click', this.handleClickOutside);
        document.removeEventListener('keydown', this.handleKeydown.bind(this));
    }
}

/**
 * Initializes all custom select elements on the page.
 */
export function initCustomSelects() {
    document.querySelectorAll('.form-select').forEach(
        input => new CustomSelect(input)
    );
}