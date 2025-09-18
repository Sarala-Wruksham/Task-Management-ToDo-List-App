import { Injectable, effect, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private static readonly KEY = 'task_theme_dark';
  private readonly storage: Storage | null = typeof localStorage !== 'undefined' ? localStorage : null;
  readonly dark = signal<boolean>((this.storage?.getItem(ThemeService.KEY) ?? '0') === '1');

  constructor() {
    effect(() => {
      const isDark = this.dark();
      if (typeof document !== 'undefined') {
        document.documentElement.dataset['theme'] = isDark ? 'dark' : 'light';
      }
      try { this.storage?.setItem(ThemeService.KEY, isDark ? '1' : '0'); } catch {}
    });
  }

  toggle(): void {
    this.dark.update(v => !v);
  }
}


