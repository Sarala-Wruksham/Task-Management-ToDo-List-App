import { Injectable, computed, signal } from '@angular/core';

export interface AuthUser {
  email: string;
  name?: string;
  role: 'user' | 'admin';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private static readonly STORAGE_KEY = 'task_auth_user';
  private static readonly USERS_KEY = 'task_auth_users';
  private readonly storage: Storage | null = typeof localStorage !== 'undefined' ? localStorage : null;
  private readonly initialUser: AuthUser | null = (() => {
    try {
      const raw = this.storage?.getItem(AuthService.STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  readonly currentUser = signal<AuthUser | null>(this.initialUser);
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'admin');

  signup(email: string, password: string, name?: string): boolean {
    if (!email || !password) return false;
    const users = this.readUsers();
    if (users[email]) return false; // already exists
    users[email] = { password, name: name || 'User' } as any;
    this.writeUsers(users);
    const user: AuthUser = { email, name, role: 'user' };
    this.setUser(user);
    return true;
  }

  loginUser(email: string, password: string): boolean {
    if (!email || !password) return false;
    const users = this.readUsers();
    const record = users[email];
    if (!record || record.password !== password) return false;
    const user: AuthUser = { email, name: record.name, role: 'user' };
    this.setUser(user);
    return true;
  }

  loginAdmin(email: string, password: string): boolean {
    const ok = email === 'admin123@gmail.com' && password === 'Admin123';
    if (!ok) return false;
    const user: AuthUser = { email, role: 'admin' };
    this.setUser(user);
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    try { this.storage?.removeItem(AuthService.STORAGE_KEY); } catch {}
  }

  private setUser(user: AuthUser): void {
    this.currentUser.set(user);
    try { this.storage?.setItem(AuthService.STORAGE_KEY, JSON.stringify(user)); } catch {}
  }

  private readUsers(): Record<string, { password: string; name?: string }> {
    try {
      const raw = this.storage?.getItem(AuthService.USERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private writeUsers(users: Record<string, { password: string; name?: string }>): void {
    try { this.storage?.setItem(AuthService.USERS_KEY, JSON.stringify(users)); } catch {}
  }
}


