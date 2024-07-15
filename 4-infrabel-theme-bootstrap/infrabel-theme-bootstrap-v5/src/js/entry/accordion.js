import 'bootstrap/js/dist/util';
import 'bootstrap/js/dist/collapse';
import '../components/accordion';

if (module.hot) {
    module.hot.accept('../components/accordion', function () {
        console.log('Accepting the updated accordion module!');
        // Re-run initialization code for nav module if needed
    });
}