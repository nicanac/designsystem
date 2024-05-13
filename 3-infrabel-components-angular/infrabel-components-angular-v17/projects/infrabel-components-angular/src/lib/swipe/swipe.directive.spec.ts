import { Component, ViewChild } from '@angular/core';
import { SwipeDirective } from './swipe.directive';
import { Sidebar, SidebarModule } from 'primeng/sidebar';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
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
      visible="visible"
    >
      <ng-template pTemplate="content">Content</ng-template>
    </p-sidebar>
  `,
  standalone: true,
  imports: [SwipeDirective, SidebarModule],
})
class TestComponent {
  @ViewChild('sidebar')
  sidebar: Sidebar;
  visible = false;
}
describe('SwipeDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directive: SwipeDirective;
  const maxX = 400;
  const maxY = 768;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TestComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directive = fixture.debugElement
      .query(By.directive(SwipeDirective))
      .injector.get(SwipeDirective);
    // @ts-ignore
    directive.window.outerWidth = maxX;
    // @ts-ignore
    directive.window.outerHeight = maxY;
    // @ts-ignore
    Object.defineProperty(directive.window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: jest.fn(), // deprecated
        removeListener: jest.fn(), // deprecated
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
    fixture.detectChanges();
  });

  afterEach(async () => {
    // component.visible = false;
    // component.sidebar.styleClass = undefined;
    // component.sidebar.close(new MouseEvent('click'));
    // fixture.detectChanges();
  });
  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create an instance', () => {
    expect(component).toBeTruthy();
  });

  it('should have default position as bottom if no class "mobile-navigation"', () => {
    expect(component.sidebar.position).toBe('bottom');
  });

  // it('should have default position as right if class "mobile-navigation"', () => {
  //   component.sidebar.styleClass = 'mobile-navigation';
  //   // @ts-ignore
  //   directive.resize();
  //   fixture.detectChanges();
  //   expect(component.sidebar.position).toBe('right');
  // });

  //   it('should add class "is-infSwipe-open" to the sidebar', () => {
  //     component.visible = true;
  //     jest.useFakeTimers();
  //     fixture.detectChanges();
  //     jest.advanceTimersByTime(150);
  //
  //     expect(component.sidebar.el.nativeElement.classList).toContain(
  //       'is-infSwipe-open',
  //     );
  //   });
  it('should translateY the sidebar', () => {
    // @ts-ignore
    directive.resize();
    component.visible = true;
    jest.useFakeTimers();
    fixture.detectChanges();
    jest.advanceTimersByTime(150);
    const myElement = component.sidebar.container;

    sendTouchEvent(2, 2, myElement, 'touchstart');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchmove');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchend');
    fixture.detectChanges();
    jest.advanceTimersByTime(150);
    jest.useRealTimers();
    expect(myElement.getAttribute('style')).toContain(`translateY(${maxY}px)`);
  });
  it('should close the sidebar', () => {
    const close = jest.spyOn(component.sidebar, 'close');
    // @ts-ignore
    directive.resize();
    component.visible = true;
    jest.useFakeTimers();
    fixture.detectChanges();
    jest.advanceTimersByTime(150);
    const myElement = component.sidebar.container;

    sendTouchEvent(2, 2, myElement, 'touchstart');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchmove');
    fixture.detectChanges();
    sendTouchEvent(300, 700, myElement, 'touchend');
    fixture.detectChanges();
    jest.advanceTimersByTime(300);
    jest.useRealTimers();
    expect(close).toHaveBeenCalled();
  });
});
