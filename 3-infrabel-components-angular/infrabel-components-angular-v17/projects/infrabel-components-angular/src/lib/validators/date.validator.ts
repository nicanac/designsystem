import { AbstractControl, ValidatorFn } from '@angular/forms';

export class DateValidators {

  static isArrayofDates(value: any): boolean {
    if (Array.isArray(value)) {
      return value.every(item => item instanceof Date);
    }
    return false;
  }

  static validate(): ValidatorFn {
    return (c: AbstractControl): { [key: string]: any } | null => {
      if (c.value instanceof Date) {
        if (!isNaN(c.value.getTime())) {
          return { invalidDate: { value: c.value } };
        }
      } else if (Array.isArray(c.value)) {
        for (const date of c.value) {
          if (!isNaN(date.getTime(c.value))) {
            return { invalidDate: { value: date } };
          }
        }
      }
      return null;
    };
  }

  static between(min: Date, max: Date): ValidatorFn {
    return (c: AbstractControl): { [key: string]: any } | null => {
      if (c.value instanceof Date) {
        if (c.value && (c.value < min || c.value > max)) {
          return { between: { value: c.value } };
        }
      } else if (this.isArrayofDates(c.value)) {
        const dates = c.value as Date[];
        if (!dates || dates.length !== 2) {
          return { between: { value: c.value } };
        }
        for (const date of c.value) {
          if (date && (date < min || date > max)) {
            return { between: { value: date } };
          }
        }
      }
      return null;
    };
  }

  static range(): ValidatorFn {
    return (c: AbstractControl): { [key: string]: boolean } | null => {
      if (this.isArrayofDates(c.value)) {
        const dates = c.value as Date[];
        if (!dates || dates.length !== 2) {
          return { range: true };
        }
        const date1 = dates[0];
        const date2 = dates[1];
        if (date1 && date2 && date1 > date2) {
          return { range: true };
        }
      }
      return null;
    };
  }
}
