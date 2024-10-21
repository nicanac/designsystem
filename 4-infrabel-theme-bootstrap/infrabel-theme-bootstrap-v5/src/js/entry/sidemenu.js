// sidemenu.js

export function initSidemenu() {
    const sideNavigation = document.getElementById('sideNavigation');
    const toggler = document.getElementById('sideNavigationToggle');
    const logo = sideNavigation.querySelector('.appname-logo');
    const sideMenuMask = sideNavigation.querySelector('.side-menu__mask');

    const submenus = document.querySelectorAll('[data-js="submenuTrigger"]');

    // Appliquer l'état du menu à partir du localStorage
    const isCollapsed = localStorage.getItem('sideNavigationCollapsed') === 'true';

    if (isCollapsed) {
        sideNavigation.classList.add('--collapsed');
        logo.classList.add('appname-logo--acro');
    } else {
        sideNavigation.classList.remove('--collapsed');
        logo.classList.remove('appname-logo--acro');
    }

    if (toggler) {
        toggler.addEventListener('click', () => {
            sideNavigation.classList.toggle('--collapsed');

            if (sideNavigation.classList.contains('--collapsed')) {
                logo.classList.add('appname-logo--acro');
                localStorage.setItem('sideNavigationCollapsed', 'true');
            } else {
                logo.classList.remove('appname-logo--acro');
                localStorage.setItem('sideNavigationCollapsed', 'false');
            }
        });
    }

    sideMenuMask.addEventListener('click', () => {
        sideNavigation.classList.add('--collapsed');
        logo.classList.add('appname-logo--acro');
        localStorage.setItem('sideNavigationCollapsed', 'true');
    });


    submenus.forEach(submenuTrigger => {
        submenuTrigger.addEventListener('click', () => {
            const nextDropdown = submenuTrigger.nextElementSibling;

            if (nextDropdown && nextDropdown.classList.contains('side-menu__submenu-wrapper')) {
                const toggle = nextDropdown.hidden;
                nextDropdown.hidden = !toggle;

                submenuTrigger.setAttribute('aria-expanded', toggle);
                submenuTrigger.classList.toggle('--expanded');
            }

        });
    });

}
