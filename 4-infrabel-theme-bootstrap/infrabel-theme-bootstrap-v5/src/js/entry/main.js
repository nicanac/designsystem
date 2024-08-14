// Import our custom CSS
import '../../scss/styles.scss';
import '../../scss/demo.scss';

// Import only the Bootstrap components we need
import { boostrap } from 'bootstrap';

console.log('test main');

// Create an example popover
document.querySelectorAll('[data-bs-toggle="popover"]')
    .forEach(popover => {
        new Popover(popover)
    })
