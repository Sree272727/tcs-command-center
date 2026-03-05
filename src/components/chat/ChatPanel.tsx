import { useState, useRef, useEffect } from 'react';
import { Input, Button, Tag, Typography, Tooltip } from 'antd';
import {
  MessageSquare,
  X,
  Trash2,
  Send,
  Sparkles,
  Bot,
  User,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useChat } from '../../hooks/useChat';
import { useStore } from '../../store/useStore';
import type { ChatMessage } from '../../types';

const { Text } = Typography;
const { TextArea } = Input;

// ─── Message Bubble ─────────────────────────────────────────────────────────
function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 14,
        padding: '0 14px',
      }}
    >
      {!isUser && (
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginRight: 8,
            marginTop: 2,
          }}
        >
          <Bot size={15} color="#fff" />
        </div>
      )}
      <div
        style={{
          maxWidth: '82%',
          padding: '10px 14px',
          borderRadius: isUser ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
          background: isUser
            ? 'linear-gradient(135deg, #3B82F6, #2563EB)'
            : '#F3F4F6',
          color: isUser ? '#fff' : '#1a1a2e',
          fontSize: 13,
          lineHeight: 1.55,
          position: 'relative',
        }}
      >
        {isUser ? (
          <span>{message.content}</span>
        ) : (
          <div className="chat-markdown">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => (
                  <p style={{ margin: '0 0 8px', lineHeight: 1.55 }}>{children}</p>
                ),
                strong: ({ children }) => (
                  <strong style={{ fontWeight: 600, color: '#1a1a2e' }}>{children}</strong>
                ),
                table: ({ children }) => (
                  <div style={{ overflowX: 'auto', margin: '8px 0' }}>
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: 12,
                      }}
                    >
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '4px 8px',
                      borderBottom: '1px solid #E5E7EB',
                      fontWeight: 600,
                      fontSize: 11,
                      color: '#6B7280',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td
                    style={{
                      padding: '3px 8px',
                      borderBottom: '1px solid #F3F4F6',
                      fontSize: 12,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {children}
                  </td>
                ),
                ul: ({ children }) => (
                  <ul style={{ margin: '4px 0', paddingLeft: 18 }}>{children}</ul>
                ),
                li: ({ children }) => (
                  <li style={{ marginBottom: 3, fontSize: 12.5 }}>{children}</li>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div
            style={{
              marginTop: 8,
              paddingTop: 8,
              borderTop: '1px solid #E5E7EB',
            }}
          >
            <Text style={{ fontSize: 10, color: '#9CA3AF', display: 'block', marginBottom: 4 }}>
              Sources
            </Text>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {message.sources.map((s, i) => (
                <Tag
                  key={i}
                  style={{
                    fontSize: 10,
                    padding: '0 6px',
                    borderRadius: 4,
                    margin: 0,
                    lineHeight: '18px',
                  }}
                  color="blue"
                >
                  {s.title} ({Math.round(s.relevance * 100)}%)
                </Tag>
              ))}
            </div>
          </div>
        )}
        <div
          style={{
            fontSize: 10,
            color: isUser ? 'rgba(255,255,255,0.6)' : '#9CA3AF',
            textAlign: 'right',
            marginTop: 4,
          }}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
      {isUser && (
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginLeft: 8,
            marginTop: 2,
          }}
        >
          <User size={15} color="#fff" />
        </div>
      )}
    </div>
  );
}

