import {
  Component,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
  @Input() task!: Task;

  @Output() taskUpdated = new EventEmitter();
  @Output() taskDeleted = new EventEmitter();

  editing = false;

  name = '';
  priority = '';

  startEdit() {
    this.editing = true;
    this.name = this.task.name;
    this.priority = this.task.priority;
  }

  save() {
    this.taskUpdated.emit({
      id: this.task.id,
      name: this.name,
      priority: this.priority,
    });

    this.editing = false;
  }
}