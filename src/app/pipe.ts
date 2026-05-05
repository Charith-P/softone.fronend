import { Pipe, PipeTransform } from '@angular/core';
import { Task } from './Model/task.model';

@Pipe({
  name: 'statusCount',
  standalone: true
})
export class StatusCountPipe implements PipeTransform {
  transform(tasks: Task[], status: number): number {
    if (!tasks) return 0;
    return tasks.filter(t => t.status === status).length;
  }
}