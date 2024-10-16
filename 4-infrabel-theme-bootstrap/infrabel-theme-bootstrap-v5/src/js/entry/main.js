// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

import { initTheme } from './theme.js';
import { initScrollDetect } from './scrolldetect.js';
import { initSelects } from './select.js';
import { initPopevers } from './popover.js';
import { initBreadcrumb } from './breadcrumb.js';
import { initTooltips } from './tooltip.js';
import { initDropdowns } from './dropdown.js';
import { initCounters } from './counter.js';


initPopevers();
initTheme();

document.addEventListener('DOMContentLoaded', (event) => {

    initScrollDetect();
    initSelects();
    initBreadcrumb();
    initTooltips();
    initDropdowns();
    initCounters();

});
