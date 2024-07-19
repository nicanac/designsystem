import { NgClass } from '@angular/common';
import { Component, ElementRef, model } from '@angular/core';

/**
 * Represents the BurgerComponent class.
 * This component is responsible for managing the visibility of the mobile navigation menu.
 */
@Component({
  selector: 'inf-burger',
  standalone: true,
  imports: [NgClass],
  templateUrl: './burger.component.html',
  styleUrl: './burger.component.scss',
})
export class BurgerComponent {
  /**
   * Represents the visibility of the mobile navigation menu.
   */
  isMobileNavVisible = model(false);

  /**
   * Creates an instance of BurgerComponent.
   * @param el - The ElementRef instance.
   */
  constructor(public el: ElementRef) {}

  /**
   * Toggles the visibility of the mobile navigation menu.
   */
  toggleMobile() {
    this.isMobileNavVisible.set(!this.isMobileNavVisible());
  }
}
