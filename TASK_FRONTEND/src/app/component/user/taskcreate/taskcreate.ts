import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../services/task.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-taskcreate',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './taskcreate.html',
  styleUrls: ['./taskcreate.css']
})
export class Taskcreate {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly taskService = inject(TaskService);
  private readonly toast = inject(ToastService);

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    dueDate: ['', Validators.required],
    priority: ['medium', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, description, dueDate, priority } = this.form.getRawValue();
    this.taskService.addTask({
      title: title!,
      description: description!,
      dueDate: dueDate!,
      priority: priority as any
    });
    this.toast.success('Task created');
    this.router.navigateByUrl('/user/tasklist');
  }
}