// ─── Typing Indicator ───────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '0 14px', marginBottom: 14 }}>
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginRight: 8,
        }}
      >
        <Bot size={15} color="#fff" />
      </div>
      <div
        style={{
          background: '#F3F4F6',
          padding: '10px 16px',
          borderRadius: '14px 14px 14px 4px',
          display: 'flex',
          gap: 4,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#9CA3AF',
              animation: `typingDot 1.4s infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Export: Floating Chat Widget ──────────────────────────────────────
export default function ChatFloatingWidget() {
  const { chatPanelOpen, toggleChatPanel } = useStore();
  const { messages, isTyping, sendMessage, clearMessages, suggestedQuestions } =
    useChat();
  const [inputValue, setInputValue] = useState('');
  const [askedQuestions, setAskedQuestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    sendMessage(trimmed);
    setInputValue('');
  };

  return (
    <>
      {/* ── Floating Button ───────────────────────────────────── */}
      <button
        onClick={toggleChatPanel}
        className="chat-float-btn"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #1B2A4A, #3B82F6)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          ...(chatPanelOpen
            ? { boxShadow: '0 4px 16px rgba(0,0,0,0.2)', animation: 'none' }
            : {}),
        }}
      >
        <div
          style={{
            transition: 'transform 0.3s ease',
            transform: chatPanelOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {chatPanelOpen ? (
            <X size={24} color="#fff" />
          ) : (
            <MessageSquare size={24} color="#fff" />
          )}
        </div>
      </button>

      {/* ── Chat Widget Window ────────────────────────────────── */}
      <div
        style={{
          position: 'fixed',
          bottom: 92,
          right: 24,
          zIndex: 999,
          width: 420,
          height: 560,
          borderRadius: 16,
          background: '#fff',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: chatPanelOpen ? 1 : 0,
          transform: chatPanelOpen
            ? 'scale(1) translateY(0)'
            : 'scale(0.95) translateY(10px)',
          pointerEvents: chatPanelOpen ? 'auto' : 'none',
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          transformOrigin: 'bottom right',
        }}
      >
        {/* ── Header ─────────────────────────────────────── */}
        <div
          style={{
            background: 'linear-gradient(135deg, #1B2A4A, #2D3A5C)',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'rgba(251, 191, 36, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Sparkles size={17} color="#FBBF24" />
            </div>
            <div>
              <div
                style={{
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
              >
                Dashboard Intel
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>
                AI-powered insights
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <Tooltip title="Clear chat">
              <Button
                type="text"
                size="small"
                icon={<Trash2 size={14} color="rgba(255,255,255,0.6)" />}
                onClick={clearMessages}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              />
            </Tooltip>
          </div>
        </div>

        {/* ── Messages ───────────────────────────────────── */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            background: '#FAFBFC',
            paddingTop: 14,
          }}
        >
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* ── Suggested Questions ─────────────────────────── */}
        <div
          style={{
            padding: '8px 14px 4px',
            background: '#FAFBFC',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          {suggestedQuestions
            .filter((q) => !askedQuestions.includes(q))
            .map((q) => (
            <Tag
              key={q}
              style={{
                cursor: 'pointer',
                borderRadius: 12,
                fontSize: 11,
                padding: '2px 10px',
                lineHeight: '20px',
                border: '1px solid #E5E7EB',
                background: '#fff',
                color: '#3B82F6',
                transition: 'all 0.2s',
              }}
              onClick={() => {
                setAskedQuestions((prev) => [...prev, q]);
                sendMessage(q);
              }}
            >
              {q}
            </Tag>
          ))}
        </div>

        {/* ── Input Area ─────────────────────────────────── */}
        <div
          style={{
            padding: '10px 14px 12px',
            borderTop: '1px solid #F0F0F0',
            background: '#fff',
          }}
        >
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
            <TextArea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about your dashboard data..."
              autoSize={{ minRows: 1, maxRows: 3 }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              style={{
                borderRadius: 12,
                resize: 'none',
                fontSize: 13,
              }}
            />
            <Button
              type="primary"
              icon={<Send size={16} />}
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              style={{
                borderRadius: 10,
                height: 36,
                width: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            />
          </div>
          <Text
            type="secondary"
            style={{ fontSize: 10, display: 'block', marginTop: 4, textAlign: 'center', color: '#9CA3AF' }}
          >
            AI chatbot, not a live agent. Please verify info for accuracy.
          </Text>
        </div>
      </div>
    </>
  );
}
