// headerburger.js

export function initMobilemenu() {
    const burgerButton = document.getElementById('headerBurger');
    const mobileNavigation = document.getElementById('mobileNavigation');

    // Toggle menu visibility and update ARIA attributes
    burgerButton.addEventListener('click', () => {
        const isExpanded = burgerButton.getAttribute('aria-expanded') === 'true';
        burgerButton.setAttribute('aria-expanded', !isExpanded);
        burgerButton.classList.toggle('--active');
        if(!isExpanded) {
            mobileNavigation.classList.add('show');
        }
        else {
            mobileNavigation.classList.remove('show');
        }
    });
}
