import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'datesRange',
  standalone: true,
})

export class DatesRangePipe implements PipeTransform {
  dateFormat = 'dd-MM-yyyy';

  constructor(private datePipe: DatePipe) {}

  transform(datesRange: Date[] | null): string {
    if (!datesRange || !datesRange[0] || !datesRange[1]) {
      return '';
    }
    const startDate = this.datePipe.transform(datesRange[0], this.dateFormat);
    const endDate = this.datePipe.transform(datesRange[1], this.dateFormat);
    return `${startDate} - ${endDate}`;
  }
}
