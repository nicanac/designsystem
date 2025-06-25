import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import {
  FormGroup,
  FormArray,
  ValidatorFn,
  FormBuilder,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  sbItems,
  TrainCharSetKey,
  PathCharSetKey,
  FrontTrainType,
  getRequired,
  getDefaultBrakingValue,
  brakingOptions,
} from './utils';
import { AccordionModule } from 'primeng/accordion';
import { EditFormGroupComponent } from './edit-form-group/edit-form-group.component';
import { GroupDatesTableComponent } from './group-dates-table/group-dates-table.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'complex-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    AccordionModule,
    EditFormGroupComponent,
    GroupDatesTableComponent,
    DemoPageSourceComponent
  ],
  templateUrl: './complex-form.component.html',
  styleUrl: './complex-form.component.scss',
})
export class ComplexFormComponent implements OnInit {
  form: FormGroup;
  formArray: FormArray;
  editedDate: any;
  sbItems = sbItems;
  pcValidators: Record<string, ValidatorFn | ValidatorFn[]>[] = [];
  minCP1 = 0;
  minCP2 = 330;
  isValidFormSubmitted: boolean | null = null;
  sbEditedItemNumber: number;
  classesOptions = [
    {
      name: 'Loaded',
      value: 2,
    },
    {
      name: 'Diffused',
      value: 3,
    },
    {
      name: 'Combined',
      value: 4,
    },
    {
      name: 'StaffTrain',
      value: 6,
    },
  ];

