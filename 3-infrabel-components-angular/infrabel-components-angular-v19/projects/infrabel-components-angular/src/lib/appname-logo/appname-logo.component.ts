import { Component, HostBinding, Input, booleanAttribute } from '@angular/core';

/**
 * Represents the Appname Logo component.
 * <example-url>https://tst-example.infrabel.be/designsystemng/app-name</example-url>
 */
@Component({
  selector: 'inf-appname-logo',
  standalone: true,
  imports: [],
  templateUrl: './appname-logo.component.html',
  styleUrl: './appname-logo.component.scss',
})
export class AppnameLogoComponent {
  /**
   * The title of the logo.
   */
  @Input() title: string;

  /**
   * The short title of the logo.
   */
  @Input() shortTitle: string;

  /**
   * The acronym title of the logo.
   */
  @Input() acroTitle: string;

  /**
   * Determines whether to show the logo acronym.
   */
  @Input({ transform: booleanAttribute }) showLogoAcro = false;

  /**
   * The color of the logo.
   */
  @Input() logoColor: string;

  /**
   * The CSS class name for the component.
   */
  @HostBinding('class')
  className = 'appname-logo';

  /**
   * Gets the CSS class name for the component when the logo acronym is shown.
   */
  @HostBinding('class.appname-logo--acro') get classAcroName() {
    return this.showLogoAcro;
  }
}
