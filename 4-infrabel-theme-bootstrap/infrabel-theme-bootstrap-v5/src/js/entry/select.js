// select.js

export function initSelects() {
    const allSelect = document.querySelectorAll('.form-select');
    allSelect.forEach(function (selectField) {
        const select = new UseBootstrapSelect(selectField);
    });
}


class CustomSelect {

    constructor(input) {
        this.input = input;
        this.id = input.id;
        this.wrapper;
        this.button;
        this.dropdown;
        this.dropdownItems = [];
        this.optionsList;
        this.placeholder = '';
        this.multiple = input.multiple || false;
        
        this.state = {
            disabled : input.disabled || false,
            value: input.multiple ? Array.from(input.selectedOptions).map(opt => opt.value).join(', ') : input.value || '',
            isVisible: false,
        };

        this.init();
        this.initEventListeners();

        input.addEventListener('change', ()=> console.log( input.multiple ? Array.from(input.selectedOptions).map(opt => opt.value).join(', ') : input.value || '' ));

    }
    

    init(){
        this.input.classList = 'absolute-hidden';

        this.wrapper = document.createElement('div');
        this.wrapper.classList.add('form-select-wrapper');
        
        this.button = document.createElement('div');
        this.button.setAttribute('aria-expanded', false);
        this.buttonLabel = document.createElement('span');
        this.button.classList.add('form-select');
        this.button.classList.toggle('disabled', this.state.disabled);
        this.button.appendChild(this.buttonLabel);
        
        this.dropdown = document.createElement('div');
        this.dropdown.classList.add('dropdown-menu');
        
        this.input.parentNode.insertBefore(this.wrapper, this.input.nextSibling);
        this.wrapper.appendChild(this.input);
        this.wrapper.appendChild(this.button);
        this.wrapper.appendChild(this.dropdown);

        if (this.input.tagName === 'SELECT') {
            const options = this.input.querySelectorAll('option');
            const optionsList = [];
            options.forEach((option, index) => {
                if(index == 0 && (!option.value || option.value == '')) {
                    this.buttonLabel.classList.add('form-select-placeholder');
                    this.placeholder = option.textContent;
                    this.buttonLabel.innerHTML = this.placeholder;
                }
                else {
                    optionsList.push({ 
                        value: option.value, 
                        text: option.textContent, 
                        disabled : option.disabled,
                        selected : option.selected,
                    });

                    if(!this.multiple && option.value == this.state.value) {
                        this.buttonLabel.classList.remove('form-select-placeholder');
                        this.buttonLabel.innerHTML = option.textContent;
                    }
                    else if(this.multiple && option.selected && option.value && option.value.length > 0) {
                        if(index == 1) this.buttonLabel.innerHTML = '';

                        this.buttonLabel.classList.remove('form-select-placeholder');

                        if(index > 1) this.buttonLabel.innerHTML += ', ';
                        this.buttonLabel.innerHTML += option.textContent;
                    }
                }
            });

            this.optionsList = optionsList;
        }

        const ul = document.createElement('ul');
        ul.classList.add('dropdown-list');
        
        this.optionsList.forEach((option, index) => {
            const li = document.createElement('li');
            const liId = 'option-' + this.id + '-' + index;
            li.classList.add('dropdown-item');
            if( !this.multiple) {
                li.classList.toggle('disabled', option.disabled);
                li.classList.toggle('selected', !this.multiple && option.value == this.input.value);
                li.innerHTML = option.text;
            }
            else {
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

        this.dropdown.appendChild(ul);
    }

 
    initEventListeners() {
        this.input.addEventListener('click', this.hanleInputClick.bind(this));
        this.input.addEventListener('keydown', this.hanleInputKeydown.bind(this));
        this.button.addEventListener('click', this.handleDropdown.bind(this));

        this.dropdownItems.forEach((item, index) => {
            if(!this.multiple) {
                item.addEventListener('click', () => this.selectItem(index));
            }
            else {
                item.querySelector('input').addEventListener('input', (event) => this.checkMultipleItem(event, index));
            }
        });
    }

    handleDropdown() {
        this.state.isVisible = !this.state.isVisible;
        this.button.setAttribute('aria-expanded', this.state.isVisible);
        this.dropdown.classList.toggle('show', this.state.isVisible);
    }

    
    hanleInputClick(event) {
        event.stopPropagation();
        this.handleDropdown();
    }

    selectItem(index) {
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

            if(this.state.value) {
                this.buttonLabel.classList.remove('form-select-placeholder');
                if (this.placeholder.length > 0) {
                    this.input.options[0].selected = false; 
                }
                this.buttonLabel.innerHTML = this.optionsList
                .filter(opt => opt.selected)
                .map(opt => opt.text)
                .join(', ');;
            }
            else {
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
    
    hanleInputKeydown(event) {
        event.preventDefault();
        
        if (event.key === ' ' || event.key === 'Enter') {
            this.handleDropdown();
        }
    }
}


export function initCustomSelects() {
    document.querySelectorAll('.form-select').forEach(input => new CustomSelect(input));
}