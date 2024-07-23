import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, catchError } from "rxjs";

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

    constructor() { }

    /**
     * Intercepts HTTP requests and handles errors.
     *
     * @param {HttpRequest<unknown>} request The outgoing HTTP request.
     * @param {HttpHandler} next The next interceptor in the chain, or the backend if no interceptors remain in the chain.
     * @returns {Observable<HttpEvent<unknown>>} The event stream of HTTP response events.
     * @memberof ErrorInterceptor
     */
    intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

        return next.handle(request).pipe(
            catchError((err: HttpErrorResponse) => { throw err }
            ));
    }
}