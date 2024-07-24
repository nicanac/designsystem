import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Component } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Button } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { BaseOverlayPanelWrapperComponent } from './base-overlay-panel-wrapper.component';
@Component({
  template: `<p-overlayPanel #overlay
      ><div class="test-div"></div></p-overlayPanel
    ><p-button
      #btn
      (click)="toggle($event)"
    />`,
  standalone: true,
  imports: [Button, OverlayPanelModule],
})
class TestBaseOverlayPanelComponent extends BaseOverlayPanelWrapperComponent {}
describe('BaseOverlayPanelWrapperComponent', () => {
  let fixture: ComponentFixture<TestBaseOverlayPanelComponent>;
  let component: TestBaseOverlayPanelComponent;

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, TestBaseOverlayPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestBaseOverlayPanelComponent);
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
