/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, RefreshCw, User, ShieldAlert } from 'lucide-react';
import { ChatMessage, Language } from '../types';
import { DICTIONARY } from '../data';

<<<<<<< HEAD
async function fetchWithRetry(url: string, options: RequestInit, retries = 2, delay = 600): Promise<Response> {
  try {
    const response = await fetch(url, options);
    if (!response.ok && response.status >= 500 && retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }
    return response;
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }
    throw error;
  }
}

=======
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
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

<<<<<<< HEAD
function getLocalChatResponse(message: string, language: Language): string {
  const msg = message.toLowerCase();
  const isTa = language === 'ta';

  if (msg.includes('புண்') || msg.includes('காயம்') || msg.includes('lesion') || msg.includes('wound') || msg.includes('ulcer') || msg.includes('blister') || msg.includes('cut')) {
    return isTa 
      ? 'பாதத்தில் காயம் அல்லது புண் இருந்தால், உடனே சுத்தமான பஞ்சு கொண்டு துடைத்துக் கட்டுப் போடுங்கள். அதன் மேல் அழுத்தம் தராமல், 24 மணிநேரத்திற்குள் சர்க்கரை நோய் சிறப்பு மருத்துவரை நேரில் அணுகுங்கள்.'
      : 'If you have an active foot wound or ulcer, keep the area dry, sterile and dressed. Avoid walking on it, and consult a qualified diabetologist or professional wound care specialist within 24 hours.';
  }
  
  if (msg.includes('மரத்து') || msg.includes('திமிர்') || msg.includes('neuropathy') || msg.includes('numb') || msg.includes('tingl') || msg.includes('எரிச்சல்') || msg.includes('சுருக்')) {
    return isTa
      ? 'பாதம் மரத்துப்போவது நீரிழிவு நியூரோபதியின் அறிகுறி. இதனால் அடிபடுவது தெரியாமல் போகலாம். எனவே வெறும் காலில் நடக்காமல், மிருதுவான மெத்தை போன்ற செருப்புகள் மற்றும் காட்டன் காலுறைகளை எப்போதும் அணியுங்கள்.'
      : 'Foot numbness is a sign of Diabetic Neuropathy, which blocks pain signals. Double-check your feet daily with a mirror and never walk barefoot, even indoors, to protect your feet from unnoticed injuries.';
  }

  if (msg.includes('வெடிப்பு') || msg.includes('வறட்சி') || msg.includes('crack') || msg.includes('dry') || msg.includes('fissure') || msg.includes('peel')) {
    return isTa
      ? 'பாத வெடிப்புகளைத் தடுக்க கால்களைக் கழுவி ஈரத்தை நன்றாகத் துடைத்த பின், தினமும் வெடிப்பு கிரீம்களை குதிகாலில் தடவவும். ஆனால், விரல்களுக்கு இடையே பூசக் கூடாது; அங்கு பூசினால் கிருமிகள் வளரும்.'
      : 'To treat dry cracked heels, wash feet daily, pat dry, and apply a thick urea-based moisturizing cream. Keep the sections between your toes completely dry to prevent fungal growth.';
  }

  if (msg.includes('கழுவ') || msg.includes('கழுவு') || msg.includes('குளி') || msg.includes('சுத்தம்') || msg.includes('wash') || msg.includes('bath') || msg.includes('clean') || msg.includes('water')) {
    return isTa
      ? 'கால்களை தினமும் மிதமான வெதுவெதுப்பான சுடுதண்ணீரில் சோப்பு போட்டு கழுவுங்கள். சுடுநீரின் வெப்பத்தை கைகளின் முழங்கையால் சரிபார்க்கவும்; கால்களைக் கழுவிய பின் விரல் இடுக்குகளைத் துடைக்க மறக்காதீங்க.'
      : 'Wash your feet daily in lukewarm (not hot) water. Test the water with your wrist or elbow first. Pat them dry thoroughly, focusing on drying the critical spaces between the toes.';
  }

  if (msg.includes('செருப்பு') || msg.includes('ஷூ') || msg.includes('காலணி') || msg.includes('socks') || msg.includes('shoe') || msg.includes('barefoot') || msg.includes('காலா')) {
    return isTa
      ? 'ஒருபோதும் வெறும் காலுடன் நடக்கக் கூடாது. வீட்டிற்குள்ளும் மென்மையான காட்டன் காலுறைகளையும், வெளியில் செல்லும்போது தையல் இல்லாத சொகுசான குஷனிங் ஷூக்களையும் அணிய வேண்டும்.'
      : 'Never walk barefoot, whether indoors or outdoors. Always protect your heels by wearing seamless cotton diabetic socks and custom shock-absorbing orthopedic cushion shoes.';
  }

  if (msg.includes('வணக்கம்') || msg.includes('நன்றி') || msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('thanks') || msg.includes('thank you') || msg.includes('welcome')) {
    return isTa
      ? 'வணக்கம்! நான் உங்கள் புட்கார்டு AI. பாதப் பராமரிப்பு, காயத்தைத் தடுத்தல், மரத்துப்போதல் அல்லது உடற்பயிற்சி மற்றும் உணவுப் பழக்கவழக்கம் பற்றி என்னிடம் கேளுங்கள்!'
      : 'Hello! I am your FootGuard AI, here to protect your feet. Ask me anything about foot inspection, wound care, numbness, footwear, or sugar diet habits!';
  }

  if (msg.includes('சாப்பாடு') || msg.includes('சாப்பிட') || msg.includes('diet') || msg.includes('food') || msg.includes('sugar') || msg.includes('சர்க்கரை') || msg.includes('அரிசி') || msg.includes('unavu') || msg.includes('உணவு')) {
    return isTa
      ? 'சர்க்கரை நோயைக் கட்டுப்படுத்த தீட்டப்பட்ட வெள்ளை அரிசியைத் தவிர்த்து, கைகுத்தல் அரிசி, சுண்டல், சுண்டைக்காய், இஞ்சி பூண்டு ரசம் மற்றும் கீரை வகைகளை அதிகம் சேர்த்துக் கொள்ளுங்கள்.'
      : 'To keep sugars controlled and nerves healthy, avoid refined starches (white rice, maida parotta). Eat wild red rice, turkey berry stew, garlic rasam, and green leafy vegetables.';
  }

  return isTa
    ? 'நன்றி! உங்கள் பாதங்களை தினமும் கண்ணாடியால் பார்த்து ஏதேனும் சிகப்புப் புள்ளிகள் அல்லது கீறல்கள் இருந்தால் உடனே கவனித்து காயங்களை வராமல் தடுத்துக்கொள்ளுங்கள்.'
    : 'Maintain stable blood sugars and do a daily visual inspection of your toes. Keep your skin hydrated and always wear comfortable cushioned shoes to keep your feet fully guarded.';
}

