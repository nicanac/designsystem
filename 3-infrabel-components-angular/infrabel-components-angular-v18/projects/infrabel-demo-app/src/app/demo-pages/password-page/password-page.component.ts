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
import { NgClass } from '@angular/common';
import { PasswordModule } from 'primeng/password';
import { ButtonDirective } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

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
    PluralTranslatePipe,
    DemoPageSourceComponent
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

  minChars1 = 1;
  minCaps1 = 1;
  minNumbers1 = 1;
  minSpecChars1 = 1;
  required1 = false;
  disabled1 = false;

  minChars2 = 1;
  minCaps2 = 1;
  minNumbers2 = 1;
  minSpecChars2 = 1;
  required2 = false;
  disabled2 = false;

  constructor(private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.formGroup = new FormGroup({
      password: new FormControl(''),
    });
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
