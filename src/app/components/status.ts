import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-status',
  standalone: true,
  imports: [NgClass],
  template: `
    <span class="px-2 py-1 rounded-full text-xs font-bold" [ngClass]="badgeClass">
      {{ status }}
    </span>
  `,
})
export class StatusComponent {
  @Input() status: string | null | undefined = '';

  get badgeClass(): string {
    switch (this.status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Pending_Update':
        return 'bg-yellow-100 text-yellow-700';
      case 'Approved':
        return 'bg-green-100 text-green-700';
      case 'Rejected':
        return 'bg-red-100 text-red-700';
      case 'Pending_Delete':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  }
}
