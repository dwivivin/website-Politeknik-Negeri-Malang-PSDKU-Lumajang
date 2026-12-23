import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  isLoading = signal<boolean>(false);

  show() {
    this.isLoading.set(true);

    // SAFETY NET: Matikan otomatis setelah 8 detik jika lupa dimatikan
    // Ini mencegah loader nyangkut selamanya
    setTimeout(() => {
      if (this.isLoading()) {
        this.isLoading.set(false);
      }
    }, 8000);
  }

  hide() {
    this.isLoading.set(false);
  }
}
