import { Component } from '@angular/core';
import { Task } from './models/task';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  tasks: Task[] = [];

  generateTasks(count: number): Task[] {
    return Array.from({ length: count }, (_, index) => ({
      id: crypto.randomUUID(),
      name: `Task ${index + 1}`,
      priority: ['High', 'Medium', 'Low'][index % 3],
    }));
  }

  loadTasks(count: number): void {
    const start = performance.now();

    this.tasks = this.generateTasks(count);

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(
        `Initial Render (${count} tasks): ${(end - start).toFixed(2)} ms`
      );
    });
  }

  addTask(task: { name: string; priority: string }): void {
  if (!task.name.trim()) return;

  this.tasks = [
    ...this.tasks,
    {
      id: crypto.randomUUID(),
      name: task.name,
      priority: task.priority,
    },
  ];
}

  updateTask(taskId: string, name: string, priority: string): void {
    this.tasks = this.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            name,
            priority,
          }
        : task
    );
  }

  deleteTask(taskId: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  update50Tasks(): void {
    const start = performance.now();

    this.tasks = this.tasks.map((task, index) =>
      index < 50
        ? {
            ...task,
            name: `${task.name} (Updated)`,
          }
        : task
    );

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(
        `Update 50 Tasks: ${(end - start).toFixed(2)} ms`
      );
    });
  }

  delete50Tasks(): void {
    const start = performance.now();

    this.tasks = this.tasks.slice(50);

    requestAnimationFrame(() => {
      const end = performance.now();

      console.log(
        `Delete 50 Tasks: ${(end - start).toFixed(2)} ms`
      );
    });
  }

  trackByTaskId(index: number, task: Task): string {
    return task.id;
  }
}