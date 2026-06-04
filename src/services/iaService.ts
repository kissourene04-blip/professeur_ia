import api from './api';

type ConversationMessage = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
};

class IAService {
  private conversationHistory: ConversationMessage[] = [];
  private maxHistoryLength = 10;

  async askAssistant(prompt: string, language: string = 'fr') {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: prompt,
        timestamp: Date.now(),
      });

      // Keep history manageable
      if (this.conversationHistory.length > this.maxHistoryLength) {
        this.conversationHistory = this.conversationHistory.slice(-this.maxHistoryLength);
      }

      const response = await api.post('/ia/chat', {
        prompt,
        language,
        context: this.conversationHistory.slice(0, -1), // Send history except current message
      });

      // Add assistant response to history
      if (response.data?.response) {
        this.conversationHistory.push({
          role: 'assistant',
          content: response.data.response,
          timestamp: Date.now(),
        });
      }

      return response.data;
    } catch (err: any) {
      console.error('IA Service Error:', err?.response?.data || err?.message);
      // Return fallback response
      return {
        response: 'Désolé, je n\'ai pas pu traiter votre demande. Veuillez réessayer.',
        error: true,
      };
    }
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  getHistory() {
    return [...this.conversationHistory];
  }
}

export const iaService = new IAService();
export const askAssistant = (prompt: string, language: string) =>
  iaService.askAssistant(prompt, language);
