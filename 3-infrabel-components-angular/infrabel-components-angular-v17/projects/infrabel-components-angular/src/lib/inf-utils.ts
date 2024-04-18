import { inject, DestroyRef, Renderer2 } from '@angular/core';
import { fromEvent, Subject, takeUntil } from 'rxjs';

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

  public static handleInputFocus(document: Document, renderer: Renderer2) {
    let focusedElement: HTMLDivElement | null = null;
    let focusFired = false;
    let clickFired = false;

    const checkEvents = () => {
      if (focusFired && clickFired) {
        renderer.addClass(focusedElement, 'is-focused');
        focusFired = false;
        clickFired = false;
        fromEvent(focusedElement, 'blur')
          .pipe()
          .subscribe(() => {
            renderer.removeClass(focusedElement, 'is-focused');
          });
      }
    };

    fromEvent(document, 'mousedown')
      .pipe()
      .subscribe(() => {
        clickFired = true;
      });

    fromEvent(document, 'focusin')
      .pipe()
      .subscribe((e: PointerEvent) => {
        if (clickFired) {
          focusedElement = e.target as HTMLDivElement;
          focusFired = true;
          checkEvents();
        }
      });

    fromEvent(document, 'mouseup')
      .pipe()
      .subscribe(() => {
        clickFired = false;
      });
  }
}
