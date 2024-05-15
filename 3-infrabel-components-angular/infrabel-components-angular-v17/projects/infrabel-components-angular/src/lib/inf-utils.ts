import { inject, DestroyRef, Renderer2 } from '@angular/core';
import { fromEvent, Subject, take, takeUntil } from 'rxjs';

export class InfUtils {
  public static destroy() {
    const subject = new Subject();
    inject(DestroyRef).onDestroy(() => {
      subject.next(true);
      subject.complete();
    });

    return <T>() => takeUntil<T>(subject.asObservable());
  }

  public static getViewport(window: Window): any {
    const win = window,
      d = win.document,
      e = d.documentElement,
      g = d.getElementsByTagName('body')[0],
      w = win.innerWidth || e.clientWidth || g.clientWidth,
      h = win.innerHeight || e.clientHeight || g.clientHeight;

    return { width: w, height: h };
  }

  public static isDate(input: any) {
    return Object.prototype.toString.call(input) === '[object Date]';
  }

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

  public static isNotEmpty(value: any) {
    return !this.isEmpty(value);
  }

  public static handleInputFocus(document: Document, renderer: Renderer2) {
    let clickFired = false;
    const destroy$ = this.destroy();

    const handleDropdown = () => {
      setTimeout(() => {
        const focused = document.querySelector('.p-dropdown-item.p-focus');
        if (!focused) return;
        renderer.addClass(focused, 'is-focused');
        fromEvent(document, 'keydown')
          .pipe(take(1))
          .subscribe((e: KeyboardEvent) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp')
              renderer.removeClass(focused, 'is-focused');
          });
      }, 150);
    };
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
          if (focused.role === 'combobox') {
            handleDropdown();
          } else {
            handleInputs(focused);
          }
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
