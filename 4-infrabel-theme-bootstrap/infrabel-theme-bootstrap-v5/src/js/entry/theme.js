// theme.js

export function initTheme() {
    const htmlElement = document.documentElement;
    const currentTheme = localStorage.getItem('bsTheme') || 'dark';
    htmlElement.setAttribute('data-bs-theme', currentTheme);
    
    const switchElements = document.querySelectorAll('#themeSwitch');
    
    switchElements.forEach(switchElement => {
        if (switchElement) {
            switchElement.checked = currentTheme === 'dark';
    
            switchElement.addEventListener('change', function (e) {
                if (this.checked) {
                    htmlElement.setAttribute('data-bs-theme', 'dark');
                    localStorage.setItem('bsTheme', 'dark');
                    switchElements.forEach(switchElement => switchElement.checked = true);
                    e.stopPropagation;
                } else {
                    htmlElement.setAttribute('data-bs-theme', 'light');
                    localStorage.setItem('bsTheme', 'light');
                    switchElements.forEach(switchElement => switchElement.checked = false);
                    e.stopPropagation;

                }
            });
        }
    });
}
