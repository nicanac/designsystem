export function initDropdowns() {
    let dropdowns = document.querySelectorAll('.dropdown-menu');
    for (let dropdown of dropdowns) {

        dropdown.addEventListener('click', function(e) {
            console.log(e.target.classList);

            if(e.target.classList.contains('dropdown-menu') ||
            e.target.classList.contains('dropdown-footer') ||
            e.target.classList.contains('dropdown-header') ||
            e.target.classList.contains('dropdown-title') ) {
                e.stopPropagation();
            }
        });

        let targetItems = dropdown.querySelectorAll('[data-bs-toggle], .dropdown-item-form, .dropdown-noclose, .form-counter, .dropdown-item-meta, .basket-dropdown-item');
       
        for (let item of targetItems) {
            item.addEventListener('click', function(e) {
                    e.stopPropagation();

                    
                });
            }
    }
}