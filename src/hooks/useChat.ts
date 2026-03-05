import { useState, useCallback } from 'react';
import type { ChatMessage } from '../types';
import { knowledgeBase, type KnowledgeEntry } from '../data/dashboardKnowledgeBase';

// ─── Improved keyword-matching engine ────────────────────────────────────────
function findBestMatch(userMessage: string): KnowledgeEntry | null {
  const lowerMsg = userMessage.toLowerCase();
  const msgWords = lowerMsg.split(/\s+/).filter((w) => w.length > 2);
  let bestMatch: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;

    // 1. Question similarity — compare significant words in entry.question
    const questionWords = entry.question
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 3);
    for (const qw of questionWords) {
      if (lowerMsg.includes(qw)) {
        score += 3;
      }
    }

    // 2. Keyword matching — multi-word phrases weighted much higher
    for (const keyword of entry.keywords) {
      if (lowerMsg.includes(keyword)) {
        const wordCount = keyword.split(' ').length;
        score += wordCount >= 2 ? wordCount * 5 : 2;
      }
    }

    // 3. ID-based boost for highly specific matches
    const idParts = entry.id.split('-');
    for (const part of idParts) {
      if (part.length > 3 && lowerMsg.includes(part)) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestScore >= 3 ? bestMatch : null;
}

// ─── Fallback response ──────────────────────────────────────────────────────
const fallbackResponse = {
  content: `I can help you explore TCS Command Center data. Try asking about:\n\n- **Search** — "What are the search metrics?" or "What's trending?"\n- **Chat** — "How is AI chat performing?"\n- **Features** — "What features are available?"\n- **Customers** — "Who are the top subscribers?" or "Who is at risk?"\n- **Platform** — "What's the platform health?" or "Session trends?"\n- **Overview** — "Give me a summary" or "What needs attention?"`,
  sources: [] as { title: string; relevance: number }[],
};

// ─── Hook ───────────────────────────────────────────────────────────────────
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        '**Welcome to Dashboard Intel!** 📊\n\nI can answer questions about your TCS Command Center data — Search, Chat, Features, Customers, and Platform Health.\n\nPick a suggested question below or ask your own!',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const getResponse = useCallback((userMessage: string) => {
    const match = findBestMatch(userMessage);
    if (match) {
      return { content: match.answer, sources: match.sources };
    }
    return fallbackResponse;
  }, []);

  const sendMessage = useCallback(
    (content: string) => {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      const delay = 600 + Math.random() * 800;

      setTimeout(() => {
        const response = getResponse(content);
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.content,
          timestamp: new Date().toISOString(),
          sources: response.sources.length > 0 ? response.sources : undefined,
        };

        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
      }, delay);
    },
    [getResponse]
  );

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: 'Chat cleared. Ask me anything about your dashboard data!',
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const suggestedQuestions = [
    'Give me an overall dashboard summary',
    'What are the trending search topics?',
    'Which organizations are at risk?',
    'How is AI chat performing?',
    'What content gaps need attention?',
  ];

  return {
    messages,
    isTyping,
    sendMessage,
    clearMessages,
    suggestedQuestions,
  };
}
