// Import our custom CSS
import '../scss/styles.scss';

// Import only the Bootstrap components we need
import { Popover } from 'bootstrap';
import { Modal } from 'bootstrap';

console.log('main test');

// // Create an example popover
document.querySelectorAll('[data-bs-toggle="modal"]')
  .forEach(modal => {
    new Modal(modal)
  })
