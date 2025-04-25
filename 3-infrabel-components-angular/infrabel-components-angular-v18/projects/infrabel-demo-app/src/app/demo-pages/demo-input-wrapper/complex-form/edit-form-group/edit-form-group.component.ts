import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  input,
  Input,
  Output,
} from '@angular/core';
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  brakingOptions,
  FrontTrainType,
  getDefaultBrakingValue,
  objectEquals,
  PathCharSetKey,
  TrainCharSetKey,
  TrainClass,
} from '../utils';
import { AutoCompleteModule } from 'primeng/autocomplete';
import {
  InputWrapperComponent,
  LabelTextDirective,
  OverlayDirective,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { DatePipe, JsonPipe, LowerCasePipe, NgClass } from '@angular/common';
import { DropdownModule } from 'primeng/dropdown';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { Button } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'edit-form-group',
  standalone: true,
  imports: [
    Button,
    JsonPipe,
    InputTextModule,
    OverlayDirective,
    DatePipe,
    NgClass,
    ReactiveFormsModule,
    InputWrapperComponent,
    AutoCompleteModule,
    DropdownModule,
    InputSwitchModule,
    InputTextareaModule,
    TranslocoDirective,
    LowerCasePipe,
    LabelTextDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './edit-form-group.component.html',
  styleUrls: ['./edit-form-group.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditFormGroupComponent {
  @Output() onUpdate: EventEmitter<boolean> = new EventEmitter();
  @Output() onUpdatePcValidators: EventEmitter<boolean> = new EventEmitter();
  @Output() onGoFromEditedDateToGroup: EventEmitter<string> =
    new EventEmitter();
  @Output() onResetDateCharsToGroup: EventEmitter<string> = new EventEmitter();

  editedDate = input(undefined);
  isValidFormSubmitted = input(false);
  trainClassOptions = input(undefined);
  minCP1 = input(undefined);
  minCP2 = input(undefined);
  brakingField: AbstractControl;
  speedField: AbstractControl;
  updateFailureSbId: number;
  isFreight: boolean;
  tractionsOptions = [
    {
      id: 13,
      name: 'HLE 13',
      trainType: 2,
      poweredBy: 1,
    },
    {
      id: 18,
      name: 'HLE 18',
      trainType: 0,
      poweredBy: 0,
    },
    {
      id: 21,
      name: 'HLE 21',
      trainType: 0,
      poweredBy: 0,
    },
    {
      id: 27,
      name: 'HLE 27',
      trainType: 0,
      poweredBy: 0,
    },
    {
      id: 28,
      name: 'HLE 28',
      trainType: 2,
      poweredBy: 1,
    },
    {
      id: 29,
      name: 'HLE 29',
      trainType: 2,
      poweredBy: 1,
    },
    {
      id: 30,
      name: 'HLE 3000',
      trainType: 2,
      poweredBy: 1,
    },
  ];
  tractionsOptionsFiltered: string[];
  freightSpeedOptions = ['60', '80', '90', '100', '120'];
  brakingOptions = brakingOptions; //
  filteredbrakingOptions = [...this.brakingOptions];
  minSpeed: number;
  remarksLength = 500;
  customerLength = 20;
  minLength = 1;
  minWeight = 1;
  trainType = FrontTrainType;
  pathCharSetKey = PathCharSetKey;
  trainCharSetKey = TrainCharSetKey;
  validators = Validators;
  licensedOperatorsOptions: any[];
  isResetTogroup = false;

  private sbI: any;
  private fg: FormGroup;
  private originalValues: FormGroup;

  constructor(private cd: ChangeDetectorRef) {}

  get showPcCodes() {
    const showPcCodes =
      this.formGroup.value[TrainCharSetKey.TRAIN_CLASS] !== '' &&
      this.formGroup.value[TrainCharSetKey.TRAIN_CLASS] !== TrainClass.Empty &&
      this.formGroup.value[TrainCharSetKey.TRAIN_CLASS] !== TrainClass.Loaded;
    if (!showPcCodes) {
      this.formGroup.get(TrainCharSetKey.C1).reset('');
      this.formGroup.get(TrainCharSetKey.P1).reset('');
      this.formGroup.get(TrainCharSetKey.C2).reset('');
      this.formGroup.get(TrainCharSetKey.P2).reset('');
    }
    return showPcCodes;
  }
  get sbItem() {
    return this.sbI;
  }
  get formGroup() {
    return this.fg;
  }

  get hasGroupValues() {
    return objectEquals(
      this.sbItem.trainCharacteristicSet,
      this.editedDate().trainCharacteristicSet,
    );
  }

  @Input() set sbItem(v: any) {
    this.sbI = v;
    this.minSpeed = v.frontPathCharacteristicSet[PathCharSetKey.SPEED]
      .value as number;
    this.freightSpeedOptions = this.freightSpeedOptions.filter(
      (option) =>
        parseInt(option) >= this.minSpeed && parseInt(option) <= v.maxSpeed,
    );
    this.isFreight =
      v.frontPathCharacteristicSet[PathCharSetKey.TRAIN_TYPE].value ===
      FrontTrainType.MERCHANDISE;
  }

  @Input() set formGroup(v: FormGroup) {
    this.fg = v;
    if (!this.isResetTogroup) this.originalValues = this.fg.value;
    this.brakingField = v.get(TrainCharSetKey.BRAKING);
    this.speedField = v.get(TrainCharSetKey.SPEED);
    if (this.speedField) {
      this.updateBrakingOptionsOnSpeedChange(this.speedField.value);
    }
    if (this.brakingField && this.brakingField.value === '') {
      this.brakingField.setValue(
        getDefaultBrakingValue(
          this.filteredbrakingOptions,
          this.sbItem,
          this.speedField.value,
        ),
      );
      this.fg.markAsDirty();
    }
  }

  filterTractions(event: any) {
    const query = `${event.query}`.toUpperCase();
    this.tractionsOptionsFiltered = this.tractionsOptions
      ? this.tractionsOptions
          .filter((x) => x.name.includes(query))
          .map((x) => x.name)
      : [];
  }

  updateBrakingValue(e: any) {
    const prev = this.brakingField.value;

    this.updateBrakingOptionsOnSpeedChange(e.value);
    this.brakingField.setValue(
      getDefaultBrakingValue(
        this.filteredbrakingOptions,
        this.sbItem,
        this.speedField.value,
      ),
    );
    if (prev && prev !== '') this.brakingField.markAsDirty();
  }

  updateBrakingOptionsOnSpeedChange(v: string) {
    this.filteredbrakingOptions =
      !!v && v !== ''
        ? this.brakingOptions.filter((option) => option.includes(v))
        : this.brakingOptions;
  }
  getIsCodesValid() {
    return (
      this.formGroup.get(TrainCharSetKey.C1).valid &&
      this.formGroup.get(TrainCharSetKey.C2).valid &&
      this.formGroup.get(TrainCharSetKey.P1).valid &&
      this.formGroup.get(TrainCharSetKey.P2).valid
    );
  }
  getIsCodesDirty() {
    return (
      this.formGroup.get(TrainCharSetKey.C1).dirty ||
      this.formGroup.get(TrainCharSetKey.C2).dirty ||
      this.formGroup.get(TrainCharSetKey.P1).dirty ||
      this.formGroup.get(TrainCharSetKey.P2).dirty
    );
  }

  getError(field: string | PathCharSetKey, error: string | Array<string>) {
    let hasErr = false;

    if (typeof error !== 'string')
      error.forEach((e) => {
        if (
          !!this.formGroup?.get(field as string)?.errors &&
          !!this.formGroup?.get(field as string)?.errors[e]
        ) {
          hasErr = true;
        }
      });
    else hasErr = !!this.formGroup?.get(field as string)?.errors[error];
    return (
      !!this.formGroup?.get(field as string)?.errors &&
      hasErr &&
      !this.isValidFormSubmitted()
    );
  }

  preventSpaces(field: string) {
    if (!this.isValidFormSubmitted()) {
      const f = this.formGroup?.get(field);
      if (f.value === ' ') f.setValue('');
    }
  }

  preventNaN(e: KeyboardEvent, fieldName: string) {
    if (!this.isValidFormSubmitted()) {
      const pattern = /[A-Za-zÀ-ȕ()\[\]/^;:?=\-<>\\., &µ´%$€"¨*+~£]/;
      const v = e.key;
      const fc = this.formGroup.get(fieldName);

      if (v && v.length === 1 && pattern.test(v)) {
        fc.markAsDirty();
        fc.updateValueAndValidity();
        this.cd.detectChanges();
        e.preventDefault();
        fc.setErrors({
          pattern: true,
        });
        this.cd.detectChanges();
        setTimeout(() => {
          fc.updateValueAndValidity();
          this.cd.detectChanges();
        }, 5000);
      } else fc.updateValueAndValidity();
    }
  }

  changeTrainClass(e: any) {
    switch (e.value) {
      case TrainClass.Combined:
        // PC codes required
        this.onUpdatePcValidators.emit(true);
        break;
      default:
        // PC codes optional
        this.onUpdatePcValidators.emit(false);
    }
  }
  canBeSaved() {
    let hasOtherErrorThanRequired = false;
    const formgroup: any = {};

    Object.entries(this.formGroup.controls).forEach(([key, formControl]) => {
      this.getFormGroup(formgroup, key, formControl.value);

      if (
        formControl.errors &&
        Object.keys(formControl.errors).some((y) => y !== 'required')
      ) {
        hasOtherErrorThanRequired = true;
        return;
      }
    });
    /* 
    The form can be saved 
    - even if required fields are empty, and it has no other errors than those empty fields and if it's not pristine and if values changed 
    - if the save failed
    - if the user used the "reset to group values" button
    */

    return (
      (!hasOtherErrorThanRequired &&
        !this.formGroup.pristine &&
        !objectEquals(this.originalValues, formgroup)) ||
      this.getHasUpdateFailure() ||
      this.isResetTogroup
    );
  }

  resetToGroup() {
    if (!this.hasGroupValues) this.isResetTogroup = true;
    this.onResetDateCharsToGroup.emit();
  }

  seeOrEditGroup() {
    this.isResetTogroup = false;
    this.onGoFromEditedDateToGroup.emit(this.editedDate().pathDateId);
  }

  private getHasUpdateFailure() {
    return (
      !!this.updateFailureSbId && this.updateFailureSbId === this.sbItem.trainId
    );
  }

  private getFormGroup(formgroup: any, key: string, formValue: any) {
    if (
      typeof this.originalValues[key as keyof typeof this.originalValues] ===
      'undefined'
    )
      return;

    if (key === TrainCharSetKey.DANGEROUS_GOODS) {
      formgroup[key] = !formValue ? false : formValue;
    } else {
      formgroup[key] = !formValue ? '' : formValue;
    }
  }

  private getNumValue(values: any, cc: TrainCharSetKey) {
    return { [cc]: values[cc] !== '' ? parseInt(values[cc]) : 0 };
  }
}
