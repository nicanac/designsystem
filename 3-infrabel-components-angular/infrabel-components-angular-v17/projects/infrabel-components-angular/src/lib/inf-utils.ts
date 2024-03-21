import { inject, DestroyRef } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';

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
}
