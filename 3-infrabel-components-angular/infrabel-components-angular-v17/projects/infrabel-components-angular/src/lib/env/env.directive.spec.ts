import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppnameLogoComponent } from '../appname-logo/appname-logo.component';
import { EnvDirective, EnvironmentGroup } from './env.directive';
import { By } from '@angular/platform-browser';

@Component({
  template: `<header
    infEnv
    [envGroup]="this.envGroup"
    [label]="label"
    #header
  >
    <div class="header-logo">
      <inf-appname-logo></inf-appname-logo>
    </div>
  </header>`,
  standalone: true,
  imports: [EnvDirective, AppnameLogoComponent],
})
class TestComponent {
  @ViewChild('header') header: ElementRef;
  envGroup: EnvironmentGroup;
  label: string;
}
describe('EnvDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let directive: EnvDirective;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [EnvDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    directive = fixture.debugElement
      .query(By.directive(EnvDirective))
      .injector.get(EnvDirective);

    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create a test component instance with default env as none (Prod)', () => {
    expect(component).toBeTruthy();
    expect(component.header.nativeElement.getAttribute('style')).toBeFalsy();
    // @ts-ignore
    expect(directive._envGroup).toBe(EnvironmentGroup.NONE);
    expect(directive.label()).toBeFalsy();
  });
  it('should create a chip element', () => {
    expect(fqs('.p-chip')).toBeDefined();
    expect(fqs('.p-chip').classList).toContain('hidden');
  });
  it('should update envgroup and style', () => {
    component.envGroup = EnvironmentGroup.PRE;
    fixture.detectChanges();
    expect(fqs('.p-chip').classList).not.toContain('hidden');
    expect(component.header.nativeElement.getAttribute('style')).toContain(
      directive.cssEnvVars[directive.key].envColor,
    );
    expect(directive.tag.innerText).toBe(EnvironmentGroup.PRE);
  });
  it('should update label', () => {
    component.envGroup = EnvironmentGroup.PRE;
    component.label = 'Some Label';
    fixture.detectChanges();
    expect(fqs('.p-chip').classList).not.toContain('hidden');

    expect(directive.tag.innerText).toBe(component.label);
  });
});
