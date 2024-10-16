
function adjustValue(input, increment, btnUp, btnDown) {
    const step = parseFloat(input.step) || 1;
    const min = parseFloat(input.min) ;
    const max = parseFloat(input.max);
    let value = parseFloat(input.value) || 0;
  
    value += increment ? step : -step;
    
    if (value > max) value = max;
    if (value < min) value = min;

    input.value = value;

    if(increment) {
        btnDown.disabled = false;

        if(value == max) {
            btnUp.disabled = true;
        }    
    }
    
    if(!increment) {
        btnUp.disabled = false;

        if(value == min) {
            btnDown.disabled = true;
        } 
    }
  }
  
  function initCounter(counterElement) {
    const input = counterElement.querySelector('input[type="number"]');
    const btnUp = counterElement.querySelector('.form-counter-button--up');
    const btnDown = counterElement.querySelector('.form-counter-button--down');
   
    const min = parseFloat(input.min) ;
    const max = parseFloat(input.max);
    let value = parseFloat(input.value) || 0;

    if(value == max) {
        btnUp.disabled = true;
    }
    if(value == min) {
        btnDown.disabled = true;
    }


    btnUp.addEventListener('click', () => {
      adjustValue(input, true, btnUp, btnDown)
    });
  
    btnDown.addEventListener('click', () => {
      adjustValue(input, false, btnUp, btnDown);
    });
  }


  export function initCounters() {
      document.querySelectorAll('.form-counter').forEach(initCounter);
  }