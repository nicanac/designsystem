import {
  Component,
  ElementRef,
  NO_ERRORS_SCHEMA,
  CUSTOM_ELEMENTS_SCHEMA,
  viewChild,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { ActivatedRoute } from '@angular/router';
import { Button } from 'primeng/button';
import { Dropdown, DropdownModule } from 'primeng/dropdown';
import { OverlayModule } from 'primeng/overlay';
import { OverlayDirective, overlayCls } from './overlay.directive';
import { OverlayPanelModule, OverlayPanel } from 'primeng/overlaypanel';
const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;
@Component({
  template: `
    <p-dropdown
      #dd
      [infOverlay]="dd"
      [options]="[1, 2, 3, 4]"
    ></p-dropdown>
  `,
  standalone: true,
  imports: [DropdownModule, OverlayDirective],

  providers: [provideAnimations()],
})
class TestDDComponent {
  dd = viewChild<Dropdown>('dd');
}

@Component({
  template: `
    <button
      #btn
      (click)="op.toggle($event)"
    ></button>
    <p-overlayPanel
      #op
      [infOverlay]="op"
      [infOverlayTrigger]="btn"
      [appendTo]
    ></p-overlayPanel>
  `,
  standalone: true,
  imports: [OverlayPanelModule, Button, OverlayDirective],

  providers: [provideAnimations()],
})
class TestOPComponent {
  op = viewChild<OverlayPanel>('op');
  btn = viewChild<ElementRef<HTMLButtonElement>>('btn');
}

describe('OverlayDirective', () => {
  let directive: OverlayDirective;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        OverlayModule,
        OverlayDirective,
        TestDDComponent,
        TestOPComponent,
      ],
      providers: [
        Button,
        Dropdown,
        OverlayPanel,
        { provide: ActivatedRoute, useValue: fakeActivatedRoute },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('should create a test component instance', () => {
    const fixture: ComponentFixture<TestDDComponent> =
      TestBed.createComponent(TestDDComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should add bottom class and right class to Dropdown component', async () => {
    const fixture: ComponentFixture<TestDDComponent> =
      TestBed.createComponent(TestDDComponent);
    const component = fixture.componentInstance;
    const dropdown = component.dd();
    directive = fixture.debugElement
      .query(By.directive(OverlayDirective))
      .injector.get(OverlayDirective);

    fixture.detectChanges();
    Object.defineProperty(
      // @ts-ignore
      dropdown.overlayViewChild.window,
      'matchMedia',
      {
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
      },
    );
    const containerEl = fixture.debugElement.query(
      By.css('.p-dropdown'),
    ).nativeElement;
    const showSpy = jest.spyOn(dropdown, 'show');
    containerEl.click();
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
    const component = fixture.componentInstance;
    const dropdown = component.dd();
    directive = fixture.debugElement
      .query(By.directive(OverlayDirective))
      .injector.get(OverlayDirective);

    fixture.detectChanges();
    Object.defineProperty(
      // @ts-ignore
      dropdown.overlayViewChild.window,
      'matchMedia',
      {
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
      },
    );

    const getPositionDefault = jest.spyOn(
      directive,
      // @ts-ignore
      'getPositionDefault',
    );
    // @ts-ignore
    const getVerticalClass = jest.spyOn(directive, 'getVerticalClass');

    jest.useFakeTimers();
    // 1. Force overlayEl to be displayed
    dropdown.show(true);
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

    expect(getPositionDefault).toHaveBeenCalled();
    expect(getVerticalClass).toHaveBeenCalled();
  });

  it('should add bottom class and right class to OverlayPanel component', () => {
    const fixture: ComponentFixture<TestOPComponent> =
      TestBed.createComponent(TestOPComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    directive = fixture.debugElement
      .query(By.directive(OverlayDirective))
      .injector.get(OverlayDirective);
    const getPositionRelativeToTrigger = jest.spyOn(
      directive,
      // @ts-ignore
      'getPositionRelativeToTrigger',
    );
    // @ts-ignore
    const getVerticalClass = jest.spyOn(directive, 'getVerticalClass');

    fixture.detectChanges();
    jest.useFakeTimers();

    component.op().show(new MouseEvent('click'), component.btn().nativeElement);
    component.op().onShow.emit();
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    jest.useRealTimers();

    expect(getPositionRelativeToTrigger).toHaveBeenCalled();
    expect(getVerticalClass).toHaveBeenCalled();
  });
});