  private originalValues: any;
  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      items: this.fb.array([]),
    });

    this.handleForm();
    setTimeout(() => {
      if (!!this.editedDate && typeof this.sbEditedItemNumber === 'number') {
        this.editDate(
          this.sbItems[this.sbEditedItemNumber].frontAvailablePathDates.find(
            (d) => d.pathDateId === this.editedDate.pathDateId,
          ),
          this.sbEditedItemNumber,
        );
      }
    });
  }

  getControls(i: number) {
    return this.formArray.controls[i] as FormGroup;
  }

  updatePcValidators(isAdding: boolean, i: number) {
    const fields = [
      TrainCharSetKey.C1,
      TrainCharSetKey.P1,
      TrainCharSetKey.C2,

      TrainCharSetKey.P2,
    ];
    fields.forEach((field) => {
      const f = this.getControls(i).controls[field];

      if (isAdding) {
        f.addValidators(Validators.required);
        f.markAsDirty();
        f.updateValueAndValidity();
      } else {
        f.clearValidators();
        f.addValidators(this.pcValidators[i][field]);
        f.updateValueAndValidity();
      }
    });
    this.cdr.detectChanges();
  }

  submit() {}

  editDate(pathDate: any, i: number) {
    this.editedDate = pathDate;
    const chars =
      this.editedDate && this.editedDate.isAtLeastPartFilled
        ? this.editedDate.trainCharacteristicSet
        : this.sbItems[i].trainCharacteristicSet;
    this.updateControlsForDate(i, chars);
    this.originalValues[i] = this.formArray.controls[i].value;
  }
  resetEditedDateCharsToGroup(i: number) {
    this.updateControlsForDate(i, this.sbItems[i].trainCharacteristicSet);
  }

  goFromEditedDateToGroup(e: { originalEvent: any; index: number }) {
    this.sbEditedItemNumber = null;
    this.editedDate = null;
    this.updateControlsForGroup(e.index);
    this.originalValues[e.index] = this.formArray.controls[e.index].value;
  }

  private updateControlsForDate(i: number, chars: any) {
    this.sbEditedItemNumber = i;

    const group: Record<string, FormControl> = {
      ...this.mapGroup(this.sbItems[i], chars),
    };
    this.formArray.controls[i] = this.fb.group(group);
    this.formArray.setValue(this.formArray.getRawValue());
  }

  private updateControlsForGroup(i: number) {
    const sbItem = this.sbItems[i];
    if (sbItem.trainCharacteristicSet) {
      const group: Record<string, FormControl> = {
        ...this.mapGroup(this.sbItems[i], sbItem.trainCharacteristicSet),
      };
      this.formArray.controls[i] = this.fb.group(group);
      this.formArray.setValue(this.formArray.getRawValue());
    }
  }

  private handleForm() {
    if (this.form) {
      if (
        (!this.sbItems || (this.sbItems && !this.sbItems.length)) &&
        this.formArray &&
        this.formArray.length
      ) {
        setTimeout(() => {
          this.resetForm();
        });
      } else {
        this.formArray = this.form.get('items') as FormArray;
        this.createForm();
      }
      this.originalValues = this.formArray.value;
    }
  }

  private resetForm() {
    this.form.reset();
    this.formArray = undefined;
  }

  private createForm() {
    this.formArray.clear();
    this.formArray.reset();

    if (this.sbItems && this.sbItems.length && this.sbItems[0]) {
      this.sbItems.forEach((x, i) => {
        const trainCharacteristicSet =
          this.sbEditedItemNumber === i && this.editedDate
            ? this.editedDate.trainCharacteristicSet
            : x.trainCharacteristicSet;
        const group: Record<string, any> = {
          ...this.mapGroup(x, trainCharacteristicSet),
        };
        this.formArray.push(this.fb.group(group));
      });
    }
  }

  private mapGroup(sbItem: any, trainCharacteristicSet: any) {
    const neededTrainCharacteristicsFields: string[] = [];
    Object.values(TrainCharSetKey).forEach((value) => {
      if (
        sbItem.frontPathCharacteristicSet[PathCharSetKey.TRAIN_TYPE].value ===
          FrontTrainType.MERCHANDISE ||
        value === TrainCharSetKey.TRACTION ||
        value === TrainCharSetKey.SPEED ||
        value === TrainCharSetKey.WEIGHT ||
        value === TrainCharSetKey.TRAIN_CLASS ||
        value === TrainCharSetKey.TRACTION_OPERATOR ||
        value === TrainCharSetKey.C1 ||
        value === TrainCharSetKey.P1 ||
        value === TrainCharSetKey.C2 ||
        value === TrainCharSetKey.P2 ||
        value === TrainCharSetKey.REMARKS ||
        value === TrainCharSetKey.BRAKING ||
        value === TrainCharSetKey.CUSTOMER_NAME ||
        value === TrainCharSetKey.PREFERRED_TRAIN_NUMBER
      )
        neededTrainCharacteristicsFields.push(value);
    });
    const pcV: Record<string, ValidatorFn | ValidatorFn[]> = {};
    const g: Record<string, FormControl> = {};
    this.createControls(
      sbItem,
      neededTrainCharacteristicsFields,
      pcV,
      g,
      trainCharacteristicSet,
    );

    this.pcValidators.push(pcV);
    g['sbItem'] = new FormControl(sbItem, [Validators.required]);
    return g;
  }

  private createControls(
    sbItem: any,
    neededTrainCharacteristicsFields: string[],
    pcV: Record<string, ValidatorFn | ValidatorFn[]>,
    g: Record<string, FormControl>,
    trainCharacteristicSet: any,
  ) {
    const req = getRequired(trainCharacteristicSet, true);
    neededTrainCharacteristicsFields.forEach((trainChar) => {
      let val = trainCharacteristicSet[trainChar as TrainCharSetKey] || '';
      let validators;
      switch (trainChar) {
        case TrainCharSetKey.TRACTION:
        case TrainCharSetKey.TRAIN_CLASS:
          if (req[trainChar]) validators = [Validators.required];
          g[trainChar] = new FormControl(val, validators);

          break;
        case TrainCharSetKey.SPEED:
          g[trainChar] = new FormControl(
            val.toString(),
            this.getValidators(
              sbItem.frontPathCharacteristicSet[PathCharSetKey.SPEED].value,
              sbItem.maxSpeed,
              req[trainChar],
            ),
          );
          break;
        case TrainCharSetKey.WEIGHT:
          validators = [Validators.min(1), Validators.max(sbItem.maxWeight)];
          if (req[trainChar]) validators.push(Validators.required);
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.LENGTH:
          g[trainChar] = new FormControl(
            val,
            this.getValidators(1, sbItem.maxLength, req[trainChar]),
          );
          break;
        case TrainCharSetKey.C1:
          validators = this.handlePcValidators(
            this.minCP1,
            sbItem.maxC1,
            pcV,
            trainChar,
            req[trainChar],
          );
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.P1:
          validators = this.handlePcValidators(
            this.minCP1,
            sbItem.maxP1,
            pcV,
            trainChar,
            req[trainChar],
          );
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.C2:
          validators = this.handlePcValidators(
            this.minCP2,
            sbItem.maxC2,
            pcV,
            trainChar,
            req[trainChar],
          );
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.P2:
          validators = this.handlePcValidators(
            this.minCP2,
            sbItem.maxP2,
            pcV,
            trainChar,
            req[trainChar],
          );
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.BRAKING:
          if (req[trainChar]) validators = [Validators.required];
          if (!val || val === '')
            val = getDefaultBrakingValue(
              brakingOptions,
              sbItem,
              trainCharacteristicSet[TrainCharSetKey.SPEED] as number,
            );
          g[trainChar] = new FormControl(val, validators);
          break;
        case TrainCharSetKey.MAX_PROFILE:
          break;
        case TrainCharSetKey.DANGEROUS_GOODS:
          g[trainChar] = new FormControl(!!val);
          break;
        case TrainCharSetKey.TRACTION_OPERATOR:
          if (req[trainChar]) validators = [Validators.required];
          g[trainChar] = new FormControl(val, validators);
          break;

        default:
          g[trainChar] = new FormControl(val);
      }
    });
  }

  private getValidators(min: any, max: number, required?: boolean) {
    const validators = [Validators.min(min as number), Validators.max(max)];
    if (required) validators.push(Validators.required);
    return validators;
  }

  private handlePcValidators(
    min: number,
    max: number,
    pcV: Record<string, ValidatorFn | ValidatorFn[]>,
    pcCode: TrainCharSetKey,
    isRequired: boolean,
  ) {
    const validators = this.getValidators(min, max);
    pcV[pcCode] = [...validators];
    if (isRequired) validators.push(Validators.required);

    return validators;
  }

  private getFormGroup(formgroup: any, key: string, formValue: any, i: number) {
    if (typeof this.originalValues[i][key] === 'undefined') return;

    if (key === TrainCharSetKey.DANGEROUS_GOODS) {
      formgroup[key] = !formValue ? false : formValue;
    } else {
      formgroup[key] = !formValue ? '' : formValue;
    }
  }
}
