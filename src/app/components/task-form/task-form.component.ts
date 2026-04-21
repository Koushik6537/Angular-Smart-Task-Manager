import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  taskTitle: string = '';

  constructor(private taskService: TaskService) {}

  addTask() {
  if (this.taskTitle.trim()) {
    const newTask = {
      title: this.taskTitle
    };

    this.taskService.addTask(newTask).subscribe(() => {
      this.taskTitle = '';
      this.taskService.taskUpdated.next();
    });
  }
}
}