import { ChangeDetectorRef, Component, OnInit, viewChild } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  FormsModule,
  NgModel,
  NgForm,
} from '@angular/forms';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  CounterDirective,
  InputWrapperComponent,
  LabelTextDirective,
  PasswordComponent,
  PluralTranslatePipe,
} from '../../../../../infrabel-components-angular/src/public-api';
import { TranslateModule } from '@ngx-translate/core';
import { NgClass } from '@angular/common';
import { PasswordModule } from 'primeng/password';
import { ButtonDirective } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';

@Component({
  selector: 'password',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    ButtonDirective,
    PasswordComponent,
    FormsModule,
    InputWrapperComponent,
    InputNumberModule,
    InputSwitchModule,
    LabelTextDirective,
    CounterDirective,
    NgClass,
    PasswordModule,
    ReactiveFormsModule,
    TranslateModule,
    PluralTranslatePipe,
  ],
  templateUrl: './password-page.component.html',
  styleUrl: './password-page.component.scss',
})
export class PasswordPageComponent implements OnInit {
  formGroup!: FormGroup;
  isValidContent1 = true;
  isValidContent2 = true;
  isInputContentDirty1 = false;
  isInputContentDirty2 = false;
  password1Value = '';
  password1 = viewChild<NgModel>('password1');
  tdForm = viewChild<NgForm>('tdForm');

  minChars1 = 0;
  minCaps1 = 0;
  minNumbers1 = 0;
  minSpecChars1 = 0;
  required1 = false;
  showClear1 = false;
  disabled1 = false;

  minChars2 = 0;
  minCaps2 = 0;
  minNumbers2 = 0;
  minSpecChars2 = 0;
  required2 = false;
  showClear2 = false;
  disabled2 = false;

  constructor(private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.formGroup = new FormGroup({
      password: new FormControl(''),
    });
    this.formGroup.get('password').disable();
  }

  changePassword(e: Event) {
    console.log(e);
  }

  validateControl(control: PasswordComponent) {
    setTimeout(() => {
      control.onChange(control.value);
    });
  }

  disableControl(control: PasswordComponent) {
    control.setDisabledState(this.disabled2);
  }
}
