import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionMenuComponent } from './action-menu.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('ActionMenuComponent', () => {
  let component: ActionMenuComponent;
  let fixture: ComponentFixture<ActionMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionMenuComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ActionMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add classes on submenu', async () => {
    component.model = [
      {
        label: 'Item',
        items: [{ label: 'SubItem' }],
      },
    ];
    fixture.detectChanges();
    jest.useFakeTimers();
    component.tieredMenu.onItemClick({
      event: null,
      processedItem: component.tieredMenu.processedItems[0],
    });
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    jest.useRealTimers();
    expect(
      component.tieredMenu.containerViewChild.nativeElement.querySelector(
        '.p-overlay--right.p-overlay--bottom',
      ),
    ).toBeTruthy();
  });
});
