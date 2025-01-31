import { ErrorHandler, Injectable } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';

/**
 * A global error handler service for Angular applications.
 * It navigates to a specific route when an error occurs and logs the error to the console.
 */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  /**
   * Global error handler class.
   */
  constructor(private router: Router) {}

  /**
   * Handles the error by navigating to the error route and logging the error to the console.
   *
   * @param error - The error that occurred.
   */
  handleError(error: any) {
    const navigationExtras: NavigationExtras = { state: { error: error } };
    this.router.navigate(['/error'], navigationExtras);
    console.error('Error from global error handler', error);
  }
}
