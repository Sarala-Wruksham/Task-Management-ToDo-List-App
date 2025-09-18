import { Component, computed, inject } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService, TaskItem } from '../../../services/task.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-tasklist',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, RouterLink],
  templateUrl: './tasklist.html',
  styleUrls: ['./tasklist.css']
})
export class Tasklist {
  private readonly taskService = inject(TaskService);
  private readonly toast = inject(ToastService);
  readonly tasks = computed<TaskItem[]>(() => this.taskService.tasks());

  delete(id: number): void {
    this.taskService.deleteTask(id);
    this.toast.info('Task deleted');
  }
}
