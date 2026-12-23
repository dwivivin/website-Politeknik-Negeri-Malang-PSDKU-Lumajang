// src/app/shared/utils/observer-utils.ts
import { ElementRef, ChangeDetectorRef, QueryList } from '@angular/core';

/**
 * Fungsi untuk mengamati SATU elemen
 * @param elementRef Element yang ingin diamati
 * @param callback Fungsi yang dijalankan saat elemen terlihat
 * @param threshold Seberapa banyak elemen terlihat sebelum trigger (0.1 - 1.0)
 */
export function observeElement(elementRef: ElementRef, callback: () => void, threshold: number = 0.2): void {
  if (!elementRef?.nativeElement) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback(); // Jalankan aksi (misal: ubah state jadi visible)
          observer.disconnect(); // Stop mengamati agar hemat memori
        }
      });
    },
    { threshold },
  );

  observer.observe(elementRef.nativeElement);
}

/**
 * Fungsi untuk mengamati BANYAK elemen sekaligus (Array/QueryList)
 * Berguna untuk list item, card, dll.
 */
export function observeArray(
  elements: QueryList<ElementRef> | ElementRef[],
  callback: (index: number) => void,
  threshold: number = 0.2,
): void {
  elements.forEach((item, index) => {
    if (!item?.nativeElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          callback(index);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(item.nativeElement);
  });
}
