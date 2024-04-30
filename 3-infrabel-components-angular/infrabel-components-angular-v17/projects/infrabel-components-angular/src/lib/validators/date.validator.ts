import { AbstractControl, ValidatorFn } from '@angular/forms';

export class DateValidators {
  static range(min: Date, max: Date): ValidatorFn {
    return (c: AbstractControl): { [key: string]: boolean } | null => {
      if (c.value && (c.value < min || c.value > max)) {
        return { range: true };
      }
      return null;
    };
  }

  static validate(): ValidatorFn {
    return (c: AbstractControl): { [key: string]: boolean }  | null => {
      const input = new Date(c.value);
      if (!input || isNaN(input.getTime())) {
        return { invalidDate: true };
      }
      return null;
    };
  }
}
