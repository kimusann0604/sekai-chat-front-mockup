'use client';

import { useState, useRef, useEffect } from 'react';
import { Character, api } from '@/lib/api';
import { Locale } from '@/lib/i18n';
import CharacterAnimation from './CharacterAnimation';
import LanguageSwitcher from './LanguageSwitcher';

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
  const [showLog, setShowLog] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  const limitReachedRef = useRef(false);

  // Derive the latest character message for voice text overlay
  const latestCharacterMessage = [...messages].reverse().find(m => m.role === 'character');

  useEffect(() => {
    // Load initial greeting
    const greeting = locale === 'ja'
      ? `こんにちは♡ ${character.name}よ。今日はどうしたの？`
      : `Hi♡ I'm ${character.name}. What brings you here today?`;

    setMessages([{
      id: '0',
      role: 'character',
      content: greeting,
    }]);
  }, [character.name, locale]);

  useEffect(() => {
    if (showLog && logEndRef.current) {
      const container = logEndRef.current.parentElement;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }
  }, [messages, showLog]);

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

    // Get response
    setTimeout(() => {
      const response = api.getResponse(character.id, input, locale);
      const characterMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'character',
        content: response,
      };
      setMessages(prev => {
        const updated = [...prev, characterMessage];
        // Count AI replies excluding greeting (id '0')
        const aiReplyCount = updated.filter(m => m.role === 'character' && m.id !== '0').length;
        if (onMessageLimitReached && aiReplyCount >= 3 && !limitReachedRef.current) {
          limitReachedRef.current = true;
          // Call on next tick to avoid state update during render
          setTimeout(() => onMessageLimitReached(), 0);
        }
        return updated;
      });

      // Speak if voice is enabled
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
    <div className="relative flex flex-col h-[calc(100dvh-16rem)] md:h-[calc(100dvh-8rem)] min-h-[400px]">
      {/* Center-aligned novel game layout */}
      <div className="flex-1 flex flex-col w-full relative">
        {/* Chat log toggle button */}
        <button
          onClick={() => setShowLog(!showLog)}
          className="absolute top-3 right-3 z-30 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full p-3 shadow-sm hover:bg-gray-50 transition-colors"
          aria-label={showLog ? t('user.chat.hideLog') : t('user.chat.showLog')}
          title={showLog ? t('user.chat.hideLog') : t('user.chat.showLog')}
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {showLog ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            )}
          </svg>
        </button>

        {/* Character area -- visual centerpiece, full width */}
        <div className="flex-1 min-h-0">
          <div className="h-full">
            <CharacterAnimation
              imageUrl={character.imageUrl}
              name={character.name}
              isTalking={isTalking}
              voiceText={latestCharacterMessage?.content}
            />
          </div>
        </div>

        {/* Text input area */}
        <div className="p-3 pt-2">
          <div className="max-w-4xl mx-auto flex gap-3 bg-white rounded-xl shadow-sm p-2 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={limitReachedRef.current ? t('subscription.paywall.title') : t('user.chat.placeholder')}
              aria-label={t('user.chat.inputLabel')}
              disabled={limitReachedRef.current}
              className={`flex-1 px-3 py-2 text-sm focus:outline-none bg-transparent ${limitReachedRef.current ? 'text-gray-400 cursor-not-allowed' : ''}`}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || limitReachedRef.current}
              className="btn-gradient px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {t('user.chat.send')}
            </button>
          </div>
        </div>
      </div>

      {/* Toggleable chat log panel -- overlay */}
      {showLog && (
        <div className="absolute inset-0 z-20 flex items-stretch justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setShowLog(false)}
          />

          {/* Log panel -- right side on desktop, full-width bottom sheet on mobile */}
          <div className="relative w-full sm:w-96 sm:ml-auto bg-white/95 backdrop-blur-md border-l border-gray-200 flex flex-col
                          sm:rounded-none rounded-t-2xl sm:rounded-t-none
                          max-h-full sm:max-h-full
                          mt-auto sm:mt-0">
            {/* Log header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm">{t('user.chat.showLog')}</h3>
              <div className="flex items-center gap-2">
                <LanguageSwitcher locale={locale} onToggle={onToggleLocale} />
                <button
                  onClick={() => setShowLog(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                  aria-label={t('user.chat.hideLog')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-teal-500 to-secondary text-white rounded-tr-md'
                        : 'bg-white border border-gray-100 shadow-sm rounded-tl-md'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
