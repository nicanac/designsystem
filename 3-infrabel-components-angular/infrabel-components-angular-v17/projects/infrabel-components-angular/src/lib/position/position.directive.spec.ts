import { Component, ViewChild } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  discardPeriodicTasks,
  fakeAsync,
  flush,
  tick,
} from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { Button, ButtonModule } from 'primeng/button';
import { Dropdown, DropdownModule } from 'primeng/dropdown';
import { OverlayModule } from 'primeng/overlay';
import {
  TieredMenu,
  TieredMenuModule,
  TieredMenuSub,
} from 'primeng/tieredmenu';
import { PositionDirective, overlayCls } from './position.directive';
import { MenuItem } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;
@Component({
  template: `
    <p-dropdown
      #dd
      [infPosition]="dd"
      [options]="[1, 2, 3, 4]"
    ></p-dropdown>
  `,
  standalone: true,
  imports: [DropdownModule, PositionDirective],

  providers: [provideAnimations()],
})
class TestDDComponent {
  @ViewChild('dd') dropdown: Dropdown;
}

@Component({
  template: `
    <button
      #btn
      (click)="menu.toggle($event)"
    ></button>
    <p-tieredMenu
      #menu
      [infPosition]="menu"
      [infPositionFrom]="btn"
      [model]="items"
      [popup]="true"
    ></p-tieredMenu>
  `,
  standalone: true,
  imports: [TieredMenuModule, ButtonModule, PositionDirective],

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
describe('PositionDirective', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        OverlayModule,
        PositionDirective,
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
    fixture.detectChanges();
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;
    containerEl.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      overlayCls.BOTTOM,
    );
    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      overlayCls.RIGHT,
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
