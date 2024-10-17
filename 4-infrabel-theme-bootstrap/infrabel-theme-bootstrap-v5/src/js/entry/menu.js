// headerburger.js

export function initMobilemenu() {
    const burgerButton = document.getElementById('headerBurger');
    const mobileNavigation = document.getElementById('mobileNavigation');

    if(burgerButton && mobileNavigation) {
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
    
}
export function initMegaMenu() {
    const buttons = document.querySelectorAll('header button.header-menu__link--level-0');
    const submenus = document.querySelectorAll('header .header-menu__submenu-wrapper--level-0');
    let submenuOpened = false;

    function closeAllSubmenus() {
        submenus.forEach((submenu) => {
            submenu.setAttribute('hidden', '');
        });
        buttons.forEach((btn) => {
            btn.classList.remove('--expanded');
        });

        submenuOpened = false;
    }

    function handleClickOutside(event) {
        const isClickInsideMenu = Array.from(buttons).some(button => button.contains(event.target)) ||
                                  Array.from(submenus).some(submenu => submenu.contains(event.target));
        
        if (!isClickInsideMenu && submenuOpened) {
            closeAllSubmenus();
        }
    }

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', (event) => {
            event.stopPropagation(); 
            if (!btn.classList.contains('--expanded')) {
                closeAllSubmenus();
                btn.classList.add('--expanded');
                btn.nextElementSibling.removeAttribute('hidden');
                submenuOpened = true;
            }
            else {
                closeAllSubmenus();
            }
        });
    });

    document.addEventListener('click', handleClickOutside);
}

export function initMobileMegaMenu() {
    console.log("init mobile mega menu");
    
    const buttons = document.querySelectorAll('.mobile-navigation  button.mega-menu-mobile__link--level-0');
    const submenus = document.querySelectorAll('.mobile-navigation  .mega-menu-mobile__submenu-wrapper--level-0');
    let submenuOpened = false;

    function closeAllSubmenus() {
        submenus.forEach((submenu) => {
            submenu.setAttribute('hidden', '');
        });
        buttons.forEach((btn) => {
            btn.classList.remove('--expanded');
        });

        submenuOpened = false;
    }

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', (event) => {
            event.stopPropagation(); 
            if (!btn.classList.contains('--expanded')) {
                closeAllSubmenus();
                btn.classList.add('--expanded');
                btn.nextElementSibling.removeAttribute('hidden');
                submenuOpened = true;
            }
            else {
                closeAllSubmenus();
            }
        });
    });

}

