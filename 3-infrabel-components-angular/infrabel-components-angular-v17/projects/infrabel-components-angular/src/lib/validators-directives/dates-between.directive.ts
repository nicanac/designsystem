/* eslint-disable no-use-before-define */
import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidatorService } from '../validators/dates-validator.service';

@Directive({
  selector: '[infDatesBetween]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DatesBetweenDirective,
      multi: true
    }
  ]
})
export class DatesBetweenDirective implements Validator {
  @Input('infDatesBetween') range: Date[] = [];

  constructor(private datesValidator: DatesValidatorService) {}

  validate(control: AbstractControl): { [key: string]: any } | null {
    return this.datesValidator.between(this.range[0], this.range[1])(control);
  }
}
