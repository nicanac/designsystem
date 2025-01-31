import { DatePipe } from '@angular/common';
import { DatesRangePipe } from './dates-range.pipe';

describe('DatesRangePipe', () => {
  let datePipe: DatePipe;
  let pipe: DatesRangePipe;

  beforeEach(() => {
    datePipe = new DatePipe('en-US');
    pipe = new DatesRangePipe(datePipe);
  });

  it('should return empty if range of dates null', () => {
    expect(pipe.transform(null)).toEqual('');
  });

  it('should return empty if only one date', () => {
    expect(pipe.transform([new Date(2024, 2, 18)])).toEqual('');
  });

  it('should return empty if first date null', () => {
    expect(pipe.transform([null, new Date(2024, 2, 18)])).toEqual('');
  });

  it('should return empty if second date null', () => {
    expect(pipe.transform([new Date(2024, 2, 18), null])).toEqual('');
  });

  it('should transform input correctly if range of two dates not null', () => {
    const dateFormat = 'dd-MM-yyyy';
    const datesRange = [new Date(2024, 2, 18), new Date(2024, 2, 20)];
    const expectedValue = `${datePipe.transform(
      datesRange[0],
      dateFormat,
    )} - ${datePipe.transform(datesRange[1], dateFormat)}`;
    expect(pipe.transform(datesRange)).toEqual(expectedValue);
  });
});

