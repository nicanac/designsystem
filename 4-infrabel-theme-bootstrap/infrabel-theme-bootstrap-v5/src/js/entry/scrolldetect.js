export function initScrollDetect () {
        const elements = document.querySelectorAll('[data-js="scrolldetect"]');
        console.log(elements);
      
        elements.forEach(element => {
          const scrollDirection = element.getAttribute('data-scroll-direction');
          
          // Fonction pour vérifier si l'élément est scrollable
          function isScrollable() {
            if (scrollDirection === 'x') {
              return element.scrollWidth > element.clientWidth;
            } else {
              return element.scrollHeight > element.clientHeight;
            }
          }
      
          // Ajouter ou retirer la classe "scrollable"
          function checkScrollable() {
            console.log(element.scrollWidth, element.clientWidth, isScrollable());
            
            if (isScrollable()) {
              if (scrollDirection === 'x') {
                element.classList.add('--scrollable-x');
              } else {
                element.classList.add('--scrollable-y');
              }
            } else {
              element.classList.remove('--scrollable-x');
              element.classList.remove('--scrollable-y');
              element.classList.remove('--scrolling-x');
              element.classList.remove('--scrolling-y');
              element.classList.remove('--scrolling-x-start');
              element.classList.remove('--scrolling-x-end');
              element.classList.remove('--scrolling-y-start');
              element.classList.remove('--scrolling-y-end');
            }
          }
      
          // Vérifier si le scroll est au début ou à la fin
          function checkScrollPosition() {
            if (scrollDirection === 'x') {
              if (element.scrollLeft === 0) {
                element.classList.add('--scrolling-x-start');
              } else {
                element.classList.remove('--scrolling-x-start');
              }

              if (element.scrollLeft > 0) {
                element.classList.add('--scrolling-x');
              } else {
                element.classList.remove('--scrolling-x');
              }

              if (element.scrollLeft + element.clientWidth >= element.scrollWidth -2) {
                element.classList.add('--scrolling-x-end');
              } else {
                element.classList.remove('--scrolling-x-end');
              }

            } else {

              if (element.scrollTop === 0) {
                element.classList.add('--scrolling-y-start');
              } else {
                element.classList.remove('--scrolling-y-start');
              }  
              
              if (element.scrollTop > 0) {
                element.classList.add('--scrolling-y');
              } else {
                element.classList.remove('--scrolling-y');
              }
      
              if (element.scrollTop + element.clientHeight >= element.scrollHeight -2) {
                element.classList.add('--scrolling-y-end');
              } else {
                element.classList.remove('--scrolling-y-end');
              }
            }
          }
      
          // Événement de défilement
          function onScroll() {
            // element.classList.add('scrolling');
            checkScrollPosition();
            
            // Attendre un peu avant de retirer la classe "scrolling" (200ms)
            // clearTimeout(element.scrollTimeout);
            // element.scrollTimeout = setTimeout(() => {
            //   element.classList.remove('scrolling');
            // }, 200);
          }
      
          // Initialisation
          checkScrollable();

          if (isScrollable()) {
            checkScrollPosition();
          } 
      
          // Écoute les événements de défilement
          element.addEventListener('scroll', onScroll);
      
          // Vérifie si l'élément devient scrollable lorsqu'il est redimensionné
          window.addEventListener('resize', checkScrollable);
        });
}