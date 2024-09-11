// select.js

export function initSelects() {
    const allSelect = document.querySelectorAll('.form-select');
    allSelect.forEach(function (selectField) {
        const select = new UseBootstrapSelect(selectField);
    });
}
