import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dashPipe',
    standalone: true

})
export class DashPipePipe implements PipeTransform {
  transform(value: string): string {
    let str = "1234567890123456";

    let result = str.replace(/(.{4})/g, '$1-').replace(/-$/, '');
    return result;
  }
}
