import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
  HttpInterceptorFn,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

/**
 * An HTTP interceptor for handling errors in Angular applications.
 *
 * @Injectable()
 * @export
 * @class ErrorInterceptor
 * @implements {HttpInterceptor}
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  /**
   * Intercepts HTTP requests and handles errors.
   *
   * @param {HttpRequest<unknown>} request The outgoing HTTP request.
   * @param {HttpHandler} next The next interceptor in the chain, or the backend if no interceptors remain in the chain.
   * @returns {Observable<HttpEvent<unknown>>} The event stream of HTTP response events.
   * @memberof ErrorInterceptor
    * @example
 * ```typescript
 * import { provideHttpClient, withInterceptors } from '@angular/common/http';
 *
 * @NgModule({
 *   providers: [
 *     { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
 *   ],
 * })
 * export class AppModule { }
 * ```
 */
  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        // Handle the error here, for example, logging or displaying a message to the user.
        throw err;
      }),
    );
  }
}
/**
 * A custom HTTP interceptor function designed to handle errors in Angular HTTP requests.
 * This interceptor catches any errors that occur during the request and alerts the user.
 *
 * @param request - The outgoing HTTP request.
 * @param next - The next interceptor in the chain.
 * @returns - An Observable that either continues with the next interceptor or terminates with an error.
 *
 * @example
 * ```typescript
 * import { provideHttpClient, withInterceptors } from '@angular/common/http';
 *
 * @NgModule({
 *   providers: [
 *     provideHttpClient(withInterceptors([errorInterceptorFn])),
 *   ],
 * })
 * export class AppModule { }
 * ```
 */
export const errorInterceptorFn: HttpInterceptorFn = (request, next) => {
  return next(request).pipe(
    catchError((err) => {
      return throwError(() => err);
    })
  );
};
