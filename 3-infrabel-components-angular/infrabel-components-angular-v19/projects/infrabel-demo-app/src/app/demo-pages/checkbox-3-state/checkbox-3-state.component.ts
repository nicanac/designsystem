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
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import {
  InputWrapperComponent,
  TableTristateCheckboxComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { NgForOf } from '@angular/common';
import { TableModule } from 'primeng/table';
export interface Product {
  id?: string;
  name?: string;
  description?: string;
  price?: number;
}
@Component({
  selector: 'demo-checkbox-3-state',
  standalone: true,
  imports: [
    TriStateCheckboxModule,
    FormsModule,
    CheckboxModule,
    DemoPageTitleComponent,
    InputWrapperComponent,
    TableTristateCheckboxComponent,
    ReactiveFormsModule,
    TableModule,
    Button,
    NgForOf,
  ],
  templateUrl: './checkbox-3-state.component.html',
  styleUrl: './checkbox-3-state.component.scss',
})
export class Checkbox3StateComponent implements OnInit {
  firstPartiallyCheckboxChecked = false;
  secondPartiallyCheckboxChecked = true;
  thirdPartiallyCheckboxChecked = false;
  fourthPartiallyCheckboxChecked = true;
  fifthPartiallyCheckboxChecked: boolean = null;

  firstListPartiallyCheckboxChecked = true;
  secondListPartiallyCheckboxChecked = false;
  thirdListPartiallyCheckboxChecked: boolean = null;

  form: FormGroup;

  flowers = [
    { key: 'tulip', text: 'Tulip' },
    { key: 'rose', text: 'Rose' },
    { key: 'edelweiss', text: 'Edelweiss' },
  ];
  submittedFlowers: string[] = [];
  checkboxGroup: FormArray;
  products: Product[] = [
    {
      id: '1000',
      name: 'Bamboo Watch',
      description: 'Product Description',
      price: 65,
    },
    {
      id: '1001',
      name: 'Black Watch',
      description: 'Product Description',
      price: 72,
    },
    {
      id: '1002',
      name: 'Blue Band',
      description: 'Product Description',
      price: 79,
    },
    {
      id: '1003',
      name: 'Blue T-Shirt',
      description: 'Product Description',
      price: 29,
    },
  ];
  selectedProducts!: Product;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // create checkbox group
    this.checkboxGroup = new FormArray(
      this.flowers.map(
        (flower) =>
          new FormGroup({
            id: new FormControl(flower.key),
            text: new FormControl(flower.text),
            checkbox: new FormControl(null),
          }),
      ),
    );

    // create a hidden required formControl to keep status of checkbox group
    const hiddenControl = new FormControl(
      this.mapFlowers(this.checkboxGroup.value),
      Validators.required,
    );
    // update checkbox group's value to hidden formcontrol
    this.checkboxGroup.valueChanges.subscribe((v) => {
      hiddenControl.setValue(this.mapFlowers(v));
    });

    this.form = new FormGroup({
      flowers: this.checkboxGroup,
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
    this.submittedFlowers = [];
    this.checkboxGroup.value.forEach(
      (flower: { key: string; text: string; checkbox: boolean }) => {
        if (flower.checkbox) {
          this.submittedFlowers.push(flower.text);
        } else if (flower.checkbox === false) {
          this.submittedFlowers.push(flower.text + ' (partially)');
        }
      },
    );
  }
}

