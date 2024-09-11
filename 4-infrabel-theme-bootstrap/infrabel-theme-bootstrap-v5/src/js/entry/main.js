// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

// Import only the Bootstrap components we need
import { boostrap } from 'bootstrap';

import { initTheme } from './theme.js';
import { initSelects } from './select.js';
import { initPopevers } from './popover.js';

// Create an example popover
initPopevers(); // Initialize popover bootstrap


// Document ready
document.addEventListener('DOMContentLoaded', (event) => {

    initTheme();   // Initialize the theme logic
    initSelects(); // Initialize the select logic

});
