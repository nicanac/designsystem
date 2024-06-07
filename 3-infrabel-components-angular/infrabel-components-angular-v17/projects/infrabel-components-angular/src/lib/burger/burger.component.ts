import { NgClass } from '@angular/common';
import { Component, ElementRef, model } from '@angular/core';

@Component({
  selector: 'inf-burger',
  standalone: true,
  imports: [NgClass],
  templateUrl: './burger.component.html',
  styleUrl: './burger.component.scss',
})
export class BurgerComponent {
  isMobileNavVisible = model(false);
  constructor(public el: ElementRef) {}
  toggleMobile() {
    this.isMobileNavVisible.set(!this.isMobileNavVisible());
  }
}
