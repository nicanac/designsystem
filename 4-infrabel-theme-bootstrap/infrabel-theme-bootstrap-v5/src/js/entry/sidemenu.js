// sidemenu.js

export function initSidemenu() {
    const sideNavigation = document.getElementById('sideNavigation');
    if(!sideNavigation) return;
   
    const toggler = document.getElementById('sideNavigationToggle');
    const logo = sideNavigation?.querySelector('.appname-logo');
    const sideMenuMask = sideNavigation?.querySelector('.side-menu__mask');
    const submenus = document.querySelectorAll('[data-js="submenuTrigger"]');
    const inputButtons = document.querySelectorAll('.input .form-control');

    const localstorageCollapsed = localStorage.getItem('sideNavigationCollapsed') === 'true';

    const toggleNavigation = (collapse) => {
        sideNavigation.classList.toggle('--collapsed', collapse);
        logo.classList.toggle('appname-logo--acro', collapse);
        localStorage.setItem('sideNavigationCollapsed', String(collapse));
        toggler.setAttribute('aria-expanded', String(!collapse));

        submenus.forEach(submenuTrigger => {
            submenuTrigger.setAttribute('aria-expanded', 'false');
            submenuTrigger.classList.remove('--expanded');
            
            const nextDropdown = submenuTrigger.nextElementSibling;
            nextDropdown.hidden = true;
        });
    };

    const collapseNavigation = () => toggleNavigation(true);
    const extendNavigation = () => toggleNavigation(false);

    if (localstorageCollapsed) {
        collapseNavigation()
    } else {
        extendNavigation()
    }

    if (toggler) {
        toggler.addEventListener('click', () => {
            if (sideNavigation.classList.contains('--collapsed')) {
                extendNavigation();
            } else {
                collapseNavigation();
            }
        });
    }

    sideMenuMask.addEventListener('click', () => {
        collapseNavigation();
    });

    inputButtons.forEach(inputButton => {
        inputButton.addEventListener('click', () => {
            if (sideNavigation.classList.contains('--collapsed')) {
                extendNavigation();
            }
        });
    });


    submenus.forEach(submenuTrigger => {
        submenuTrigger.addEventListener('click', () => {
            const nextDropdown = submenuTrigger.nextElementSibling;

            if (nextDropdown && nextDropdown.classList.contains('side-menu__submenu-wrapper')) {
                const toggle = nextDropdown.hidden;
                nextDropdown.hidden = !toggle;

                submenuTrigger.setAttribute('aria-expanded', toggle);
                if(toggle) {
                    submenuTrigger.classList.add('--expanded');
                }
                else {
                    submenuTrigger.classList.remove('--expanded');
                }
            }

        });
    });

}
