import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { ActivatedRoute } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { Button } from 'primeng/button';
import { Dropdown, DropdownModule } from 'primeng/dropdown';
import { OverlayModule } from 'primeng/overlay';
import {
  TieredMenu,
  TieredMenuModule,
  TieredMenuSub,
} from 'primeng/tieredmenu';
import { OverlayDirective, overlayCls } from './overlay.directive';
const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;
@Component({
  template: `
    <p-dropdown
      [infOverlay]="dd"
      [options]="[1, 2, 3, 4]"
    ></p-dropdown>
  `,
  standalone: true,
  imports: [DropdownModule, OverlayDirective],

  providers: [provideAnimations()],
})
class TestDDComponent {}

@Component({
  template: `
    <button
      #btn
      (click)="menu.toggle($event)"
    ></button>
    <p-tieredMenu
      #menu
      [infOverlay]="menu"
      [infOverlayTrigger]="btn"
      [model]="items"
      [popup]="true"
    ></p-tieredMenu>
  `,
  standalone: true,
  imports: [TieredMenuModule, Button, OverlayDirective],

  providers: [provideAnimations()],
})
class TestTieredComponent {
  @ViewChild('menu') menu: TieredMenu;
  @ViewChild('btn') btn: any;
  items: MenuItem[];
  constructor() {
    this.items = [
      {
        label: 'Item',
      },
    ];
  }
}
describe('OverlayDirective', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        OverlayModule,
        OverlayDirective,
        TestDDComponent,
        TestTieredComponent,
      ],
      providers: [
        Button,
        Dropdown,
        TieredMenu,
        TieredMenuSub,
        { provide: ActivatedRoute, useValue: fakeActivatedRoute },
      ],
    }).compileComponents();
  });

  it('should create a test component instance', () => {
    const fixture: ComponentFixture<TestDDComponent> =
      TestBed.createComponent(TestDDComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should add bottom class and right class to Dropdown component', async () => {
    const fixture: ComponentFixture<TestDDComponent> =
      TestBed.createComponent(TestDDComponent);
    const dropdown = fixture.debugElement.query(
      By.css('p-dropdown'),
    ).componentInstance;
    fixture.detectChanges();
    jest.useFakeTimers();
    const showSpy = jest.spyOn(dropdown, 'show');
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;
    containerEl.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(showSpy).toHaveBeenCalled();
    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      overlayCls.BOTTOM,
    );
    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      overlayCls.RIGHT,
    );
  });

  it('should add top class to Dropdown component', async () => {
    const fixture: ComponentFixture<TestDDComponent> =
      TestBed.createComponent(TestDDComponent);
    fixture.detectChanges();
    const dropdown = fixture.debugElement.query(
      By.css('p-dropdown'),
    ).componentInstance;
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;

    jest.useFakeTimers();
    // 1. Force overlayEl to be displayed
    containerEl.click();
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    dropdown.overlayViewChild.overlayEl.style.top = '-1px';
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    // 2. Retrigger onShow after artifical style
    dropdown.onShow.emit();
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    jest.useRealTimers();

    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      overlayCls.TOP,
    );
  });

  it('should add bottom class and right class to TieredMenu component', async () => {
    const fixture: ComponentFixture<TestTieredComponent> =
      TestBed.createComponent(TestTieredComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const containerEl = fixture.nativeElement.querySelector('p-tieredMenu');

    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    component.menu.onShow.emit({});
    await fixture.whenStable();
    fixture.detectChanges();
    expect(
      containerEl.querySelector('.p-tieredmenu-overlay').classList,
    ).toContain(overlayCls.BOTTOM);
    expect(
      containerEl.querySelector('.p-tieredmenu-overlay').classList,
    ).toContain(overlayCls.RIGHT);
  });
});
