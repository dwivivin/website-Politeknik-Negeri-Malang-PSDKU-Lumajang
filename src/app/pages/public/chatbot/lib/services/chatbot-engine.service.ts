import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ChatMessage } from '../models/chatbot.model';
import { KNOWLEDGE_BASE } from '../constants/knowledge-base';

@Injectable({ providedIn: 'root' })
export class ChatbotEngineService {
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([
    { text: 'Halo 👋 Saya ChatBot Polinema. Ada yang bisa saya bantu?', isBot: true, timestamp: new Date() },
  ]);

  messages$ = this.messagesSubject.asObservable();
  // Quick replies tetap dipertahankan
  private isTypingSubject = new BehaviorSubject<boolean>(false);
  isTyping$ = this.isTypingSubject.asObservable();

  isOpen = false;
  quickReplies = [
    { text: 'Info Beasiswa', icon: 'award' },
    { text: 'Jadwal Kuliah', icon: 'calendar' },
    { text: 'Cara Daftar', icon: 'user-plus' },
  ];

  toggle() {
    this.isOpen = !this.isOpen;
  }

  addMessage(text: string, isBot = false) {
    const newMessage: ChatMessage = { text, isBot, timestamp: new Date() };
    this.messagesSubject.next([...this.messagesSubject.value, newMessage]);

    if (!isBot) {
      this.generateBotResponse(text);
    }
  }

  private generateBotResponse(userInput: string) {
    const input = userInput.toLowerCase();
    this.isTypingSubject.next(true);
    // Logika pencarian di Knowledge Base
    const match = KNOWLEDGE_BASE.find((source) => source.keywords.some((keyword) => input.includes(keyword)));

    const responseText = match
      ? match.response
      : 'Mohon maaf, saya belum memahami pertanyaan tersebut. Bisa tanyakan tentang Visi, Prodi, atau Beasiswa? 😊';

    // Simulasi delay bot berpikir
    setTimeout(() => {
      this.addMessage(responseText, true);
      this.isTypingSubject.next(false);
    }, 1500);
  }
}
