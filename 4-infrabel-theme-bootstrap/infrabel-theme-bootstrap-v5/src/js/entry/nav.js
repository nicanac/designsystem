import 'bootstrap/js/dist/util';
import 'bootstrap/js/dist/collapse';
import '../components/nav';
import '../../scss/components/_nav.scss';


if (module.hot) {
    module.hot.accept('../components/nav', function () {
        console.log('Accepting the updated nav module!');
        // Re-run initialization code for nav module if needed
    });
}
