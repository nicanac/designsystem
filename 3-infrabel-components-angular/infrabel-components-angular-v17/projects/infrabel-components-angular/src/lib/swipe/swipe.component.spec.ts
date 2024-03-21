import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Component, ViewChild } from '@angular/core';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { Sidebar, SidebarModule } from 'primeng/sidebar';
import { SwipeComponent } from './swipe.component';

@Component({
  template: `
    <p-sidebar
      #sidebar
      [(visible)]="sidebarVisible"
      position="right"
    >
      <ng-template pTemplate="header">
        <inf-swipe
          [target]="sidebar"
          #swipe
        ></inf-swipe> </ng-template
    ></p-sidebar>
  `,
  standalone: true,
  imports: [SidebarModule, SwipeComponent],

  providers: [provideAnimations()],
})
class TestComponent {
  @ViewChild('sidebar') sidebar: Sidebar;
  @ViewChild('swipe') swipe: SwipeComponent;
  sidebarVisible = true;
}

describe('SwipeComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, SwipeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  xit('should swipe', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
    component.swipe.target = component.sidebar;
    fixture.detectChanges();
    jest.useFakeTimers();
    // @ts-ignore
    const el = component.swipe.el.nativeElement;
    const touchEvent = new PointerEvent('swiperight', {
      cancelable: true,
      bubbles: true,
      shiftKey: true,
    });

    el.dispatchEvent(touchEvent);
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    jest.useRealTimers();
    expect(component.sidebar.visible).toBeFalsy();
  });
});
