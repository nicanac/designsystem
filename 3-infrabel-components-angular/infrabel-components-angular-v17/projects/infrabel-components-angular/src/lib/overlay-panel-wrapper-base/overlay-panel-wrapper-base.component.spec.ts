import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverlayPanelWrapperBaseComponent } from './overlay-panel-wrapper-base.component';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { Component, ViewChild } from '@angular/core';
import { Button, ButtonModule } from 'primeng/button';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
@Component({
  template: `<p-overlayPanel #overlay
      ><div class="test-div"></div></p-overlayPanel
    ><p-button
      #btn
      (click)="toggle($event)"
    />`,
  standalone: true,
  imports: [ButtonModule, OverlayPanelModule],
})
class TestComponent extends OverlayPanelWrapperBaseComponent {
  @ViewChild('btn')
  btn: Button;
}
describe('OverlayPanelWrapperBaseComponent', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fqs('.p-overlaypanel')).toBeFalsy();
  });

  it('should show overlay', async () => {
    const showSpy = jest.spyOn(component.overlay, 'show');
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();
    expect(showSpy).toHaveBeenCalled();
    expect(component.target).toBeTruthy();
  });

  it('should hide overlay', async () => {
    const hideSpy = jest.spyOn(component.overlay, 'hide');
    component.hide();
    fixture.detectChanges();
    expect(hideSpy).toHaveBeenCalled();
  });

  it('should toggle overlay', async () => {
    const toggleSpy = jest.spyOn(component.overlay, 'toggle');
    component.btn.el.nativeElement.click();
    fixture.detectChanges();
    expect(toggleSpy).toHaveBeenCalled();
    expect(component.target).toBeTruthy();
  });
});
