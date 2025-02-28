// Import our custom CSS
import '../scss/styles.scss';
import '../scss/demo.scss';

import { initTheme } from './entry/theme.js';
import { initScrollDetect } from './entry/scrolldetect.js';
import { initSelects } from './entry/select.js';
import { initPopevers } from './entry/popover.js';
import { initBreadcrumb } from './entry/breadcrumb.js';
import { initTooltips } from './entry/tooltip.js';
import { initDropdowns } from './entry/dropdown.js';
import { initCounters } from './entry/counter.js';
import { initMobilemenu, initMegaMenu, initMobileMegaMenu } from './entry/menu.js';
import { initSidemenu } from './entry/sidemenu.js';
import { initTristateCheckboxes } from './entry/tristate-checkbox.js';
import { initTables } from './entry/table.js';
import { initToaster } from './entry/toaster.js';

if (module.hot) {
    module.hot.accept();
}

initPopevers();
initTheme();

document.addEventListener('DOMContentLoaded', (event) => {

    initScrollDetect();
    initSelects();
    initBreadcrumb();
    initTooltips();
    initDropdowns();
    initCounters();
    initMobilemenu();
    initMegaMenu();
    initMobileMegaMenu();
    initSidemenu();
    initTristateCheckboxes();
    initTables();
    initToaster({
        colors: {
            success: {
                background: '#2c3e50',
                border: '#3498db',
                text: '#ecf0f1',
            },
            info: {
                background: '#2c3e50',
                border: '#3498db',
                text: '#ecf0f1',
            },
            warning: {
                background: '#2c3e50',
                border: '#f39c12',
                text: '#ecf0f1',
            },
            error: {
                background: '#2c3e50',
                border: '#e74c3c',
                text: '#ecf0f1',
            },
        },
        progressCircleColor: {
            bg: 'rgba(255, 255, 255, 0.2)',
            fg: 'rgba(255, 255, 255, 0.8)',
        },
    });
});


