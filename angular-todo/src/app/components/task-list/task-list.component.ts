import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];

  @Output() taskUpdated = new EventEmitter();
  @Output() taskDeleted = new EventEmitter();

  trackByTaskId(index: number, task: Task): string {
    return task.id;
  }
}