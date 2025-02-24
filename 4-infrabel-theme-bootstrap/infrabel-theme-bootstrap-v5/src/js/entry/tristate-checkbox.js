/**
 * Initializes indeterminate checkboxes on page load.
 */
function initIndeterminateCheckboxes () {
    document.querySelectorAll(".form-check-input[data-state='indeterminate']").forEach(checkbox => {
        checkbox.indeterminate = true;
        checkbox.checked = false;
    });
}

/**
 * Initializes the select all handlers for tristate checkboxes.
 */
function initSelectAllCheckboxes () {
    document.querySelectorAll("input[type='checkbox'][data-select-all-group]").forEach(selectAll => {
        new SelectAllHandler(selectAll);
    });
}

/**
 * Main function to initialize tristate checkboxes and their select all handlers.
 */
export function initTristateCheckboxes () {
    initIndeterminateCheckboxes();
    initSelectAllCheckboxes();
}

class SelectAllHandler {
    constructor(selectAllCheckbox) {
        if (!selectAllCheckbox) {
            console.error('selectAllCheckbox is null or undefined.');
            return;
        }

        this.selectAll = selectAllCheckbox;
        this.group = selectAllCheckbox.getAttribute("data-select-all-group");

        const checkboxList = document.querySelectorAll(`input[type='checkbox'][data-group='${this.group}']`);
        if (!checkboxList || checkboxList.length === 0) {
            console.warn('No checkboxes found for group:', this.group);
            this.checkboxList = []; // Initialize as an empty array to avoid errors
            return;
        }

        this.checkboxList = Array.from(checkboxList);
        this.initEvents();
        this.handleCheckboxChange();
    }

    initEvents () {
        this.selectAll.addEventListener("change", (event) => {
            try {
                this.handleSelectAll(event);
            } catch (error) {
                console.error('Error in handleSelectAll:', error);
            }
        });

        this.checkboxList.forEach(checkbox => {
            checkbox.addEventListener("change", () => {
                try {
                    this.handleCheckboxChange();
                } catch (error) {
                    console.error('Error in handleCheckboxChange:', error);
                }
            });
        })
    }

    handleCheckboxChange () {
        this.selectAll.checked = this.checkboxList.every(checkbox => checkbox.checked);

        if (this.selectAll.checked && this.selectAll.indeterminate) {
            this.selectAll.indeterminate = false;
        }
        else if (!this.selectAll.checked) {
            this.selectAll.indeterminate = this.checkboxList.some(checkbox => checkbox.checked);
        }
    }

    handleSelectAll (event) {
        this.checkboxList.forEach(checkbox => {
            checkbox.checked = event.target.checked;
        })
    }
}