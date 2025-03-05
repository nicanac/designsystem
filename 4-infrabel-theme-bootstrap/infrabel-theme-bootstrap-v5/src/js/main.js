// Import our custom CSS
import '../scss/styles.scss';
import '../scss/demo.scss';

import { initTheme } from './entry/theme.js';
import { initScrollDetect } from './entry/scrolldetect.js';
import { initCustomSelects } from './entry/select.js';
import { initPopevers } from './entry/popover.js';
import { initBreadcrumb } from './entry/breadcrumb.js';
import { initTooltips } from './entry/tooltip.js';
import { initDropdowns } from './entry/dropdown.js';
import { initCounters } from './entry/counter.js';
import { initMobilemenu, initMegaMenu, initMobileMegaMenu } from './entry/menu.js';
import { initSidemenu } from './entry/sidemenu.js';
import { initTristateCheckboxes } from './entry/tristate-checkbox.js';
import { initFormValidation, initInputFocusWithin } from './entry/forms.js';
import { initAutocompletes } from './entry/autocomplete.js';
import { initCarouselSlider } from './entry/carouselslider.js';

if (module.hot) {
    module.hot.accept();
}

initPopevers();
initTheme();

document.addEventListener('DOMContentLoaded', (event) => {
    
    initScrollDetect();
    initCustomSelects();
    initBreadcrumb();
    initTooltips();
    initDropdowns();
    initCounters();
    initMobilemenu();
    initMegaMenu();
    initMobileMegaMenu();
    initSidemenu();
    initTristateCheckboxes();
    initInputFocusWithin();
    initFormValidation();
    initAutocompletes();
    initCarouselSlider();
});


