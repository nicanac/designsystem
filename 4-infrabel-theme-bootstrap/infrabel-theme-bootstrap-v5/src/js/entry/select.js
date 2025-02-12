class CustomSelect {
    constructor(input) {
        this.input = input;
        this.id = input.id;
        this.wrapper;
        this.button;
        this.dropdown = input.nextElementSibling?.classList.contains('select-dropdown-menu') ? input.nextElementSibling : null;
        this.dropdownItems = [];
        this.optionsList;
        this.placeholder = '';
        this.multiple = input.multiple || false;

        console.log(this.dropdown);
        
        this.state = {
            disabled: input.disabled || false,
            value: input.multiple ? Array.from(input.selectedOptions).map(opt => opt.value).join(', ') : input.value || '',
            isVisible: false,
            focusedItemIndex: -1,
        };

        this.init();
        this.initEventListeners();

        input.addEventListener('change', () => console.log(input.multiple ? Array.from(input.selectedOptions).map(opt => opt.value).join(', ') : input.value || ''));
    }

    init() {
        this.input.classList = 'absolute-hidden';

        this.wrapper = document.createElement('div');
        this.wrapper.classList.add('form-select-wrapper');

        this.button = document.createElement('div');
        this.button.setAttribute('aria-expanded', false);
        this.buttonLabel = document.createElement('span');
        this.buttonLabel.classList.add('form-select-label');
        this.button.classList.add('form-select');
        this.button.classList.toggle('disabled', this.state.disabled);
        this.button.appendChild(this.buttonLabel);

        if (this.input.tagName === 'SELECT') {
            const options = this.input.querySelectorAll('option');
            const optionsList = [];
            options.forEach((option, index) => {
                if (index == 0 && (!option.value || option.value == '')) {
                    this.buttonLabel.classList.add('form-select-placeholder');
                    this.placeholder = option.textContent;

                    if(option.selected) {
                        this.buttonLabel.innerHTML = this.placeholder;
                    }
                } else {
                    console.log(option.value);
                    
                    const optionContent = (!this.dropdown)? option.textContent : this.dropdown.querySelector('.select-dropdown-item[data-value="' + option.value +'"]').innerHTML;

                    optionsList.push({
                        value: option.value,
                        text: optionContent,
                        disabled: option.disabled,
                        selected: option.selected,
                    });
                    
                    if (!this.multiple && option.value == this.state.value) {
                        this.buttonLabel.classList.remove('form-select-placeholder');
                        this.buttonLabel.innerHTML = optionContent;
                        
                    } else if (this.multiple && option.selected && option.value && option.value.length > 0) {
                        if (index == 1) this.buttonLabel.innerHTML = '';

                        this.buttonLabel.classList.remove('form-select-placeholder');

                        if (this.buttonLabel.innerHTML.length > 0) this.buttonLabel.innerHTML += ', ';
                        this.buttonLabel.innerHTML += optionContent;
                    }
                }
            });
            
            this.optionsList = optionsList;
            console.log(this.input, this.optionsList);
            
        }

        if(!this.dropdown) {
            const ul = document.createElement('ul');
            ul.classList.add('select-dropdown-list');
            ul.setAttribute('role', 'listbox');

            this.optionsList.forEach((option, index) => {
                const li = document.createElement('li');
                const liId = 'option-' + this.id + '-' + index;
                li.classList.add('select-dropdown-item');
                li.setAttribute('role', 'option');

                if (!this.multiple) {
                    li.tabIndex = !option.disabled ? 0 : -1;
                    li.classList.toggle('disabled', option.disabled);
                    li.classList.toggle('selected', !this.multiple && option.value == this.input.value);
                    li.innerHTML = option.text;
                } else {
                    li.classList.toggle('form-check');
    
                    const checkbox = document.createElement('input');
                    checkbox.classList.add('form-check-input');
                    checkbox.type = 'checkbox';
                    checkbox.value = option.value;
                    checkbox.checked = option.selected;
                    checkbox.disabled = option.disabled;
                    checkbox.id = liId;
    
                    const label = document.createElement('label');
                    label.classList.add('form-check-label');
                    label.setAttribute('for', liId);
                    label.innerHTML = option.text;
    
                    li.appendChild(checkbox);
                    li.appendChild(label);
                }
    
                li.dataset.value = option.value;
                this.dropdownItems.push(li);
                ul.appendChild(li);
            });
            
            this.dropdown = document.createElement('div');
            this.dropdown.classList.add('select-dropdown-menu');
            this.dropdown.appendChild(ul);
        }
        else {
            this.dropdown.querySelectorAll('.select-dropdown-item').forEach((li, index) => {
                const liId = 'option-' + this.id + '-' + index;
                this.dropdownItems.push(li);

                if(!this.multiple) {
                    li.classList.toggle('selected', this.optionsList[index].selected)
                    li.classList.toggle('disabled', this.optionsList[index].disabled)
                    li.tabIndex = !this.optionsList[index].disabled ? 0 : -1;
                } else {
                    const checkbox = document.createElement('input');
                    checkbox.classList.add('form-check-input');
                    checkbox.type = 'checkbox';
                    checkbox.value = this.optionsList[index].value;
                    checkbox.checked = this.optionsList[index].selected;
                    checkbox.disabled = this.optionsList[index].disabled;
                    checkbox.id = liId;
    
                    const label = document.createElement('label');
                    label.classList.add('form-check-label');
                    label.setAttribute('for', liId);
                    label.innerHTML = this.optionsList[index].text;
    
                    li.classList.toggle('form-check');
                    li.innerHTML = "";
                    li.appendChild(checkbox);
                    li.appendChild(label);
                }
            });
        }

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

        console.log('initEventListeners', this.input, this.dropdownItems);
        
        this.dropdownItems.forEach((item, index) => {
            if (!this.multiple) {
                item.addEventListener('click', () => this.selectItem(index));
            } else {
                item.querySelector('input').addEventListener('input', (event) => this.checkMultipleItem(event, index));
                item.querySelector('input').addEventListener('keydown', (event) => {
                    if (event.key === 'Enter') this.checkMultipleItem(event, index);
                });
            }
        });

        this.handleClickOutside = this.handleClickOutside.bind(this);
        document.addEventListener('click', this.handleClickOutside);
    }

    handleDropdown() {
        this.state.isVisible = !this.state.isVisible;
        this.state.focusedItemIndex = -1;
        this.dropdown.style.opacity = 0;
        this.dropdown.querySelector('.select-dropdown-list').scrollTop = 0;
        this.button.setAttribute('aria-expanded', this.state.isVisible);
        this.dropdown.classList.toggle('show', this.state.isVisible);

        if(this.state.isVisible) {
            const dropdownRect = this.dropdown.getBoundingClientRect();
            const dropdownTooLow = dropdownRect.y + dropdownRect.height > window.innerHeight;
            this.dropdown.classList.toggle('dropup', dropdownTooLow);
            this.dropdown.style.opacity = 1;
        }
        else {
            this.dropdown.classList.remove('dropup');
        }
    }



    selectItem(index) {
        console.log("select ITEM");
        
        const selectedOption = this.optionsList[index];

        this.input.value = selectedOption.value;
        this.buttonLabel.innerHTML = selectedOption.text;
        this.buttonLabel.classList = "";

        Array.from(this.input.options).forEach(option => {
            option.selected = (option.value === selectedOption.value);
        });

        this.dropdownItems.forEach((item, i) => item.classList.toggle('selected', i == index));
        this.handleDropdown();

        this.input.dispatchEvent(new Event('change', { bubbles: true }));
        this.input.dispatchEvent(new Event('input', { bubbles: true }));
    }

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
            
            console.log('this.state.value', this.state.value);
            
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

    handleInputClick(event) {
        this.handleDropdown();
    }

    handleInputKeydown(event) {
        
        if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            event.stopPropagation();
            this.handleDropdown();
        }
    }

    handleKeydown(event) {
        if (!this.state.isVisible) return;

        const keyHandlers = {
            ArrowDown: () => this.handleArrowDown(event),
            ArrowUp: () => this.handleArrowUp(event),
            Enter: () => this.handleEnter(),
            Escape: () => this.handleDropdown(),
            ' ': () => this.handleEnter()
        };

        const handler = keyHandlers[event.key];
        if (handler) handler();
    }

    
    handleArrowDown(event) {
        event.preventDefault();
        
        if(this.state.focusedItemIndex >= this.dropdownItems.length - 1) return;

        let nextIndex = this.state.focusedItemIndex + 1;
        while(nextIndex < this.dropdownItems.length && this.optionsList[nextIndex].disabled) {
            nextIndex++;
        }
        if(nextIndex === this.dropdownItems.length) return;
        this.state.focusedItemIndex = nextIndex;
        
        const target = this.dropdownItems[this.state.focusedItemIndex]
        if(!this.multiple) {
            target.focus();
        } else {
            target.querySelector('input').focus();
        }
    }
    handleArrowUp(event) {
        event.preventDefault();
        
        if(this.state.focusedItemIndex === -1) this.state.focusedItemIndex = this.dropdownItems.length;
        
        let nextIndex = this.state.focusedItemIndex - 1;
        while(nextIndex >= 0 && this.optionsList[nextIndex].disabled) {
            nextIndex--;
        }
        if(nextIndex < 0) return;
        this.state.focusedItemIndex = nextIndex;

        const target = this.dropdownItems[this.state.focusedItemIndex]
        if(!this.multiple) {
            target.focus();
        } else {
            target.querySelector('input').focus();
        }
    }


    handleEnter(event) {
        if (this.dropdownItems.includes(document.activeElement)) {
            this.selectItem(this.state.focusedItemIndex);
            setTimeout(() => this.input.focus(), 0); // timout prevent native dropdown opening.
        }
    }
    

    handleClickOutside(event) {
        if (this.state.isVisible && 
            !this.button.contains(event.target) &&
            !this.input.contains(event.target) &&
            !this.dropdown.contains(event.target)
        ) {
            this.handleDropdown();
        }
    }

    destroy() {
        document.removeEventListener('click', this.handleClickOutside);
        document.removeEventListener('keydown', this.handleKeydown.bind(this));
    }
}

export function initCustomSelects() {
    document.querySelectorAll('.form-select').forEach(input => new CustomSelect(input));
}
