import { Component, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { ChatbotEngineService } from './lib/services/chatbot-engine.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
  animations: [
    trigger('particleAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        query('.particle', [
          style({ transform: 'translate(0, 0) scale(0)', opacity: 1 }),
          stagger(40, [
            animate(
              '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
              style({ transform: 'translate(var(--tw-translate-x), var(--tw-translate-y)) scale(1)' }),
            ),
            animate('300ms ease-in', style({ opacity: 0, transform: 'scale(0)' })),
          ]),
        ]),
      ]),
    ]),
  ],
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  chatbotService = inject(ChatbotEngineService);
  messages$ = this.chatbotService.messages$;
  isTyping$ = this.chatbotService.isTyping$;
  message = '';

  // State untuk animasi
  isAnimating = false;
  particles = Array(12).fill(0); // 12 titik agar sebaran lebih ramai

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }

  // Logic untuk Toggle dengan Animasi Partikel
  async startToggle() {
    if (!this.chatbotService.isOpen) {
      this.isAnimating = true;
      // Delay agar partikel menyebar dulu sebelum jendela chat terbuka
      setTimeout(() => {
        this.isAnimating = false;
        this.chatbotService.toggle();
      }, 800);
    } else {
      this.chatbotService.toggle();
    }
  }

  sendQuickReply(text: string) {
    this.message = text;
    this.sendMessage();
  }

  sendMessage() {
    const trimmed = this.message.trim();
    if (!trimmed) return;
    this.chatbotService.addMessage(trimmed, false);
    this.message = '';
  }

  // Helper untuk posisi sebaran partikel ke segala arah
  getPosX(i: number): string {
    const angle = (i / this.particles.length) * 360;
    const radius = 100; // Jarak sebaran dalam pixel
    return Math.cos((angle * Math.PI) / 180) * radius + 'px';
  }

  getPosY(i: number): string {
    const angle = (i / this.particles.length) * 360;
    const radius = 100;
    return Math.sin((angle * Math.PI) / 180) * radius + 'px';
  }
}
