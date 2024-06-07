import {
  ElementRef,
  Inject,
  Injectable,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { InfMenuItem } from './models';
import { BehaviorSubject, Subscription, debounceTime, fromEvent } from 'rxjs';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Injectable()
export class MenuState {
  toggle$ = new BehaviorSubject(null);
  private outsideClickListener: Subscription;
  private resizeListener: Subscription;
  constructor(
    @Inject(DOCUMENT) protected document: Document,
    @Inject(PLATFORM_ID) protected platformId: any,
    protected renderer: Renderer2,
  ) {}
  processItems(items: InfMenuItem[], level = 0, parent: any = {}) {
    return items.map((menuItem) => {
      menuItem.id = menuItem.id || Math.random().toString(36).substring(2);
      menuItem.parent = parent;
      menuItem.level = level;
      if (menuItem.items) {
        menuItem.items = this.processItems(menuItem.items, level + 1, menuItem);
      }
      return menuItem;
    });
  }

  bindOutsideClickListener(el: ElementRef, trigger?: HTMLElement) {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.outsideClickListener) {
        this.outsideClickListener = fromEvent(
          this.document,
          'click',
          (event: PointerEvent) => {
            const isNotInContainer = this.getClickedIsNotInContainer(
              event,
              el,
              trigger,
            );
            if (isNotInContainer) {
              this.toggle$.next(event);
            }
          },
        ).subscribe();
      }
    }
  }

  unbindOutsideClickListener() {
    if (this.outsideClickListener) {
      this.outsideClickListener.unsubscribe();
      this.outsideClickListener = null;
    }
  }

  bindResizeListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.resizeListener) {
        this.resizeListener = fromEvent(this.document.defaultView, 'resize')
          .pipe(debounceTime(300))
          .subscribe((event: Event) => {
            this.toggle$.next(event);
          });
      }
    }
  }

  unbindResizeListener() {
    if (this.resizeListener) {
      this.resizeListener.unsubscribe();
      this.resizeListener = null;
    }
  }

  private getClickedIsNotInContainer(
    event: PointerEvent,
    el: ElementRef,
    trigger?: HTMLElement,
  ) {
    const target = <HTMLElement>event.target;
    return (
      el.nativeElement !== target &&
      !el.nativeElement.contains(target) &&
      !target.closest('.js-overlay') &&
      (trigger ? trigger !== target && !trigger.contains(target) : true)
    );
  }
}
