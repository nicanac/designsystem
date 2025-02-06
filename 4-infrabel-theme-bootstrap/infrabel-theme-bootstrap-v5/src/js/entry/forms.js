export function initFormValidation() {
    const forms = document.querySelectorAll('.needs-validation')
    
    forms.forEach(function (form) {
        form.addEventListener('submit', function (event) {
            
          if (!form.checkValidity()) {
            event.preventDefault()
            event.stopPropagation()
          }
  
          form.classList.add('was-validated')
        }, false)
        
        form.querySelector('button[type="reset"]')?.addEventListener('click', function() {
            form.classList.remove('was-validated');
        });
      })
}


export function initInputFocusWithin() {
  const inputs = document.querySelectorAll('input, textarea');
  inputs?.forEach(input => {
    input.addEventListener('mousedown', () => {
      input.classList.add('is-focused');
    });
  
    input.addEventListener('touchstart', () => {
      input.classList.add('is-focused');
    });
  
    input.addEventListener('blur', () => {
      input.classList.remove('is-focused');
    });
  });
}