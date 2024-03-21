import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MenuItem } from 'primeng/api';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';

@Component({
  template: ` <p-tieredMenu
    #menu
    [model]="items"
    [popup]="true"
  >
    <ng-template
      pTemplate="item"
      let-item
    >
      <p-inputSwitch infDismissAutoClose="menu" />
    </ng-template>
  </p-tieredMenu>`,
  standalone: true,
  imports: [TieredMenuModule],
})
class TestComponent {
  @ViewChild('menu') tieredMenu: TieredMenu;

  items: MenuItem[];
  constructor() {
    this.items = [
      {
        label: 'switch',
        inputSwitch: true,
      },
    ];
  }
}

describe('DismissAutoCloseDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TestComponent, BrowserAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an test component instance with default state', () => {
    expect(component).toBeTruthy();
    expect(component.tieredMenu).toBeTruthy();
    expect(component.tieredMenu.popup).toBe(true);
    expect(component.tieredMenu.visible).toBeUndefined();
  });
});

