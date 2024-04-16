import {inject, DestroyRef, Renderer2, HostListener} from '@angular/core';
import {fromEvent, Subject, take, takeUntil} from 'rxjs';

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

  public static handleInputFocus(document: Document, renderer: Renderer2){
    fromEvent(document, 'mousedown').pipe().subscribe((e: PointerEvent) => {
      let target = <HTMLDivElement>e.target;
      if (
         (target.tagName === 'INPUT' && target.getAttribute('type')=== 'text')
      || (target.tagName === 'INPUT' && target.getAttribute('type')=== 'checkbox')
      || target.classList.contains('p-radiobutton-box')
      || target.tagName === 'TEXTAREA'
      || target.classList.contains('p-inputswitch-slider')
      || target.parentElement?.tagName === 'CHECKICON'
      || target.classList.contains('p-checkbox-box')
      || target.classList.contains('p-checkbox-label')
      || target.classList.contains('p-checkbox-icon')
      ){
        target.classList.add('using-mouse');
        fromEvent(target, 'blur').pipe(take(1)).subscribe(() => {
          target.classList.remove('using-mouse');
        })
      }
    })
  }

}
