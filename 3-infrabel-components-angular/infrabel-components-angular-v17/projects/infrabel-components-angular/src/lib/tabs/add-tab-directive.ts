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
 * Directive adding an add icon to the tab list to dynamically add a new tab
 */
@Directive({
  selector: '[infAddTab]',
  standalone: true,
})
export class AddTabDirective implements AfterViewInit, OnDestroy {
  @Output() newTabEvent = new EventEmitter<string>();
  listenFunc: Function;

  constructor(
    public el: ElementRef,
    private rn: Renderer2,
  ) {}

  ngAfterViewInit() {
    this.addButtonToNav();
  }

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

  ngOnDestroy() {
    this.listenFunc();
  }
}