=======
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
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
<<<<<<< HEAD
=======
      // Gather chat history for conversational awareness on the server
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

<<<<<<< HEAD
      let aiResponseText = '';
      try {
        const response = await fetchWithRetry('/api/chat', {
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
        aiResponseText = data.text || '';
      } catch (apiError) {
        console.warn('Text chat API offline or failed. Falling back to local clinical knowledge core...', apiError);
        aiResponseText = getLocalChatResponse(textToSend, language);
      }

      const modelReply: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        text: aiResponseText || (language === 'ta' ? 'தயவுசெய்து உங்கள் கேள்வியை வேறு சொற்களில் கேட்கலாமா?' : 'Could you please rephrase? I could not analyze that.'),
=======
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
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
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
<<<<<<< HEAD
          ? 'வணக்கம்! நான் உங்கள் புட்கார்டு AI உதவியாளர். பாதப் பராமரிப்பு, காயத்தைத் தடுத்தல் மற்றும் ஆரோக்கியமான பழக்கவழக்கங்கள் பற்றி என்னிடம் கேளுங்கள்.'
          : 'Hello! I am your FootGuard AI assistant. Ask me anything about diabetic foot care, wound prevention, symptoms, or health habits.',
=======
          ? 'ஆவணம் சுத்தப்படுத்தப்பட்டது! பாதப் பராமரிப்பு பற்றி இப்போது என்னிடம் புதிய கேள்விகள் கேட்கலாம்.'
          : 'Conversation cleared! Ask me anything about diabetic foot health.',
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

<<<<<<< HEAD
  const currentChips = CHIPS_SUGGESTIONS[language];

  return (
    <div className="flex flex-col h-full w-full justify-between" id="text-companion-area">
      {/* Top action header */}
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-light-slate/30" id="chat-header">
        <div className="flex items-center gap-1.5">
          <MessageSquare className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-bold text-slate-800 font-display">{language === 'ta' ? 'கிளினிக்கல் AI அரட்டை' : 'Clinical AI Consultation'}</span>
        </div>
        <button
          onClick={handleClearHistory}
          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 active:scale-95 duration-100 flex items-center gap-1 text-[9px] font-bold"
          title="Clear active history"
          id="clear-chat"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {language === 'ta' ? 'அழி' : 'Reset'}
        </button>
      </div>

      {/* Messages layout frame */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 max-h-[220px] md:max-h-[260px] no-scrollbar py-1" id="chat-scroller">
        {messages.map((m) => {
          const isModel = m.role === 'model';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 max-w-[88%] ${
                isModel ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'
              }`}
              id={`chat-msg-${m.id}`}
            >
              {/* Avatar icons */}
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                isModel ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-600'
              }`} id="msg-avatar">
                {isModel ? (
                  <Sparkles className="w-3.5 h-3.5" />
                ) : (
                  <User className="w-3.5 h-3.5" />
                )}
              </div>

              {/* Text Speech balloon */}
              <div className={`p-3 rounded-2xl text-[11px] font-sans leading-relaxed shadow-sm ${
                isModel 
                  ? 'bg-white text-slate-700 rounded-tl-sm border border-slate-100' 
                  : 'bg-emerald-500 text-white rounded-tr-sm'
              }`} id="msg-bubble">
                <span className="whitespace-pre-wrap">{m.text}</span>
                <span className={`block text-[8px] mt-1.5 font-mono ${isModel ? 'text-slate-400' : 'text-slate-200'}`}>
=======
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
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

<<<<<<< HEAD
        {/* Typing indicator bubble */}
        {isPending && (
          <div className="flex items-start gap-2.5 mr-auto max-w-[80%]" id="model-typing-state">
            <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="p-3 bg-white text-slate-500 rounded-2xl rounded-tl-sm border border-slate-100 shadow-sm flex items-center gap-1 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce delay-75" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce delay-150" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested chips panel (hide after several custom client turns) */}
      {messages.length <= 1 && (
        <div className="py-2 flex gap-1.5 overflow-x-auto w-full no-scrollbar select-none" id="suggested-quick-chips">
          {currentChips.map((chipText, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chipText)}
              className="py-1 px-3 bg-white/60 hover:bg-white active:bg-emerald-50 hover:border-emerald-200 border border-slate-200/50 rounded-lg text-[10px] text-slate-600 font-sans font-medium whitespace-nowrap shadow-sm"
              id={`quick-chip-${idx}`}
            >
              {chipText}
=======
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
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
            </button>
          ))}
        </div>
      )}

<<<<<<< HEAD
      {/* Main input trigger bar footer block */}
      <form onSubmit={handleFormSubmit} className="flex gap-2.5 mt-2.5 relative" id="chat-keyboard">
=======
      {/* Input Form Bar wrapper */}
      <form onSubmit={handleFormSubmit} className="mt-2.5 flex items-center gap-2" id="text-chat-form">
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
<<<<<<< HEAD
          placeholder={language === 'ta' ? 'கேள்விகள்... (எ.கா. காயம், வெடிப்பு)' : 'Type your medical queries...'}
          className="flex-1 py-3 px-4 rounded-2xl bg-white/70 hover:bg-white border border-slate-200 focus:outline-none focus:border-emerald-400 focus:bg-white text-slate-700 font-sans text-xs transition-all shadow-inner shadow-slate-100/50"
          disabled={isPending}
          id="chat-input-text"
        />
        <button
          type="submit"
          disabled={isPending || !inputValue.trim()}
          className="p-3.5 rounded-2xl bg-emerald-500 text-white shadow-md shadow-emerald-200/50 active:scale-95 duration-100 disabled:opacity-40 disabled:scale-100"
          id="chat-send-action"
=======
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
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
<<<<<<< HEAD

      {/* Safety warning tag */}
      <div className="flex items-center gap-1 py-1 shrink-0 justify-center text-[9px] mt-1.5 text-slate-400 font-sans font-medium border-t border-slate-100" id="safety-label">
        <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
        <span>Clinical Advisor Core. Does not substitute real medical prescriptions.</span>
      </div>
    </div>
  );
}
=======
    </div>
  );
}
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
