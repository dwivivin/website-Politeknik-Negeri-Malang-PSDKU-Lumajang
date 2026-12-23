export interface ChatMessage {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export interface KnowledgeSource {
  keywords: string[];
  response: string;
}
