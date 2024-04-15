import { NgClass } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { InputTextModule } from 'primeng/inputtext';
import { StepperModule } from 'primeng/stepper';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';

// TODO: this component might be improved to simplify the end dev life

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
    NgClass,
    InputWrapperComponent,
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent implements OnInit {
  horizontalForm: FormGroup;
  verticalForm: FormGroup;
  isHorizontalFormSubmitted = false;
  isVerticalFormSubmitted = false;
  activeIndex: number | undefined = 0;
  activeVerticalIndex: number | undefined = 0;
  horizontalStepValidations: boolean[] = [false, false, false];
  verticalStepValidations: boolean[] = [false, false, false];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.horizontalForm = this.generateForm();
    this.verticalForm = this.generateForm();
  }

  moveToPrevHorizontalStep(prevCallback: any): void {
    this.horizontalStepValidations[this.activeIndex] = false;
    prevCallback.emit();
  }

  moveToNextHorizontalStep(nextCallBack: any): void {
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeIndex] = true;
      nextCallBack.emit();
    }
  }

  clickOnHorizontalStepNumber(onClick: any, index: number): void {
    // Validating the leaving step
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeIndex] = true;
    }
    // Un-validating the new step
    this.horizontalStepValidations[index] = false;
    onClick.emit();
  }

  moveToPrevVerticalStep(): void {
    this.verticalStepValidations[this.activeIndex] = false;
    this.activeVerticalIndex -= 1;
  }

  moveToNextVerticalStep(): void {
    if (this.isVerticalFormArrayValid()) {
      this.verticalStepValidations[this.activeIndex] = true;
      this.activeVerticalIndex += 1;
    }
  }

  clickOnVerticalStepNumber(index: number): void {
    // Validating the leaving step
    if (this.isVerticalFormArrayValid()) {
      this.verticalStepValidations[this.activeIndex] = true;
    }
    // Un-validating the new step
    this.verticalStepValidations[index] = false;
    this.activeVerticalIndex = index;
  }

  submitForm(): void {
    if (this.horizontalForm.valid) {
      console.log('Horizontal values: ', this.horizontalForm.getRawValue());
    }
  }

  isHorizontalButtonDisabled(): boolean {
    return !this.horizontalForm.get(`step${this.activeIndex + 1}`).valid;
  }

  isVerticalButtonDisabled(): boolean {
    return !this.verticalForm.get(`step${this.activeVerticalIndex + 1}`).valid;
  }

  activeVerticalIndexChange(index: number | number[]): void {
    if (typeof index === 'number') {
      this.activeVerticalIndex = index;
    }
  }
  submitVerticalForm(): void {
    if (this.verticalForm.valid) {
      console.log('Vertical values: ', this.horizontalForm.getRawValue());
    }
  }
  private generateForm(): FormGroup {
    return this.fb.group({
      step1: new FormGroup({
        input1: new FormControl(null, Validators.required),
        input2: new FormControl(null, Validators.required),
        input3: new FormControl(null, Validators.required),
      }),
      step2: new FormGroup({
        input1: new FormControl(null, Validators.required),
        input2: new FormControl(null),
      }),
      step3: new FormGroup({
        input1: new FormControl(null),
        input2: new FormControl(null),
        input3: new FormControl(null),
      }),
    });
  }

  private isFormArrayValid() {
    const formArray = this.horizontalForm.get(
      `step${this.activeIndex + 1}`,
    ) as FormArray;
    return formArray.touched && formArray.valid;
  }
  private isVerticalFormArrayValid() {
    const formArray = this.verticalForm.get(
      `step${this.activeVerticalIndex + 1}`,
    ) as FormArray;
    return formArray.touched && formArray.valid;
  }
}

