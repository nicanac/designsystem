import 'bootstrap/js/dist/util';
import 'bootstrap/js/dist/collapse';
import '../components/buttons';

console.log('test buttons');

if (module.hot) {
    module.hot.accept('../components/buttons', function() {
        console.log('Accepting the updated buttons module!');
        // Re-run initialization code for nav module if needed
    });
}