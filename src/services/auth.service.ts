import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);
  isLoggedIn = computed(() => this.currentUser() !== null);

  login(email: string, password_unused: string): boolean {
    // Mock login logic
    if (email) {
      this.currentUser.set({ id: 1, email: email });
      return true;
    }
    return false;
  }

  register(email: string, password_unused: string): boolean {
    // Mock register logic
    if (email) {
      this.currentUser.set({ id: Date.now(), email: email });
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
  }
}
