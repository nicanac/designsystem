import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'firstCap',
  standalone: true,
})
export class FirstCapPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return value;
    return value.substring(0, 1).toUpperCase() + value.substring(1);
  }
}
