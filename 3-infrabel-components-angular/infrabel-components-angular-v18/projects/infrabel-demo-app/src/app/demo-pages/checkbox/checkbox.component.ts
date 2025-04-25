import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-checkbox',
  standalone: true,
  imports: [
    FormsModule,
    CheckboxModule,
    DemoPageTitleComponent,
    InputWrapperComponent,
    CommonModule,
    ReactiveFormsModule,
    Button,
    DemoPageSourceComponent
  ],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
})
export class CheckboxComponent implements OnInit {
  firstSimpleCheckboxChecked = true;
  secondSimpleCheckboxChecked = true;
  thirdSimpleCheckboxChecked = true;
  fourthSimpleCheckboxChecked = false;

  appleChecked = true;
  bananaChecked = false;
  cherryChecked = true;

  soccerChecked = true;
  golfChecked = false;
  rugbyChecked = true;

  form: FormGroup;
  flowers = [
    { key: 'tulip', text: 'Tulip' },
    { key: 'rose', text: 'Rose' },
    { key: 'edelweiss', text: 'Edelweiss' },
  ];
  submittedFlowers: any;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // create checkbox group
    const checkboxGroup = new FormArray(
      this.flowers.map(
        (flower) =>
          new FormGroup({
            id: new FormControl(flower.key),
            text: new FormControl(flower.text),
            checkbox: new FormControl(false),
          }),
      ),
    );

    // create a hidden required formControl to keep status of checkbox group
    const hiddenControl = new FormControl(
      this.mapFlowers(checkboxGroup.value),
      Validators.required,
    );
    // update checkbox group's value to hidden formcontrol
    checkboxGroup.valueChanges.subscribe((v) => {
      hiddenControl.setValue(this.mapFlowers(v));
    });

    this.form = new FormGroup({
      flowers: checkboxGroup,
      selectedFlowers: hiddenControl,
    });
  }

  mapFlowers(flowers: any[]) {
    const selectedFlowers = flowers
      .filter((flower) => flower.checkbox)
      .map((flower) => flower.id);
    return selectedFlowers.length ? selectedFlowers : null;
  }

  getControls() {
    const checkboxGroup: FormArray = this.form.get('flowers') as FormArray;
    return checkboxGroup.controls as FormGroup[];
  }

  onSubmitFlowers() {
    this.submittedFlowers = (
      this.form.controls['selectedFlowers'] as FormControl
    ).value;
  }
}

