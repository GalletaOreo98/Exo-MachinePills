import { Injectable, signal } from '@angular/core';

/** Tomar la pildora revela Crypt en los menus */
@Injectable({ providedIn: 'root' })
export class PillService {
  readonly taken = signal(false);

  take(): void {
    this.taken.set(true);
  }
}
