import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { Dropdown, DropdownModule } from 'primeng/dropdown';
import { OverlayModule } from 'primeng/overlay';
import { PositionDropdownDirective } from './position-dropdown.directive';

@Component({
  template: `
    <p-dropdown
      #dd
      infPositionDropdown
      [options]="[1, 2, 3, 4]"
    ></p-dropdown>
  `,
  standalone: true,
  imports: [DropdownModule, PositionDropdownDirective],

  providers: [provideAnimations()],
})
class TestComponent {
  @ViewChild('dd') dropdown: Dropdown;
}

describe('PaginatorDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        OverlayModule,
        PositionDropdownDirective,
        TestComponent,
      ],
      providers: [Dropdown],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create a test component instance', () => {
    expect(component).toBeTruthy();
  });

  it('should add bottom class', async () => {
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;
    containerEl.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      'dropdown--bottom',
    );
  });
  it('should add top class', async () => {
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;

    // 1. Force overlayEl to be displayed
    containerEl.click();
    await fixture.whenStable();
    fixture.detectChanges();
    component.dropdown.overlayViewChild.overlayEl.style.top = '-1px';
    await fixture.whenStable();
    fixture.detectChanges();
    // 2. Retrigger onShow after artifical style
    component.dropdown.onShow.emit();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(containerEl.querySelector('.p-overlay').classList).toContain(
      'dropdown--top',
    );
  });
});
