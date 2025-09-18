import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService, TaskItem } from '../../../services/task.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-taskedit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './taskedit.html',
  styleUrls: ['./taskedit.css']
})
export class Taskedit implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TaskService);
  private readonly toast = inject(ToastService);

  taskId: number | null = null;
  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    dueDate: ['', Validators.required],
    priority: ['medium', Validators.required],
    status: ['Pending', Validators.required]
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const idStr = params.get('id');
      this.taskId = idStr ? Number(idStr) : null;
      const task = this.taskId ? this.taskService.getTaskById(this.taskId) : undefined;
      if (!task) {
        this.router.navigateByUrl('/user/tasklist');
        return;
      }
      this.form.patchValue(task as TaskItem);
    });
  }

  submit(): void {
    if (this.form.invalid || this.taskId == null) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.taskService.updateTask(this.taskId, {
      title: value.title ?? undefined,
      description: value.description ?? undefined,
      dueDate: value.dueDate ?? undefined,
      priority: (value.priority as any) ?? undefined,
      status: (value.status as any) ?? undefined
    });
    this.toast.success('Task updated');
    this.router.navigateByUrl('/user/tasklist');
  }
}
