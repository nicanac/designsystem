/**
 * @fileoverview This file defines the `BreadcrumbComponent` which is a component for creating a breadcrumb navigation in an Angular application. It utilizes the PrimeNG TieredMenuModule instead of
 * PrimeNG's own BreadcrumbModule. The reason for that is that the latter does not have the desired functionality to collapse the inner breadcrumbs into a button when resizing causes
 * that not all breadcrumbs fit into one line. Clicking the button brings up the hidden breadcrumbs again in a dropdown menu (TieredMenuModule).
 */

import { NgClass, NgIf } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Input,
  ViewChild,
} from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Button } from 'primeng/button';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { Breadcrumb } from './breadcrumb';
import { OverlayDirective } from '../overlay/overlay.directive';

/**
 * @component
 * @selector inf-breadcrumb
 * @standalone
 * @imports NgIf, NgClass, TieredMenuModule, OverlayDirective, Button
 * @templateUrl ./breadcrumb.component.html
 * @styleUrl ./breadcrumb.component.scss
 *
 * <example-url>https://tst-example.infrabel.be/designsystemng/breadcrumb</example-url>
 *
 * Breadcrumb provides contextual information about page hierarchy.
 *
 * @property {ElementRef} breadcrumb - Reference to the ViewChild.
 * @property {ElementRef} breadcrumbDesktop - Reference to the ViewChild.
 * @property {MenuItem[]} breadcrumbMenuItems - The list of all breadcrumbs.
 * @property {MenuItem[]} breadcrumbMenuItemsMidSection - The list of breadcrumbs without the first and last breadcrumb.
 * @property {number} breadcrumbDesktopWidth - The width necessary to display all breadcrumbs in one line.
 * @property {boolean} fits - Indicates whether the width of the container is enough to to display all breadcrumbs in one line.
 */
@Component({
  selector: 'inf-breadcrumb',
  standalone: true,
  imports: [NgIf, NgClass, TieredMenuModule, OverlayDirective, Button],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbComponent implements AfterViewInit {
  /**
   * The breadcrumb element reference.
   */
  @ViewChild('breadcrumb')
  breadcrumb: ElementRef;

  /**
   * Reference to the breadcrumb element for desktop.
   */
  @ViewChild('breadcrumbDesktop')
  breadcrumbDesktop: ElementRef;

  /**
   * Represents the menu items for the breadcrumb component.
   */
  breadcrumbMenuItems: MenuItem[] = [];
  /**
   * Represents the mid section of the breadcrumb menu items.
   */
  breadcrumbMenuItemsMidSection: MenuItem[] = [];
  /**
   * The width of the breadcrumb component on desktop devices.
   */
  breadcrumbDesktopWidth = 0;
  /**
   * Indicates whether the content fits within the container.
   */
  fits = true;

  /**
   * The threshold value for switching behavior.
   */
  private readonly SWITCH_THRESHOLD = 50;

  /**
   * Represents the BreadcrumbComponent class.
   * This component is responsible for displaying breadcrumb navigation.
   */
  constructor(private cd: ChangeDetectorRef) {}

  /**
   * Sets the breadcrumbs for the breadcrumb component (required).
   * @param newBreadcrumbs - The new breadcrumbs to be set.
   */
  @Input({ required: true })
  set breadcrumbs(newBreadcrumbs: Breadcrumb[]) {
    if (!newBreadcrumbs?.length) {
      newBreadcrumbs = [
        {
          label: 'Home',
          routerLink: '/',
        },
      ];
    }

    newBreadcrumbs.forEach((breadcrumb) =>
      this.breadcrumbMenuItems.push({
        label: breadcrumb.label,
        routerLink: breadcrumb.routerLink,
      } as MenuItem),
    );

    this.breadcrumbMenuItemsMidSection = this.breadcrumbMenuItems.slice(
      1,
      this.breadcrumbMenuItems.length - 1,
    );
  }

  /**
   * Handles the window resize event and triggers the resize method.
   * @param _width - The inner width of the window.
   */
  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(_width: number) {
    this.resize();
  }

  /**
   * Lifecycle hook that is called after the view has been initialized.
   * Sets the initial breadcrumbDesktopWidth and triggers the resize method.
   */
  ngAfterViewInit(): void {
    this.breadcrumbDesktopWidth =
      this.breadcrumbDesktop.nativeElement.offsetWidth;

    // Check if we need to start with the mobile variant.
    this.resizeAfterViewInit();
  }

  /**
   * This method prevents an ExpressionChangedAfterItHasBeenCheckedError by calling resize() in ngAfterViewInit lifecycle hook.
   * @see [NG0100 - angular.io](https://angular.io/errors/NG0100)
   */
  private resizeAfterViewInit() {
    this.resize();
    this.cd.detectChanges();
  }

  /**
   * Resizes the breadcrumb component based on the available width.
   */
  private resize() {
    this.fits =
      this.breadcrumb.nativeElement.offsetWidth >=
      this.breadcrumbDesktopWidth + this.SWITCH_THRESHOLD;
  }
}

