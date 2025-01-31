import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

/**
 * Custom pipe that transforms an array of two dates into a formatted date range string `${startDate} - ${endDate}`.
 */
@Pipe({
  name: 'datesRange',
  standalone: true,
})
export class DatesRangePipe implements PipeTransform {
  dateFormat = 'dd-MM-yyyy';

  constructor(private datePipe: DatePipe) {}

  /**
   * Transforms an array of two dates into a formatted date range string.
   * @param datesRange - The array of two dates.
   * @returns The formatted date range string.
   */
  transform(datesRange: Date[] | null): string {
    if (!datesRange?.[0] || !datesRange?.[1]) {
      return '';
    }
    const startDate = this.datePipe.transform(datesRange[0], this.dateFormat);
    const endDate = this.datePipe.transform(datesRange[1], this.dateFormat);
    return `${startDate} - ${endDate}`;
  }
}

