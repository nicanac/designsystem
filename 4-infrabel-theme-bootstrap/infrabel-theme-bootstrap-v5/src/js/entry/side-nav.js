import '../components/side-nav.js';
import '../../scss/components/_side-nav.scss';
if (module.hot) {
    module.hot.accept('../components/side-nav', function () {
        console.log('Accepting the updated side-nav module!');
        // Re-run initialization code for side-nav module if needed
    });
}
