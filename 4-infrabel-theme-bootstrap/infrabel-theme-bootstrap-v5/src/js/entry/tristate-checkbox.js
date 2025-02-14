export function initTristateCheckboxes() {
    document.querySelectorAll(".form-check-input[data-state='indeterminate']").forEach(checkbox => { // set indeterminate style on page load
        checkbox.indeterminate = true;
        checkbox.checked = false; 
    });


    class SelectAllHandler {
        constructor(selectAllCheckbox) {
            this.selectAll = selectAllCheckbox;
            this.group = selectAllCheckbox.getAttribute("data-select-all-group");

            this.checkboxList = Array.from(document.querySelectorAll(`input[type='checkbox'][data-group='${this.group}']`));
            this.initEvents();
            this.handleCheckboxChange();
        }
    
        initEvents() {
            this.selectAll.addEventListener("change", (event) =>  this.handleSelectAll(event));

            this.checkboxList.forEach(checkbox => {
                checkbox.addEventListener("change", this.handleCheckboxChange.bind(this));
            })
        }

        handleCheckboxChange() {
                this.selectAll.checked = this.checkboxList.every(checkbox => checkbox.checked);

                if (this.selectAll.checked && this.selectAll.indeterminate) {
                    this.selectAll.indeterminate = false;
                }
                else if (!this.selectAll.checked) {
                    this.selectAll.indeterminate = this.checkboxList.some(checkbox => checkbox.checked);
                }
        }

        handleSelectAll(event) {
            this.checkboxList.forEach(checkbox => {
                checkbox.checked = event.target.checked;
            })            
        }
    }
    
    document.querySelectorAll("input[type='checkbox'][data-select-all-group]").forEach(selectAll => { 
       const selectAllHandler = new SelectAllHandler(selectAll);
    });
}
