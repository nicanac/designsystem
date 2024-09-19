// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

import { initTheme } from './theme.js';
import { initScrollDetect } from './scrolldetect.js';
import { initSelects } from './select.js';
import { initPopevers } from './popover.js';
import { initBreadcrumb } from './breadcrumb.js';

// Create an example popover
initPopevers(); // Initialize popover bootstrap


// Document ready
document.addEventListener('DOMContentLoaded', (event) => {

    initTheme();
    initScrollDetect();
    initSelects();
    initBreadcrumb();

});
