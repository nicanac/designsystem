import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatDateRange',
  standalone: true,
})

export class FormatDateRangePipe implements PipeTransform {
  dateFormat = 'dd-MM-yyyy';

  constructor(private datePipe: DatePipe) {}

  transform(dateRange: Date[] | null): string {
    if (!dateRange || (dateRange.length < 2) || !dateRange[1]) {
      return '';
    }
    const startDate = this.datePipe.transform(dateRange[0], this.dateFormat);
    const endDate = this.datePipe.transform(dateRange[1], this.dateFormat);
    return `${startDate} - ${endDate}`;
  }
}
