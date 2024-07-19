import 'bootstrap/js/dist/util';
import 'bootstrap/js/dist/collapse';
import '../components/cards';

if (module.hot) {
    module.hot.accept('../components/cards', function () {
        console.log('Accepting the updated cards module!');
        // Re-run initialization code for nav module if needed
    });
}