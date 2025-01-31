import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';

/**
 * A validator service which can be used in a reactive form to validate a date or a dates range.
 */
@Injectable({
  providedIn: 'root',
})
export class DatesValidatorService {
  /**
   * Validates if the value of a control is between the specified minimum and maximum dates.
   * @param min The minimum date allowed.
   * @param max The maximum date allowed.
   * @returns A validator function that returns an object with the `between` property if the value is not between the specified dates, or `null` if the value is valid.
   */
  between(min: Date, max: Date): ValidatorFn {
    return (c: AbstractControl): { [key: string]: any } | null => {
      if (c.value instanceof Date) {
        if (c.value && (c.value < min || c.value > max)) {
          return { between: { value: c.value } };
        }
      } else if (this.isArrayofDates(c.value)) {
        const dates = c.value as Date[];
        if (dates?.length !== 2) {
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

  /**
   * Validates if the value of a control represents a valid dates range.
   * @returns A validator function that returns an object with the `range` property if the value is not a valid dates range, or `null` if the value is valid.
   */
  range(): ValidatorFn {
    return (c: AbstractControl): { [key: string]: boolean } | null => {
      if (this.isArrayofDates(c.value)) {
        const dates = c.value as Date[];
        if (dates?.length !== 2) {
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

  /**
   * Checks if a value is an array of dates.
   * @param value The value to check.
   * @returns `true` if the value is an array of dates, `false` otherwise.
   */
  private isArrayofDates(value: any): boolean {
    if (Array.isArray(value)) {
      return value.every((item) => item instanceof Date);
    }
    return false;
  }
}
