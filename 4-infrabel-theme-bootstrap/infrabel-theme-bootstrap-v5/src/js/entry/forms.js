export function initFormValidation() {
    var forms = document.querySelectorAll('.needs-validation')
    console.log('forms', forms);
    
    Array.prototype.slice.call(forms)
      .forEach(function (form) {
        form.addEventListener('submit', function (event) {
            console.log('submit');
            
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