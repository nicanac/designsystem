// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

import { initTheme } from './theme.js';
import { initScrollDetect } from './scrolldetect.js';
import { initSelects } from './select.js';
import { initPopevers } from './popover.js';
import { initBreadcrumb } from './breadcrumb.js';
import { initTooltips } from './tooltip.js';

// Create an example popover
initPopevers(); // Initialize popover bootstrap


// Document ready
initTheme();

document.addEventListener('DOMContentLoaded', (event) => {

    initScrollDetect();
    initSelects();
    initBreadcrumb();
    initTooltips();

});
