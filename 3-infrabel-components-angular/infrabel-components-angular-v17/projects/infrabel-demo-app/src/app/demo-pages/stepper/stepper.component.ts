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
import { Button } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { InputTextModule } from 'primeng/inputtext';
import { StepperModule } from 'primeng/stepper';
import {
  CircleStepperComponent,
  InputWrapperComponent,
  StepperDirective,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-stepper',
  standalone: true,
  imports: [
    StepperModule,
    Button,
    ChipModule,
    AccordionModule,
    ReactiveFormsModule,
    InputTextModule,
    NgClass,
    InputWrapperComponent,
    CircleStepperComponent,
    StepperDirective,
  ],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent implements OnInit {
  horizontalForm: FormGroup;
  verticalForm: FormGroup;
  circleForm: FormGroup;
  activeHorizontalIndex: number | undefined = 0;
  activeVerticalIndex: number | undefined = 0;
  activeCircleIndex: number | undefined = 0;
  horizontalStepValidations: boolean[] = [false, false, false];
  verticalStepValidations: boolean[] = [false, false, false];
  setFocusOnFirstStep1Input = false;
  circleStepperStepTitles: { title: string; subtitle?: string }[] = [
    {
      title: 'Step 1 title',
      subtitle: 'Next: Step 1 subtitle',
    },
    {
      title: 'Step 2 title',
    },
    {
      title: 'Step 3 title',
      subtitle: 'Next: Step 3 subtitle',
    },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.horizontalForm = this.generateForm();
    this.verticalForm = this.generateForm();
    this.circleForm = this.generateForm();
  }

  /** Horizontal form**/
  clickOnHorizontalStepNumber(onClick: any, index: number): void {
    // Validating the leaving step
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeHorizontalIndex] = true;
    }
    // Un-validating the new step
    this.horizontalStepValidations[index] = false;
    onClick.emit();
  }

  moveToPrevHorizontalStep(prevCallback: any): void {
    this.horizontalStepValidations[this.activeHorizontalIndex] = false;
    prevCallback.emit();
  }

  moveToNextHorizontalStep(nextCallBack: any): void {
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeHorizontalIndex] = true;
      nextCallBack.emit();
    }
  }

  submitHorizontalForm(): void {
    if (this.horizontalForm.valid) {
      console.log('Horizontal values: ', this.horizontalForm.getRawValue());
    }
  }

  /** Vertical form **/
  activeVerticalIndexChange(index: number | number[]): void {
    if (typeof index === 'number') {
      // Validating the leaving step
      if (this.isVerticalFormArrayValid()) {
        this.verticalStepValidations[this.activeVerticalIndex] = true;
      }
      // Un-validating the new step
      this.verticalStepValidations[index] = false;
      this.activeVerticalIndex = index;
    }
  }
  moveToPrevVerticalStep(): void {
    this.verticalStepValidations[this.activeVerticalIndex] = false;
    this.activeVerticalIndex -= 1;
  }

  moveToNextVerticalStep(): void {
    if (this.isVerticalFormArrayValid()) {
      this.verticalStepValidations[this.activeVerticalIndex] = true;
      this.activeVerticalIndex += 1;
    }
  }

  submitVerticalForm(): void {
    if (this.verticalForm.valid) {
      console.log('Vertical values: ', this.verticalForm.getRawValue());
    }
  }

  /** Circle Stepper **/
  isNextCircleStepDisabled(): boolean {
    return !this.circleForm.get(`step${this.activeCircleIndex + 1}`).valid;
  }

  submitCircleForm(): void {
    if (this.circleForm.valid) {
      console.log('Circle values: ', this.circleForm.getRawValue());
    }
  }

  /** Private utility methods **/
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
      `step${this.activeHorizontalIndex + 1}`,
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

