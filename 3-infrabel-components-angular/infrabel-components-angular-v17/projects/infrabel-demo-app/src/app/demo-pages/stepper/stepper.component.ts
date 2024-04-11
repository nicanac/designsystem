import { Component, OnInit } from '@angular/core';
import { StepperModule } from 'primeng/stepper';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { AccordionModule } from 'primeng/accordion';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { NgStyle } from '@angular/common';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-stepper',
  standalone: true,
  imports: [
    StepperModule,
    ButtonModule,
    ChipModule,
    AccordionModule,
    ReactiveFormsModule,
    InputTextModule,
    NgStyle,
    InputWrapperComponent,
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})

export class StepperComponent implements OnInit {
  horizontalForm: FormGroup;
  verticalForm: FormGroup;
  isHorizontalFormSubmitted = false;
  activeIndex: number | undefined = 0;
  activeVerticalIndex: number | undefined = 0;

  constructor(private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.horizontalForm = this.generateForm();
    this.verticalForm = this.generateForm();
  }

  moveToNextHorizontalStep(nextCallBack: any): void {
    const formArray = this.horizontalForm.get(`step${this.activeIndex + 1}` ) as FormArray;
    if (formArray.touched && formArray.valid) {
      nextCallBack.emit();
    }
  }

  submitForm(): void {
    if (this.horizontalForm.valid) {
      console.log('Horizontal values: ', this.horizontalForm.getRawValue());
      this.isHorizontalFormSubmitted = true;
    }
    if (this.verticalForm.valid) {
      console.log('Vertical values: ', this.verticalForm.getRawValue());
    }
  }

  isHorizontalButtonIsDisabled(): boolean {
    return !this.horizontalForm.get(`step${this.activeIndex + 1}`).valid;
  }

  isVerticalButtonIsDisabled(): boolean {
    return !this.verticalForm.get(`step${this.activeVerticalIndex + 1}`).valid;
  }

  activeVerticalIndexChange(index: number | number[]): void {
    if (typeof index === 'number') {
      this.activeVerticalIndex = index;
    }
  }

  private generateForm(): FormGroup {
    return this.fb.group({
      step1: new FormGroup({
        input1: new FormControl(null, Validators.required),
        input2: new FormControl(null, Validators.required),
        input3: new FormControl(null, Validators.required)
      }),
      step2: new FormGroup({
        input1: new FormControl(null, Validators.required),
        input2: new FormControl(null),
      }),
      step3: new FormGroup({
        input1: new FormControl(null),
        input2: new FormControl(null),
        input3: new FormControl(null)
      })
    });
  }
}
