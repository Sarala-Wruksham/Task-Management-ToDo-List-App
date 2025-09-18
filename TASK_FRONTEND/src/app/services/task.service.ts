import { Injectable, effect, signal } from '@angular/core';

export interface TaskItem {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string; // ISO date string
  status: 'Pending' | 'Completed';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly storage: Storage | null = typeof localStorage !== 'undefined' ? localStorage : null;
  private readonly nextId = signal(4);
  readonly tasks = signal<TaskItem[]>(this.loadInitial());

  constructor() {
    effect(() => {
      try { this.storage?.setItem('task_items', JSON.stringify(this.tasks())); } catch {}
    });
    const maxId = this.tasks().reduce((m, t) => Math.max(m, t.id), 3);
    this.nextId.set(maxId + 1);
  }

  private loadInitial(): TaskItem[] {
    try {
      const raw = this.storage?.getItem('task_items');
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 1, title: 'Finish Project Report', description: 'Complete the final report for the task management project', priority: 'high', dueDate: '2025-09-20', status: 'Pending' },
      { id: 2, title: 'Update Documentation', description: 'Update README and API documentation', priority: 'medium', dueDate: '2025-09-18', status: 'Completed' },
      { id: 3, title: 'Team Meeting', description: 'Discuss project milestones with the team', priority: 'low', dueDate: '2025-09-17', status: 'Pending' }
    ];
  }

  addTask(partial: Omit<TaskItem, 'id' | 'status'> & { status?: TaskItem['status'] }): TaskItem {
    const task: TaskItem = {
      id: this.nextId(),
      title: partial.title,
      description: partial.description,
      priority: partial.priority,
      dueDate: partial.dueDate,
      status: partial.status ?? 'Pending'
    };
    this.tasks.update(current => [...current, task]);
    this.nextId.update(v => v + 1);
    return task;
  }

  getTaskById(id: number): TaskItem | undefined {
    return this.tasks().find(t => t.id === id);
  }

  updateTask(id: number, update: Partial<Omit<TaskItem, 'id'>>): void {
    this.tasks.update(list => list.map(t => (t.id === id ? { ...t, ...update } : t)));
  }

  deleteTask(id: number): void {
    this.tasks.update(list => list.filter(t => t.id !== id));
  }
}


