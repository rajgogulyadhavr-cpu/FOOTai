/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, RefreshCw, User, ShieldAlert } from 'lucide-react';
import { ChatMessage, Language } from '../types';
import { DICTIONARY } from '../data';

interface TextChatTabProps {
  language: Language;
}

const CHIPS_SUGGESTIONS = {
  en: [
    "How do I prevent foot ulcers?",
    "Why are my heels dry & cracked?",
    "What is diabetic neuropathy?",
    "How often should I wash my feet?"
  ],
  ta: [
    "பாதப் புண்ணை தடுப்பது எப்படி?",
    "பாத வெடிப்பு ஏன் ஏற்படுகிறது?",
    "நீரிழிவு நியூரோபதி என்றால் என்ன?",
    "பாதங்களை எவ்வளவு அடிக்கடி கழுவ வேண்டும்?"
  ]
};

export function TextChatTab({ language }: TextChatTabProps) {
  const d = DICTIONARY[language];
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: language === 'ta' 
        ? 'வணக்கம்! நான் உங்கள் புட்கார்டு AI உதவியாளர். பாதப் பராமரிப்பு, காயத்தைத் தடுத்தல் மற்றும் ஆரோக்கியமான பழக்கவழக்கங்கள் பற்றி என்னிடம் கேளுங்கள்.'
        : 'Hello! I am your FootGuard AI assistant. Ask me anything about diabetic foot care, wound prevention, symptoms, or health habits.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isPending, setIsPending] = useState<boolean>(false);
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to view bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isPending]);

  // Adjust welcome message dynamically when user toggles language
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome') {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: language === 'ta'
            ? 'வணக்கம்! நான் உங்கள் புட்கார்டு AI உதவியாளர். பாதப் பராமரிப்பு, காயத்தைத் தடுத்தல் மற்றும் ஆரோக்கியமான பழக்கவழக்கங்கள் பற்றி என்னிடம் கேளுங்கள்.'
            : 'Hello! I am your FootGuard AI assistant. Ask me anything about diabetic foot care, wound prevention, symptoms, or health habits.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [language]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isPending) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsPending(true);

    try {
      // Gather chat history for conversational awareness on the server
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
          language
        })
      });

      if (!response.ok) {
        throw new Error('Chat API returned an error.');
      }

      const data = await response.json();
      const modelReply: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        text: data.text || 'Could you please rephrase? I could not analyze that.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, modelReply]);
    } catch (err) {
      console.error(err);
      const errorReply: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        text: language === 'ta'
          ? 'மன்னிக்கவும், தகவல் பரிமாற்றத்தில் பிழை ஏற்பட்டது. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.'
          : 'Sorry, I encountered an operational error. Please check your internet connection and try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorReply]);
    } finally {
      setIsPending(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: language === 'ta'
          ? 'ஆவணம் சுத்தப்படுத்தப்பட்டது! பாதப் பராமரிப்பு பற்றி இப்போது என்னிடம் புதிய கேள்விகள் கேட்கலாம்.'
          : 'Conversation cleared! Ask me anything about diabetic foot health.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col h-full w-full font-sans" id="text-chat-stage">
      {/* Small Header info */}
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-slate-100" id="chat-header-row">
        <div className="flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="text-xs font-display font-bold text-slate-800 uppercase tracking-wide">
            {d.textTab} Companion
          </span>
        </div>
        <button
          onClick={handleClearHistory}
          className="p-1 px-2.5 rounded-xl border border-slate-200/60 hover:bg-slate-50 text-[10px] font-medium text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors"
          id="clear-chat-history"
        >
          <RefreshCw className="w-3 h-3" />
          {language === 'ta' ? 'அழி' : 'Clear'}
        </button>
      </div>

      {/* Messages Scrolling Container */}
      <div className="flex-1 overflow-y-auto pr-1 no-scrollbar space-y-3 min-h-[220px]" id="scrolling-chat-bubble-well">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2 max-w-[85%] ${
                isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
              id={`chat-msg-${m.id}`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                isUser ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-emerald-600 border border-slate-200'
              }`}>
                {isUser ? <User className="w-3.5 h-3.5" /> : 'AI'}
              </div>

              <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                isUser 
                  ? 'bg-gradient-to-tr from-emerald-500 to-emerald-400 text-white rounded-tr-none' 
                  : 'bg-white/70 border border-white/60 text-slate-700 rounded-tl-none'
              }`}>
                <p className="whitespace-pre-wrap">{m.text}</p>
                <span className={`block text-[8px] mt-1 text-right font-mono ${
                  isUser ? 'text-emerald-100' : 'text-slate-400'
                }`}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading skeleton */}
        {isPending && (
          <div className="flex items-start gap-2 max-w-[80%]" id="chat-loading-skeleton">
            <div className="w-6 h-6 rounded-full bg-slate-100 text-emerald-600 border border-slate-200 flex items-center justify-center shrink-0 text-[11px] font-bold animate-pulse">
              AI
            </div>
            <div className="p-3.5 bg-white/70 border border-white/60 rounded-2xl rounded-tl-none text-xs text-slate-400 shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={bottomRef} className="h-2" />
      </div>

      {/* Suggested Quick Question Chips list */}
      {messages.length < 3 && !isPending && (
        <div className="py-2 flex flex-wrap gap-1.5" id="suggestion-chips">
          {CHIPS_SUGGESTIONS[language].map((chip) => (
            <button
              key={chip}
              onClick={() => handleSendMessage(chip)}
              className="text-[10px] py-1 border border-slate-200/80 bg-white/40 hover:bg-white/80 transition-colors px-2.5 rounded-full text-slate-600 font-medium whitespace-nowrap scroll-smooth cursor-pointer leading-tight active:scale-95 duration-100"
              id={`chip-${chip.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Input Form Bar wrapper */}
      <form onSubmit={handleFormSubmit} className="mt-2.5 flex items-center gap-2" id="text-chat-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={d.textPlaceholder}
          disabled={isPending}
          className="flex-1 bg-white/40 border border-white/80 hover:bg-white/60 focus:bg-white/90 text-slate-700 outline-none text-xs rounded-2xl px-3.5 py-3 shadow-md shadow-slate-100/50 transition-all placeholder-slate-400 disabled:opacity-60"
          id="chat-text-input"
        />

        <button
          type="submit"
          disabled={!inputValue.trim() || isPending}
          className="w-10 h-10 shrink-0 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-all duration-150 shadow-md disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none active:scale-95"
          id="chat-send-btn"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
