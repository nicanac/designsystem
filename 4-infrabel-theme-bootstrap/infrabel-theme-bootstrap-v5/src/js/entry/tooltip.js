// tooltip.js

export function initTooltips() {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        var tooltip = new bootstrap.Tooltip(tooltipTriggerEl, {
        trigger: 'click'
        })
    
        tooltipTriggerEl.addEventListener('blur', function () {
            tooltip.hide();
        });
    
        return tooltip;
    })
    
    
}
