import { Component, ElementRef, ViewChild } from '@angular/core';
import { AppnameLogoComponent } from '../appname-logo/appname-logo.component';
import { EnvDirective } from './header.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { mockLocalStorage, mockSessionStorage } from '../test-utils.storage';
import { By } from '@angular/platform-browser';
import { Environment } from '../config.service';
import { FirstCapPipe } from '../pipes/first-cap.pipe';

@Component({
  template: `<header
    infEnv
    [envName]="this.envName"
    #header
  >
    <inf-appname-logo></inf-appname-logo>
  </header>`,
  standalone: true,
  imports: [EnvDirective, AppnameLogoComponent],
})
class TestComponent {
  @ViewChild('header') header: ElementRef;
  envName: string;
}
describe('EnvDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directive: EnvDirective;

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  beforeEach(async () => {
    Object.defineProperty(window, 'sessionStorage', {
      value: mockSessionStorage,
      writable: true,
    });
    Object.defineProperty(window, 'localStorage', {
      value: mockLocalStorage,
      writable: true,
    });
    TestBed.configureTestingModule({
      imports: [AppnameLogoComponent, EnvDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    directive = fixture.debugElement
      .query(By.directive(EnvDirective))
      .injector.get(EnvDirective);

    component = fixture.componentInstance;

    fixture.detectChanges();
  });
  xit('should create a test component instance with style', () => {
    expect(component).toBeTruthy();
    expect(component.header.nativeElement.getAttribute('style')).toBeDefined();
    expect(component.header.nativeElement.getAttribute('style')).toContain(
      directive.cssEnvVars[directive.key].mainColor,
    );
  });
  it('should create a chip element', () => {
    expect(fqs('.p-chip')).toBeDefined();
    expect(fqs('.p-chip').innerText).toBe(
      new FirstCapPipe().transform(Environment.ACC.toLowerCase()),
    );
  });
  xit('should update values', () => {
    component.envName = Environment.PRD;
    fixture.detectChanges();
    expect(fqs('.p-chip').classList).toContain('hidden');
  });
});
