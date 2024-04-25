import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture } from '@angular/core/testing';
import { AppnameLogoComponent } from '../appname-logo/appname-logo.component';
import { EnvDirective, EnvironmentGroup } from './env.directive';

@Component({
  template: `<header
    infEnv
    [envGroup]="this.envGroup"
    #header
  >
    <inf-appname-logo></inf-appname-logo>
  </header>`,
  standalone: true,
  imports: [EnvDirective, AppnameLogoComponent],
})
class TestComponent {
  @ViewChild('header') header: ElementRef;
  envGroup: string;
}
describe('EnvDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directive: EnvDirective;

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  xit('should create a test component instance with style', () => {
    expect(component).toBeTruthy();
    expect(component.header.nativeElement.getAttribute('style')).toBeDefined();
    expect(component.header.nativeElement.getAttribute('style')).toContain(
      directive.cssEnvVars[directive.key].mainColor,
    );
  });
  it('should create a chip element', () => {
    expect(fqs('.p-chip')).toBeDefined();
    expect(fqs('.p-chip').innerText).toBe(EnvironmentGroup.PRE);
  });
  xit('should update values', () => {
    component.envGroup = EnvironmentGroup.PRD;
    fixture.detectChanges();
    expect(fqs('.p-chip').classList).toContain('hidden');
  });
});
