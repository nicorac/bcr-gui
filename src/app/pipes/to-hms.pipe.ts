import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toHms',
})
export class ToHmsPipe implements PipeTransform {

  transform(totalSeconds: number): string {
    return toHms(totalSeconds);
  }

}

export function toHms(totalSeconds: number): string {
  // round first, so that 59.96 becomes 1:00 instead of 0:60
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  let result = `${minutes
    .toString()
    .padStart(1, '0')}:${seconds.toString().padStart(2, '0')}`;
  if (!!hours) {
    result = `${hours.toString()}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return result;
}
