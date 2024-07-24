import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SwipeDirective } from './swipe.directive';
import { Sidebar, SidebarModule } from 'primeng/sidebar';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

const sendTouchEvent = (
  x: number,
  y: number,
  element: HTMLElement,
  eventType: string,
) => {
  const touchObj = new Touch({
    identifier: Date.now(),
    target: element,
    pageX: x,
    pageY: y,
    radiusX: 2.5,
    radiusY: 2.5,
    rotationAngle: 10,
    force: 0.5,
  });

  const touchEvent = new TouchEvent(eventType, {
    cancelable: true,
    bubbles: true,
    touches: [touchObj],
    targetTouches: [],
    changedTouches: [touchObj],
    shiftKey: true,
  });

  element.dispatchEvent(touchEvent);
};

@Component({
  template: `
    <p-sidebar
      #sidebar
      infSwipe
      [(visible)]="visible"
    >
      <ng-template pTemplate="content">Content</ng-template>
    </p-sidebar>
  `,
  standalone: true,
  imports: [SidebarModule, SwipeDirective],
})
class TestSwipeComponent {
  visible = false;
}

describe('SwipeDirective', () => {
  let fixture: ComponentFixture<TestSwipeComponent>;
  let component: TestSwipeComponent;
  let sidebar: Sidebar;
  let directive: SwipeDirective;
  let mockDocument: Document;

  beforeEach(async () => {
    mockDocument = document;
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, SidebarModule, TestSwipeComponent],
      providers: [{ provide: DOCUMENT, useValue: mockDocument }],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(TestSwipeComponent);
    component = fixture.componentInstance;
    sidebar = fixture.debugElement.query(By.css('p-sidebar')).componentInstance;
    directive = fixture.debugElement
      .query(By.directive(SwipeDirective))
      .injector.get(SwipeDirective);
    jest
      // @ts-ignore
      .spyOn(directive.window, 'outerWidth', 'get')
      .mockImplementation(() => 400);
    jest
      // @ts-ignore
      .spyOn(directive.window, 'outerHeight', 'get')
      .mockImplementation(() => 768);

    // @ts-ignore
    Object.defineProperty(directive.window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: jest.fn(), // Deprecated
        removeListener: jest.fn(), // Deprecated
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    expect(component).toBeTruthy();
  });

  it('should have default position as bottom if no class "mobile-navigation"', () => {
    expect(directive.position).toBe('bottom');
  });

  it('should translateY the sidebar on swipe', () => {
    // @ts-ignore
    const setStyle = jest.spyOn(directive.renderer, 'setStyle');
    // @ts-ignore
    directive.resize();
    component.visible = true;
    jest.useFakeTimers();
    fixture.detectChanges();
    jest.advanceTimersByTime(150);

    const myElement = sidebar.container;
    sendTouchEvent(2, 2, myElement, 'touchstart');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchmove');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchend');
    fixture.detectChanges();
    jest.advanceTimersByTime(150);
    jest.useRealTimers();

    expect(setStyle).toHaveBeenCalledWith(
      myElement,
      'transform',
      'translateY(768px)',
    );
  });

  it('should close the sidebar on swipe end', () => {
    const closeSpy = jest.spyOn(sidebar, 'close');
    // @ts-ignore
    directive.resize();
    component.visible = true;
    jest.useFakeTimers();
    fixture.detectChanges();
    jest.advanceTimersByTime(150);

    const myElement = sidebar.container;
    sendTouchEvent(2, 2, myElement, 'touchstart');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchmove');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchend');
    fixture.detectChanges();
    jest.advanceTimersByTime(300);
    jest.useRealTimers();

    expect(closeSpy).toHaveBeenCalled();
  });

  it('should add and remove "is-infSwipe-open" class based on visibility', () => {
    // @ts-ignore
    const addClass = jest.spyOn(directive.renderer, 'addClass');
    // @ts-ignore
    const removeClass = jest.spyOn(directive.renderer, 'removeClass');
    directive.ngAfterViewInit();
    component.visible = true;
    fixture.detectChanges();

    expect(addClass).toHaveBeenCalled();

    component.visible = false;
    fixture.detectChanges();

    expect(removeClass).toHaveBeenCalled();
  });
});
