import { NgIf } from '@angular/common';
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
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { PositionDirective } from '../position/position.directive';
import { Breadcrumb } from './breadcrumb';

@Component({
  selector: 'inf-breadcrumb',
  standalone: true,
  imports: [NgIf, CommonModule, TieredMenuModule, PositionDirective, ButtonModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbComponent implements AfterViewInit {
  @ViewChild('breadcrumb')
  breadcrumb: ElementRef;

  @ViewChild('breadcrumbDesktop')
  breadcrumbDesktop: ElementRef;

  breadcrumbMenuItems: MenuItem[] = [];
  breadcrumbMenuItemsMidSection: MenuItem[] = [];
  breadcrumbDesktopWidth = 0;
  fits = true;

  private readonly SWITCH_THRESHOLD = 50;

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
  ) {}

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
        url: breadcrumb.routerLink,
        command: () => this.router.navigate([breadcrumb.routerLink]),
      } as MenuItem),
    );

    this.breadcrumbMenuItemsMidSection = this.breadcrumbMenuItems.slice(
      1,
      this.breadcrumbMenuItems.length - 1,
    );
  }

  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(_width: number) {
    this.resize();
  }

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

  private resize() {
    this.fits =
      this.breadcrumb.nativeElement.offsetWidth >=
      this.breadcrumbDesktopWidth + this.SWITCH_THRESHOLD;
  }
}

