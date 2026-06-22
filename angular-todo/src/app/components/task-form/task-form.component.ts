import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent {

  taskName = '';
  priority = 'Medium';

  @Output() taskAdded = new EventEmitter<{
    name: string;
    priority: string;
  }>();

  addTask(): void {
    this.taskAdded.emit({
      name: this.taskName,
      priority: this.priority,
    });

    this.taskName = '';
    this.priority = 'Medium';
  }
}