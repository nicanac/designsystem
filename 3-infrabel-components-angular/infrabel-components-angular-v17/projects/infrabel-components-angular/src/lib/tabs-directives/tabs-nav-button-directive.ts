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
      '.p-tabview-nav',
    );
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
