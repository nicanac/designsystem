import { inject, DestroyRef, Renderer2 } from '@angular/core';
import { fromEvent, Subject, take, takeUntil } from 'rxjs';

/**
 * Utility class for common operations.
 */
export class InfUtils {
  /**
   * Destroys the component and completes the subject when the component is destroyed. Allows to automatically unsubscribe from observables when component is destroyed
   * @returns A function that takes an observable and returns a new observable that completes when the component is destroyed.
   * @example
   *  destroy$ = InfUtils.destroy();
   *  fromEvent(this.inputEl, 'blur')
   *    .pipe(take(1), this.destroy$())
   *    .subscribe(() => {
   *       ...
   *     });
   * this._host.visibleChange
   *   .pipe(this.destroy$())
   *   .subscribe((visible: boolean) => {
   *       ...
   *     });
   */
  public static destroy() {
    const subject = new Subject();
    inject(DestroyRef).onDestroy(() => {
      subject.next(true);
      subject.complete();
    });

    return <T>() => takeUntil<T>(subject.asObservable());
  }

  /**
   * Retrieves the dimensions of the viewport.
   * @param window - The window object.
   * @returns An object containing the width and height of the viewport.
   */
  public static getViewport(window: Window): any {
    const win = window,
      d = win.document,
      e = d.documentElement,
      g = d.getElementsByTagName('body')[0],
      w = win.innerWidth || e.clientWidth || g.clientWidth,
      h = win.innerHeight || e.clientHeight || g.clientHeight;

    return { width: w, height: h };
  }

  /**
   * Checks if the input is a valid Date object.
   *
   * @param input - The value to be checked.
   * @returns Returns `true` if the input is a Date object, otherwise `false`.
   */
  public static isDate(input: any) {
    return Object.prototype.toString.call(input) === '[object Date]';
  }

  /**
   * Checks if a value is empty.
   * @param value - The value to check.
   * @returns `true` if the value is empty, `false` otherwise.
   */
  public static isEmpty(value: any) {
    return (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0) ||
      (!this.isDate(value) &&
        typeof value === 'object' &&
        Object.keys(value).length === 0)
    );
  }

  /**
   * Checks if a value is not empty.
   * @param value - The value to check.
   * @returns `true` if the value is not empty, `false` otherwise.
   */
  public static isNotEmpty(value: any) {
    return !this.isEmpty(value);
  }

  /**
   * Handles the focus event on input elements.
   * Adds the 'is-focused' class to the focused element and removes it on blur, to apply some styles. Should be used in app.component.ts (required)
   *
   * @param document - The document object.
   * @param renderer - The renderer object.
   */
  public static handleInputFocus(document: Document, renderer: Renderer2) {
    let clickFired = false;
    const destroy$ = this.destroy();

    const handleInputs = (focused: HTMLElement) => {
      renderer.addClass(focused, 'is-focused');
      fromEvent(focused, 'blur')
        .pipe(take(1))
        .subscribe(() => {
          renderer.removeClass(focused, 'is-focused');
        });
    };

    fromEvent(document, 'mousedown')
      .pipe(destroy$())
      .subscribe(() => {
        clickFired = true;
      });

    fromEvent(document, 'focusin')
      .pipe(destroy$())
      .subscribe((e: PointerEvent) => {
        if (clickFired) {
          const focused = <HTMLElement>e.target;
          handleInputs(focused);
          clickFired = false;
        }
      });

    fromEvent(document, 'click')
      .pipe(destroy$())
      .subscribe(() => {
        clickFired = false;
      });
  }
}
