import {
  Directive,
  AfterViewInit,
  Output,
  EventEmitter,
  ElementRef,
  Renderer2,
  OnDestroy,
} from '@angular/core';

/**
 * Directive adding an add icon to the tab list to dynamically add a new tab to `p-tabView` component.
 */
@Directive({
  selector: '[infAddTab]',
  standalone: true,
})
export class AddTabDirective implements AfterViewInit, OnDestroy {
  /**
   * Event emitter for adding a new tab.
   *
   * @event newTabEvent
   * @type {EventEmitter<string>}
   * @memberof AddTabDirective
   */
  @Output() newTabEvent = new EventEmitter<string>();
  /**
   * The function used for event listening.
   */
  listenFunc: Function;

  /**
   * Represents the AddTabDirective class.
   * This directive is used to add a new tab to a tab group.
   */
  constructor(
    public el: ElementRef,
    private rn: Renderer2,
  ) {}

  /**
   * Call function addButtonToNav
   */
  ngAfterViewInit() {
    this.addButtonToNav();
  }

  /**
   * Adds a button to the tab navigation and listen to click event.
   */
  addButtonToNav() {
    const tabNav = this.el.nativeElement.querySelector('.p-tabview-nav');
    const addButton = this.rn.createElement('button') as HTMLButtonElement;
    addButton.innerHTML = '<i class="far fa-plus"></i>';
    addButton.className = 'p-tabview-nav-link p-tabview-nav-link--add';
    tabNav.append(addButton);
    this.listenFunc = this.rn.listen(addButton, 'click', () =>
      this.newTabEvent.emit('new Tab'),
    );
  }

  /**
   * remove event listeners
   */
  ngOnDestroy() {
    this.listenFunc();
  }
}

