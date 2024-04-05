import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  NoopAnimationsModule,
  provideAnimations,
} from '@angular/platform-browser/animations';
import { Button, ButtonModule } from 'primeng/button';
import { TooltipDirective } from './tooltip.directive';

@Component({
  template: `
    <p-button
      #btn
      infTooltip="Plain Tooltip Text"
      tooltipPosition="right"
      tooltipEvent="hover|focus"
    ></p-button>
  `,
  standalone: true,
  imports: [ButtonModule, TooltipDirective],

  providers: [provideAnimations()],
})
class TestComponent {
  @ViewChild('btn') btn: ElementRef;
}

describe('TooltipDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directive: TooltipDirective;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, TooltipDirective, TestComponent],
      providers: [Button],
    }).compileComponents();
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    directive = fixture.debugElement
      .query(By.directive(TooltipDirective))
      .injector.get(TooltipDirective);
  });

  it('should show tooltip on focus', () => {
    const showSpy = jest.spyOn(directive, 'activate');
    directive.el.nativeElement.focus();
    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(showSpy).toHaveBeenCalled();
  });

  it('should show tooltip on hover', () => {
    const showSpy = jest.spyOn(directive, 'activate');
    const event = new MouseEvent('mouseenter', {
      'view': window,
      'bubbles': true,
      'cancelable': true,
    });

    directive.el.nativeElement.dispatchEvent(event);
    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(showSpy).toHaveBeenCalled();
  });
});
