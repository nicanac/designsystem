import { Component, OnInit } from '@angular/core';
import { StepperModule } from 'primeng/stepper';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { AccordionModule } from 'primeng/accordion';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { NgStyle } from '@angular/common';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';

export interface StepperItem {
  title: string;
  subTitle?: string;
  content: string;
}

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
  form: FormGroup;
  activeIndex= 0;

  items: StepperItem[] = [
    {
      title: 'Title of the step 1',
      subTitle: 'Details 1',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam at ante finibus, blandit nunc quis, ultricies purus. Sed mattis venenatis dolor a luctus. Suspendisse auctor sed eros et dictum. In ac orci eget orci sollicitudin egestas facilisis efficitur odio. Nulla malesuada nec neque sed ultrices. Maecenas fermentum nibh eget urna maximus, et aliquet lorem tristique. Ut egestas lectus augue, nec egestas urna pharetra bibendum. Nam lectus est, placerat vel tincidunt in, elementum non mauris. Nam lobortis bibendum tempus. Proin lectus sapien, pulvinar et pharetra sit amet, mollis et erat.'
    },
    {
      title: 'Title of the step 2',
      subTitle: 'Details 2',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam at ante finibus, blandit nunc quis, ultricies purus. Sed mattis venenatis dolor a luctus. Suspendisse auctor sed eros et dictum. In ac orci eget orci sollicitudin egestas facilisis efficitur odio. Nulla malesuada nec neque sed ultrices. Maecenas fermentum nibh eget urna maximus, et aliquet lorem tristique. Ut egestas lectus augue, nec egestas urna pharetra bibendum. Nam lectus est, placerat vel tincidunt in, elementum non mauris. Nam lobortis bibendum tempus. Proin lectus sapien, pulvinar et pharetra sit amet, mollis et erat.'
    },
    {
      title: 'Title of the step 3',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam at ante finibus, blandit nunc quis, ultricies purus. Sed mattis venenatis dolor a luctus. Suspendisse auctor sed eros et dictum. In ac orci eget orci sollicitudin egestas facilisis efficitur odio. Nulla malesuada nec neque sed ultrices. Maecenas fermentum nibh eget urna maximus, et aliquet lorem tristique. Ut egestas lectus augue, nec egestas urna pharetra bibendum. Nam lectus est, placerat vel tincidunt in, elementum non mauris. Nam lobortis bibendum tempus. Proin lectus sapien, pulvinar et pharetra sit amet, mollis et erat.'
    }
  ];

  constructor(private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.form = this.fb.group({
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

  moveToNextStep(nextCallBack: any): void {
    const formArray = this.form.get(`step${this.activeIndex + 1}` ) as FormArray;
    if (formArray.touched && formArray.valid) {
      nextCallBack.emit();
    }
  }

  submitForm(): void {
    if (this.form.valid) {
      console.log(this.form.getRawValue());
    }
  }

  setIsDisabled() {
    return !this.form.get(`step${this.activeIndex + 1}` ).valid;
  }

}
