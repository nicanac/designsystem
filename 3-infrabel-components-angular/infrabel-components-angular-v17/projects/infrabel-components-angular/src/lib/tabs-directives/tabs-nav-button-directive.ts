import {
  Directive,
  AfterViewInit,
  Output,
  EventEmitter,
  ElementRef,
  Renderer2,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[infAddTab]',
  standalone: true,
})
export class DynamicTabDirective implements AfterViewInit, OnDestroy {
  @Output() newTabEvent = new EventEmitter<string>();
  listenFunc: Function;

  constructor(
    private el: ElementRef,
    private rn: Renderer2,
  ) {}

  ngAfterViewInit() {
    this.addButtonToNav();
  }

  addButtonToNav() {
    const tabNav = this.el.nativeElement.querySelector(
      '.p-tabview-nav-container',
    );
    const addButtonWrapper = this.rn.createElement('div');
    const addButton = this.rn.createElement('button');
    const icon = this.rn.createElement('i');
    icon.className = 'p-button-icon far fa-plus';
    addButton.append(icon);
    addButtonWrapper.className = 'p-tabview-add-container';
    addButton.className = 'p-button p-button-icon-only p-button-text p-tabview-add';
    addButtonWrapper.append(addButton);
    tabNav.append(addButtonWrapper);
    this.listenFunc = this.rn.listen(addButton, 'click', () =>
      this.newTabEvent.emit('new Tab'),
    );
  }

  ngOnDestroy() {
    this.listenFunc();
  }
}
