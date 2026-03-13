'use client';

import { useState, useRef, useEffect } from 'react';
import { Character, api } from '@/lib/api';
import { Locale } from '@/lib/i18n';

interface Message {
  id: string;
  role: 'user' | 'character';
  content: string;
}

interface ChatInterfaceProps {
  character: Character;
  locale: Locale;
  onToggleLocale: () => void;
  t: (key: string) => string;
  onMessageLimitReached?: () => void;
}

export default function ChatInterface({ character, locale, onToggleLocale, t, onMessageLimitReached }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTalking, setIsTalking] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  const limitReachedRef = useRef(false);

  useEffect(() => {
    const greeting = locale === 'ja'
      ? `\u3053\u3093\u306b\u3061\u306f\u2661 ${character.name}\u3088\u3002\u4eca\u65e5\u306f\u3069\u3046\u3057\u305f\u306e\uff1f`
      : `Hi\u2661 I'm ${character.name}. What brings you here today?`;

    setMessages([{
      id: '0',
      role: 'character',
      content: greeting,
    }]);
  }, [character.name, locale]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTalking]);

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === 'ja' ? 'ja-JP' : 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTalking(true);

    setTimeout(() => {
      const response = api.getResponse(character.id, input, locale);
      const characterMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'character',
        content: response,
      };
      setMessages(prev => {
        const updated = [...prev, characterMessage];
        const aiReplyCount = updated.filter(m => m.role === 'character' && m.id !== '0').length;
        if (onMessageLimitReached && aiReplyCount >= 3 && !limitReachedRef.current) {
          limitReachedRef.current = true;
          setTimeout(() => onMessageLimitReached(), 0);
        }
        return updated;
      });

      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response);
        utterance.lang = locale === 'ja' ? 'ja-JP' : 'en-US';
        utterance.rate = 0.9;
        utterance.onend = () => setIsTalking(false);
        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => setIsTalking(false), 1000);
      }
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col chat-font" style={{ backgroundColor: 'var(--chat-bg-panel)', color: 'var(--chat-text-primary)' }}>
      {/* Stats header bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center justify-between">
        <span className="text-sm font-bold truncate" style={{ color: 'var(--chat-text-primary)' }}>{character.name}</span>
        <div className="flex items-center gap-3">
          {/* Colored bar */}
          <div className="flex w-20 h-2 rounded-full overflow-hidden">
            <div className="bg-[#ffb74d]" style={{ width: '40%' }} />
            <div className="bg-[#ffd54f]" style={{ width: '30%' }} />
            <div className="bg-[#81c784]" style={{ width: '30%' }} />
          </div>
          {/* Lv */}
          <div className="flex items-center gap-1 text-xs">
            <span style={{ color: '#e57373' }}>&#9829;</span>
            <span className="font-bold" style={{ color: 'var(--chat-text-secondary)' }}>Lv.5</span>
          </div>
          {/* CP */}
          <div className="flex items-center gap-1 text-xs">
            <span style={{ color: '#7e57c2' }}>&#9830;</span>
            <span className="font-bold" style={{ color: 'var(--chat-text-secondary)' }}>120 CP</span>
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div key={message.id}>
            {message.role === 'character' ? (
              /* Character message - left aligned */
              <div className="flex flex-col items-start">
                <span className="text-xs mb-1 ml-1" style={{ color: 'var(--chat-text-secondary)' }}>{character.name}</span>
                <div
                  className="max-w-[80%] px-4 py-3 rounded-2xl rounded-bl-sm"
                  style={{
                    backgroundColor: 'var(--chat-pink-light)',
                    border: '1px solid var(--chat-pink-border)',
                  }}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                {/* Speaker button + comment tag */}
                <div className="flex items-center gap-2 mt-1.5 ml-1">
                  <button
                    onClick={() => speakMessage(message.content)}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ backgroundColor: 'var(--chat-pink-light)', border: '1px solid var(--chat-pink-border)' }}
                    title="Speak"
                  >
                    <svg className="w-3.5 h-3.5" style={{ color: 'var(--chat-pink)' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  </button>
                  <button
                    className="text-xs px-2.5 py-0.5 rounded-full border hover:bg-pink-50 transition-colors"
                    style={{
                      color: 'var(--chat-pink)',
                      borderColor: 'var(--chat-pink-border)',
                      backgroundColor: 'white',
                    }}
                  >
                    {'\u30b3\u30e1\u30f3\u30c8\u266a'}
                  </button>
                </div>
              </div>
            ) : (
              /* User message - right aligned */
              <div className="flex flex-col items-end">
                <span className="text-xs mb-1 mr-1" style={{ color: 'var(--chat-text-secondary)' }}>
                  {locale === 'ja' ? '\u3042\u306a\u305f' : 'You'}
                </span>
                <div
                  className="max-w-[80%] px-4 py-3 rounded-2xl rounded-br-sm"
                  style={{
                    backgroundColor: 'var(--chat-cyan-light)',
                    border: '1px solid var(--chat-cyan-border)',
                  }}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTalking && (
          <div className="flex flex-col items-start">
            <span className="text-xs mb-1 ml-1" style={{ color: 'var(--chat-text-secondary)' }}>{character.name}</span>
            <div
              className="px-5 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5"
              style={{
                backgroundColor: 'var(--chat-pink-light)',
                border: '1px solid var(--chat-pink-border)',
              }}
            >
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: 'var(--chat-pink)',
                    animation: 'typingBounce 1.2s infinite',
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={logEndRef} />
      </div>

      {/* Input area */}
      <div className="bg-white border-t border-gray-100 p-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={limitReachedRef.current ? t('subscription.paywall.title') : t('user.chat.placeholder')}
            aria-label={t('user.chat.inputLabel')}
            disabled={limitReachedRef.current}
            className={`flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ${limitReachedRef.current ? 'text-gray-400 cursor-not-allowed' : ''}`}
            style={{ '--tw-ring-color': 'var(--chat-cyan)' } as React.CSSProperties}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || limitReachedRef.current}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            style={{ backgroundColor: 'var(--chat-cyan)' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-1" style={{ backgroundColor: '#f0e8dd' }}>
        <span className="text-[10px] text-gray-400">v0.1.0</span>
      </div>
    </div>
  );
}
