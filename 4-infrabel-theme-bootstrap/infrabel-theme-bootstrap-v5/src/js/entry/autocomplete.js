 function initAutocomplete(input) {
    const dropdown = input.parentElement.querySelector('.form-autocomplete-dropdown');
    if(!dropdown) return;
    
    const list = dropdown.querySelector('.form-autocomplete-list');
    if(!list) return;

    const items = dropdown.querySelectorAll('.form-autocomplete-item');
    const data = Array.from(items).map(item => item.textContent);
    if(!data) return;
    
    let inputValue = '';

    input.addEventListener('input', () => {
        
        // Find matchings
        inputValue = input.value.toLowerCase();
        const matchingIndexes = data
            .map((item, index) => item.toLowerCase().includes(inputValue) ? index : -1)
            .filter(index => index !== -1);

        // Toggle dropdown
        if(!matchingIndexes.length) {
            dropdown.classList.remove('show');
            return;
        }
        else {
            dropdown.classList.add('show');
        }
        
        // Highlight Results
        items.forEach((item, index) => {
            item.style.display = matchingIndexes.includes(index) ? '' : 'none';
            if(inputValue.length > 0) {
                
                const safeInputValue = inputValue.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'); //secure special characters
                item.innerHTML = item.textContent.replace(new RegExp(`(${safeInputValue})`, 'gi'), `<strong>$1</strong>`);        
            }
        });
        
    });

    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            input.value = data[index];
            dropdown.classList.remove('show');
            input.focus();
        });
    });
    
}
 
 export function initAutocompletes() {
      document.querySelectorAll('.form-autocomplete').forEach(initAutocomplete);
  }