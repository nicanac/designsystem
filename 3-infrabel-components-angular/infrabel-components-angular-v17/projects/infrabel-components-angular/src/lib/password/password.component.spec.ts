import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordComponent } from './password.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FormsModule, NgControl } from '@angular/forms';
import { PluralTranslatePipe } from '../pipes/plural-translate.pipe';
import { Button } from 'primeng/button';
import { InputWrapperComponent } from '../input-wrapper/input-wrapper.component';
import { Component, viewChild } from '@angular/core';
@Component({
  template: ` <form #tdForm="ngForm">
    <inf-input-wrapper
      labelText="infrabel.password.fieldName"
      labelFor="password1"
    >
      <inf-password
        #pw
        [(ngModel)]="passwordValue"
        name="password"
        inputId="password"
        #control="ngModel"
        [required]="required"
        [minChars]="minChars"
        [minCaps]="minCaps"
        [minSpecChars]="minSpecChars"
        [minNumbers]="minNumbers"
      />
    </inf-input-wrapper>
  </form>`,
  standalone: true,
  imports: [Button, PasswordComponent, FormsModule, InputWrapperComponent],
})
class TestPasswordComponent {
  pw = viewChild<PasswordComponent>('pw');
  control = viewChild<NgControl>('control');
  required = false;
  minChars = 0;
  minCaps = 0;
  minSpecChars = 0;
  minNumbers = 0;
}
describe('PasswordComponent', () => {
  let component: TestPasswordComponent;
  let pwComponent: PasswordComponent;
  let fixture: ComponentFixture<TestPasswordComponent>;
  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PasswordComponent,
        FormsModule,
        PluralTranslatePipe,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(TestPasswordComponent);
    component = fixture.componentInstance;
    pwComponent = component.pw();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(pwComponent).toBeTruthy();
  });

  it('should change input type on eye click', () => {
    const btn = fqs('.p-input-action');
    btn.click();
    fixture.detectChanges();
    expect(pwComponent.input().nativeElement.type).toBe('text');
  });

  it('should show required on blur', () => {
    const validate = jest.spyOn(pwComponent, 'validate');
    const onInputBlur = jest.spyOn(pwComponent, 'onInputBlur');
    component.required = true;
    fixture.detectChanges();
    pwComponent.input().nativeElement.dispatchEvent(new Event('focus'));
    pwComponent.input().nativeElement.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(onInputBlur).toHaveBeenCalled();
    expect(validate).toHaveBeenCalled();
    const reqHelper = fqs('#password-described-by');
    expect(reqHelper).toBeTruthy();
    expect(fqs('.--error')).toBeTruthy();
    expect(reqHelper.innerText).toContain('infrabel.required');
    expect(component).toBeTruthy();
  });

  it('should show password helper error on input', () => {
    component.required = true;
    component.minChars = 2;
    pwComponent.input().nativeElement.dispatchEvent(new Event('focus'));
    component.control().control.setValue('z');
    pwComponent.input().nativeElement.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    const pwHelper = fqs('#password-described-by');
    expect(pwHelper).toBeTruthy();
    expect(pwComponent.getValidationTip()).toContain(
      'infrabel.password.minChars.plural',
    );
    expect(pwComponent.getValidationTip()).toContain('color-error');
  });

  it('should show password helper success on input', () => {
    component.required = true;
    component.minChars = 1;
    pwComponent.input().nativeElement.dispatchEvent(new Event('focus'));
    component.control().control.setValue('z');
    pwComponent.input().nativeElement.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    const pwHelper = fqs('#password-described-by');
    expect(pwHelper).toBeTruthy();
    expect(pwComponent.getValidationTip()).toContain(
      'infrabel.password.minChars.singular',
    );
    expect(pwComponent.getValidationTip()).toContain('color-success');
  });
});
