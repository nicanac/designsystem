import { Component, OnInit } from '@angular/core';
import {
  InputWrapperComponent,
  LabelTextDirective,
  PhoneInputComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { JsonPipe } from '@angular/common';
import * as lpn from 'google-libphonenumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ButtonDirective } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'phone-input-page',
  standalone: true,
  imports: [
    ButtonDirective,
    PhoneInputComponent,
    JsonPipe,
    FormsModule,
    InputWrapperComponent,
    ReactiveFormsModule,
    DemoPageTitleComponent,
    LabelTextDirective,
    RadioButtonModule,
    InputSwitchModule,
    DemoPageSourceComponent
  ],
  templateUrl: './phone-input-page.component.html',
  styleUrl: './phone-input-page.component.scss',
})
export class PhoneInputPageComponent implements OnInit {
  value = '';
  required1 = false;
  mergeDialCode1 = false;
  disabled1 = false;
  disablePlaceHolder1 = false;
  numberFormat1: lpn.PhoneNumberFormat = null;
  phoneType1: lpn.PhoneNumberType = lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE;
  required2 = false;
  disabled2 = false;
  mergeDialCode2 = false;
  disablePlaceHolder2 = false;
  numberFormat2: lpn.PhoneNumberFormat = null;
  phoneType2: lpn.PhoneNumberType = lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE;
  phoneNumberType = lpn.PhoneNumberType;

  formGroup!: FormGroup;
  ngOnInit() {
    this.formGroup = new FormGroup({
      phone: new FormControl(''),
    });
  }
  changeData(e: any) {
    console.log(e);
  }
  changeTDPhoneType() {
    this.value = '';
  }
  changeReactivePhoneType() {
    this.formGroup.get('phone').setValue('');
  }
}
