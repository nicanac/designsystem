import { ErrorHandler, Injectable } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';


@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
    constructor(
        private router: Router
    ) { }

    handleError(error: any) {
        const navigationExtras: NavigationExtras = { state: { error: error } };
        this.router.navigate(["/error"], navigationExtras);
        console.error('Error from global error handler', error);
    }
}
