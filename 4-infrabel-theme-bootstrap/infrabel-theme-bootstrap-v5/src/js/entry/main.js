// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

import { initTheme } from './theme.js';
import { initSelects } from './select.js';
import { initPopevers } from './popover.js';
import { initBreadcrumb } from './breadcrumb.js';

// Create an example popover
initPopevers(); // Initialize popover bootstrap


// Document ready
document.addEventListener('DOMContentLoaded', (event) => {

    initTheme();   // Initialize the theme logic
    initSelects(); // Initialize the select logic
    initBreadcrumb(); // Initialize the breadcrumb logic

});
