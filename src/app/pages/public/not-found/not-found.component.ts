import { Component, AfterViewInit, ElementRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css'],
  encapsulation: ViewEncapsulation.Emulated,
})
export class NotFoundComponent implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.animateWordSearch();
  }

  async animateWordSearch() {
    const sequence = [
      { class: 'one', delay: 1500 },
      { class: 'two', delay: 500 },
      { class: 'three', delay: 500 },
      { class: 'four', delay: 500 },
      { class: 'five', delay: 500 },
      { class: 'six', delay: 500 },
      { class: 'seven', delay: 500 },
      { class: 'eight', delay: 500 },
      { class: 'nine', delay: 500 },
      { class: 'ten', delay: 500 },
      { class: 'eleven', delay: 500 },
      { class: 'twelve', delay: 500 },
      { class: 'thirteen', delay: 500 },
      { class: 'fourteen', delay: 500 },
      { class: 'fifteen', delay: 500 },
    ];

    for (const item of sequence) {
      await this.wait(item.delay);
      const element = this.el.nativeElement.querySelector(`.${item.class}`);
      if (element) {
        element.classList.add('selected');
      }
    }
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
