import { ElementRef, Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { InfMenuItem } from './models';
import { BehaviorSubject, Subscription, debounceTime, fromEvent } from 'rxjs';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/**
 * Represents the state of the menu.
 */
@Injectable()
export class MenuState {
  /**
   * Represents the toggle behavior of the menu state.
   */
  toggle$ = new BehaviorSubject(null);
  /**
   * Subscription for the outside click listener.
   */
  private outsideClickListener: Subscription;
  /**
   * Subscription for the resize event listener.
   */
  private resizeListener: Subscription;
  constructor(
    @Inject(DOCUMENT) protected document: Document,
    @Inject(PLATFORM_ID) protected platformId: any,
  ) {}

  /**
   * Processes the menu items recursively and adds necessary properties.
   * @param items - The menu items to process.
   * @param level - The level of the menu items.
   * @param parent - The parent menu item.
   * @returns The processed menu items.
   */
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

  /**
   * Binds an outside click listener to the specified element.
   * @param el - The element to bind the listener to.
   * @param trigger - The trigger element.
   */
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

  /**
   * Unbinds the outside click listener.
   */
  unbindOutsideClickListener() {
    if (this.outsideClickListener) {
      this.outsideClickListener.unsubscribe();
      this.outsideClickListener = null;
    }
  }

  /**
   * Binds a resize listener to the window.
   */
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

  /**
   * Unbinds the resize listener.
   */
  unbindResizeListener() {
    if (this.resizeListener) {
      this.resizeListener.unsubscribe();
      this.resizeListener = null;
    }
  }

  /**
   * Checks if the clicked element is not within the container element.
   * @param event - The pointer event object.
   * @param el - The ElementRef of the container element.
   * @param trigger - Optional. The HTMLElement trigger element.
   * @returns A boolean indicating whether the clicked element is not within the container element.
   */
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
