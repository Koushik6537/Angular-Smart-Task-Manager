import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {

  tasks: any[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
  this.loadTasks();

  this.taskService.taskUpdated.subscribe(() => {
    this.loadTasks();
  });
}

  loadTasks() {
    this.taskService.getTasks().subscribe((data: any[]) => {
      this.tasks = data;
    });
  }

  deleteTask(id: number) {
  this.taskService.deleteTask(id).subscribe(() => {
    this.loadTasks();
  });
}
}