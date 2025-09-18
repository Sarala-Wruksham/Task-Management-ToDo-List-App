import { Component, computed, inject } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule, NgFor],
  templateUrl: './toast-container.html',
  styleUrls: ['./toast-container.css']
})
export class ToastContainer {
  private readonly toast = inject(ToastService);
  readonly toasts = computed(() => this.toast.toasts());

  dismiss(id: number): void {
    this.toast.dismiss(id);
  }
}


