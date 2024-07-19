import { bootstrap } from 'bootstrap';

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.custom-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Example behavior: Toggle active class
            navLinks.forEach(lnk => lnk.classList.remove('active'));
            event.target.classList.add('active');
        });
    });
});
