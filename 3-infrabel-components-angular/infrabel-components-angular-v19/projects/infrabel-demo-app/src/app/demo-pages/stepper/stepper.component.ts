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


/**
 * StepperComponent is a component based on PrimeNG's StepperModule that
 * displays three types of stepper:
 *  - A horizontal stepper with form inputs and validation
 *  - A circle stepper with form inputs and validation
 *  - A vertical stepper with form inputs and validation
 */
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
  /**
   * Horizontal stepper form group
   */
  horizontalForm: FormGroup;

  /**
   * Vertical stepper form group
   */
  verticalForm: FormGroup;

  /**
   * Circle stepper form group
   */
  circleForm: FormGroup;

  /**
   * Horizontal stepper active index
   */
  activeHorizontalIndex: number | undefined = 0;

  /**
   * Vertical stepper active index
   */
  activeVerticalIndex: number | undefined = 0;

  /**
   * Circle stepper active index
   */
  activeCircleIndex: number | undefined = 0;

  /**
   * Horizontal stepper validation steps (used for step's chip color)
   */
  horizontalStepValidations: boolean[] = [false, false, false];

  /**
   * Vertical stepper validation steps  (used for step's chip color)
   */
  verticalStepValidations: boolean[] = [false, false, false];

  /**
   * Boolean to enable or disable the focus on the 1st element of the stepper
   */
  setFocusOnFirstStep1Input = false;

  /**
   * Array of steps titles (and optional subtitles) for the Circle stepper
   */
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

  /**
   * Function triggered when clicking on a step number of the horizontal form that
   * checks the validity of the current step (and update its value in the horizontal
   * validation steps array if needed) and sets the validity of the selected index
   * to false
   *
   * @param onClick event emitter from PrimeNG StepperModule
   * @param index of the selected step
   */
  clickOnHorizontalStepNumber(onClick: any, index: number): void {
    console.log(index);
    // Validating the leaving step
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeHorizontalIndex] = true;
    }
    // Un-validating the new step
    this.horizontalStepValidations[index] = false;
    onClick.emit();
  }

  /**
   * Function triggered when clicking on the previous button in the horizontal stepper
   * The validity of the current step (the leaving step) will be set to false.
   * @param prevCallback event emitter from PrimeNG StepperModule
   */
  moveToPrevHorizontalStep(prevCallback: any): void {
    this.horizontalStepValidations[this.activeHorizontalIndex] = false;
    prevCallback.emit();
  }

  /**
   * Function triggered when clicking on the next button in the horizontal stepper
   * The validity of the current step (the leaving step) will be set to true if
   * the form is valid.
   * @param nextCallBack event emitter from PrimeNG StepperModule
   */
  moveToNextHorizontalStep(nextCallBack: any): void {
    if (this.isFormArrayValid()) {
      this.horizontalStepValidations[this.activeHorizontalIndex] = true;
      nextCallBack.emit();
    }
  }

  /**
   * Function triggered when clicking on the submit button of the horizontal stepper
   */
  submitHorizontalForm(): void {
    if (this.horizontalForm.valid) {
      console.log('Horizontal values: ', this.horizontalForm.getRawValue());
    }
  }

  /**
   * Function triggered by the activeIndexChange of the PrimeNG's AccordionModule
   * used in the vertical stepper. The function checks the validity of the
   * current active step (and update its value in the vertical stepper validation
   * steps array if needed) and sets the validity of the selected index to false
   * while also updating the active vertical index with the selected step index
   *
   * @param index of the selected step
   */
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

  /**
   * Function triggered when clicking on the previous button in the vertical stepper
   * The validity of the current step (the leaving step) will be set to false
   * and the active vertical index is decremented.
   */
  moveToPrevVerticalStep(): void {
    this.verticalStepValidations[this.activeVerticalIndex] = false;
    this.activeVerticalIndex -= 1;
  }

  /**
   * Function triggered when clicking on the next button in the vertical stepper
   * The validity of the current step (the leaving step) will be set to true if
   * the form is valid and the active vertical index is incremented.
   */
  moveToNextVerticalStep(): void {
    if (this.isVerticalFormArrayValid()) {
      this.verticalStepValidations[this.activeVerticalIndex] = true;
      this.activeVerticalIndex += 1;
    }
  }

  /**
   * Function triggered when clicking on the submit button of the vertical stepper
   */
  submitVerticalForm(): void {
    if (this.verticalForm.valid) {
      console.log('Vertical values: ', this.verticalForm.getRawValue());
    }
  }

  /**
   * Function used to disable or enable the next button in the circle stepper
   */
  isNextCircleStepDisabled(): boolean {
    return !this.circleForm.get(`step${this.activeCircleIndex + 1}`).valid;
  }

  /**
   * Function triggered when clicking on the submit button of the circle stepper
   */
  submitCircleForm(): void {
    if (this.circleForm.valid) {
      console.log('Circle values: ', this.circleForm.getRawValue());
    }
  }

  /**
   * Private utility method to generate the form groups
   * @ignore
   * @private
   */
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

  /**
   * Private method to the check the horizontal form validity
   * @ignore
   * @private
   */
  private isFormArrayValid() {
    const formArray = this.horizontalForm.get(
      `step${this.activeHorizontalIndex + 1}`,
    ) as FormArray;
    return formArray.touched && formArray.valid;
  }

  /**
   * Private method to the check the vertical form validity
   * @ignore
   * @private
   */
  private isVerticalFormArrayValid() {
    const formArray = this.verticalForm.get(
      `step${this.activeVerticalIndex + 1}`,
    ) as FormArray;
    return formArray.touched && formArray.valid;
  }
}

