/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { DICTIONARY } from '../data';

interface VoiceChatTabProps {
  language: Language;
}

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

function getLocalChatResponse(message: string, language: Language): string {
  const msg = message.toLowerCase();
  const isTa = language === 'ta';

  if (msg.includes('புண்') || msg.includes('காயம்') || msg.includes('lesion') || msg.includes('wound') || msg.includes('ulcer') || msg.includes('blister') || msg.includes('cut')) {
    return isTa 
      ? 'பாதத்தில் காயம் அல்லது புண் இருந்தால், உடனே சுத்தமான பஞ்சு கொண்டு துடைத்துக் கட்டுப் போடுங்கள். அதன் மேல் அழுத்தம் தராமல், உடனே ஒரு சர்க்கரை நோய் சிறப்பு மருத்துவரை நேரில் அணுகுங்கள்.'
      : 'If you have an active foot wound or ulcer, keep the area dry, sterile and dressed. Avoid walking on it, and consult a qualified diabetologist immediately.';
  }
  
  if (msg.includes('மரத்து') || msg.includes('திமிர்') || msg.includes('neuropathy') || msg.includes('numb') || msg.includes('tingl') || msg.includes('எரிச்சல்') || msg.includes('சுருக்')) {
    return isTa
      ? 'பாதம் மரத்துப்போவது நீரிழிவு நியூரோபதியின் அறிகுறி. கால்கள் காயப்படாமல் இருக்க வெறும் காலில் நடக்கக் கூடாது. மென்மையான செருப்புகள் மற்றும் காட்டன் காலுறைகளை எப்போதும் அணியுங்கள்.'
      : 'Foot numbness is a sign of Diabetic Neuropathy, which blocks pain signals. Wear seamless cotton socks and cushioned shoes, and never walk barefoot, even indoors.';
  }

  if (msg.includes('வெடிப்பு') || msg.includes('வறட்சி') || msg.includes('crack') || msg.includes('dry') || msg.includes('fissure') || msg.includes('peel')) {
    return isTa
      ? 'பாத வெடிப்புகளைத் தடுக்க கால்களைக் கழுவி ஈரத்தை நன்றாகத் துடைத்த பின், தினமும் வெடிப்பு கிரீம்களை குதிகாலில் தடவவும். விரல்களுக்கு இடையே பூசக் கூடாது.'
      : 'To treat dry cracked heels, wash feet daily, pat dry, and apply a thick moisturizing cream. Keep the spaces between your toes completely dry.';
  }

  if (msg.includes('கழுவ') || msg.includes('கழுவு') || msg.includes('குளி') || msg.includes('சுத்தம்') || msg.includes('wash') || msg.includes('bath') || msg.includes('clean') || msg.includes('water')) {
    return isTa
      ? 'கால்களை தினமும் மிதமான வெதுவெதுப்பான சுடுதண்ணீரில் சோப்பு போட்டு கழுவுங்கள். சுடுநீரின் வெப்பத்தை கைகளின் முழங்கையால் சரிபார்க்கவும்; கால்களைக் கழுவிய பின் விரல் இடுக்குகளைத் துடைக்க மறக்காதீங்க.'
      : 'Wash your feet daily in lukewarm (not hot) water. Test the water with your wrist or elbow first. Pat them dry thoroughly, focusing on drying the spaces between the toes.';
  }

  if (msg.includes('செருப்பு') || msg.includes('ஷூ') || msg.includes('காலணி') || msg.includes('socks') || msg.includes('shoe') || msg.includes('barefoot') || msg.includes('காலா')) {
    return isTa
      ? 'ஒருபோதும் வெறும் காலுடன் நடக்கக் கூடாது. வீட்டிற்குள்ளும் மென்மையான காட்டன் காலுறைகளையும், வெளியில் செல்லும்போது தையல் இல்லாத சொகுசான குஷனிங் ஷூக்களையும் அணிய வேண்டும்.'
      : 'Never walk barefoot, whether indoors or outdoors. Always protect your heels by wearing seamless cotton diabetic socks and custom orthopedic cushion shoes.';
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
export function VoiceChatTab({ language }: VoiceChatTabProps) {
  const d = DICTIONARY[language];
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Recognition and Synthesis refs
  const recognitionRef = useRef<any>(null);
  const speakTimeoutRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
<<<<<<< HEAD
=======
    // 1. Initialize Speech Recognition
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = language === 'ta' ? 'ta-IN' : 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setErrorText(null);
<<<<<<< HEAD
        stopSpeaking();
=======
        stopSpeaking(); // Cancel any current AI voice speak
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
      };

      rec.onresult = async (event: any) => {
        const SpeechResult = event.results[0][0].transcript;
        console.log('Recognized speech:', SpeechResult);
        if (SpeechResult && SpeechResult.trim().length > 0) {
          await sendVoiceQueryToAI(SpeechResult);
        }
      };

      rec.onerror = (e: any) => {
        console.error('Speech recognition error:', e);
        if (e.error === 'not-allowed') {
          setErrorText(d.voiceErr);
        } else {
          setErrorText(language === 'ta' ? 'குரல் கேட்பதில் சிக்கல். மீண்டும் முயல்க.' : 'Could not capture clearly. Try again.');
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    } else {
      console.warn('SpeechRecognition is offline or not supported in this frame environment.');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      stopSpeaking();
    };
  }, [language]);

<<<<<<< HEAD
=======
  // Adjust language dynamically on existing recognition instance if needed
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language === 'ta' ? 'ta-IN' : 'en-US';
    }
  }, [language]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (!recognitionRef.current) {
        setErrorText(language === 'ta' ? 'உங்கள் உலாவி குரல் வசதியை ஆதரிக்கவில்லை.' : 'Speech recognition API not supported on this browser.');
        return;
      }
<<<<<<< HEAD
      
      // Warm up and unlock native Speech Synthesis on mobile Safari / Chrome (requires user interaction context)
      if ('speechSynthesis' in window) {
        try {
          const silentUtterance = new SpeechSynthesisUtterance('');
          window.speechSynthesis.speak(silentUtterance);
        } catch (e) {
          console.warn('Silent Speech Synthesis warmup warning:', e);
        }
      }

=======
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
      // Request micro permissions explicitly
      try {
        stopSpeaking();
        recognitionRef.current.start();
      } catch (err) {
        console.error('Failed to trigger start on recognition:', err);
      }
    }
  };

  const sendVoiceQueryToAI = async (spokenText: string) => {
    setIsListening(false);
    setIsProcessing(true);
    setErrorText(null);

    try {
<<<<<<< HEAD
      let aiReplyText = '';
      try {
        const response = await fetchWithRetry('/api/voice-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: spokenText, language })
        });

        if (!response.ok) {
          throw new Error('AI processing failed.');
        }

        const data = await response.json();
        aiReplyText = data.text || '';
      } catch (apiError) {
        console.warn('Voice chat API failed. Falling back to local medical speech core...', apiError);
        aiReplyText = getLocalChatResponse(spokenText, language);
      }
=======
      const response = await fetch('/api/voice-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: spokenText, language })
      });

      if (!response.ok) {
        throw new Error('AI processing failed.');
      }

      const data = await response.json();
      const aiReplyText = data.text || '';
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
      
      if (aiReplyText) {
        speakResponse(aiReplyText);
      } else {
        setIsProcessing(false);
      }
    } catch (e) {
      console.error('Voice chat AI error:', e);
      setErrorText(language === 'ta' ? 'சேவையகம் பதிலளிக்கவில்லை.' : 'Failed to retrieve AI audio response.');
      setIsProcessing(false);
    }
  };

  const speakResponse = (textToSpeak: string) => {
    setIsProcessing(false);
    stopSpeaking();

<<<<<<< HEAD
=======
    // Clean up text format: remove markdown symbols, bullets, asterisks, brackets, etc.
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
    const cleanedText = textToSpeak
      .replace(/[\*\_\#\`\-\+\(\)\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanedText) return;

    try {
      const langParam = language === 'ta' ? 'ta' : 'en';
      const audioUrl = `/api/tts?lang=${langParam}&text=${encodeURIComponent(cleanedText)}`;
      
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onplay = () => {
        setIsSpeaking(true);
      };
      
      audio.onended = () => {
        setIsSpeaking(false);
      };
      
      audio.onerror = (e) => {
        console.error('Audio stream playback error, falling back to native TTS:', e);
        fallbackNativeSpeak(cleanedText);
      };

      audio.play().catch(err => {
        console.warn('Autoplay blocked or stream play failed, trying native TTS:', err);
        fallbackNativeSpeak(cleanedText);
      });
      
    } catch (err) {
      console.error('Failed to init/play audio element, using fallback:', err);
      fallbackNativeSpeak(cleanedText);
    }
  };

  const fallbackNativeSpeak = (textToSpeak: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      const voices = window.speechSynthesis.getVoices();
      let targetLanguageCode = language === 'ta' ? 'ta-IN' : 'en-US';
      const selectedVoice = voices.find(v => v.lang.startsWith(targetLanguageCode) || v.lang.includes(targetLanguageCode)) || null;
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.lang = targetLanguageCode;
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch (err) {
        console.error('Error pausing active audio:', err);
      }
      audioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <div className="flex flex-col items-center justify-between h-full py-2 w-full font-sans" id="voice-companion-area">
      {/* Title */}
      <div className="text-center" id="voice-header-block">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <Volume2 className="w-5 h-5 text-emerald-500" />
          {d.voiceTab}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 max-w-[280px]">
          {d.voiceInstructions}
        </p>
      </div>

      {/* Dynamic Animated AI Tutor Widget (Vector Avatar with green and white doctor attire) */}
      <div className="w-full flex justify-center my-1.5" id="ai-tutor-container">
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes eyeBlink {
            0%, 90%, 100% { transform: scaleY(1); }
<<<<<<< HEAD
            55% { transform: scaleY(0.15); }
=======
            95% { transform: scaleY(0.15); }
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
          }
          @keyframes mouthSpeak {
            0%, 100% { transform: scaleY(0.2); }
            20% { transform: scaleY(1.3); }
            40% { transform: scaleY(0.5); }
            60% { transform: scaleY(1.1); }
            80% { transform: scaleY(0.3); }
          }
          @keyframes subtleFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }
          .eye-blinking {
<<<<<<< HEAD
            animation: eyeBlink 5s infinite ease-in-out;
            transform-origin: center;
          }
          .mouth-talking {
            animation: mouthSpeak 0.6s infinite ease-in-out;
            transform-origin: bottom;
          }
          .floating-doctor {
            animation: subtleFloat 4s infinite ease-in-out;
          }
        `}} />

        <div className="relative w-44 h-44 flex items-center justify-center floating-doctor" id="face-avatar-plate pb-1">
          {/* Outer floating visual sonar loops when active/listening */}
          {isListening && (
            <div className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-ping" />
          )}
          {isSpeaking && (
            <div className="absolute inset-2 rounded-full border border-emerald-400/30 animate-pulse" />
          )}

          {/* SVG Vector Medical Doctor Avatar */}
          <svg className="w-40 h-40 filter drop-shadow-md relative z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background glow circle */}
            <circle cx="100" cy="100" r="85" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="2" />
            
            {/* Shoulders / Lab coat collar vest (Green & White Healthcare Attire) */}
            <path d="M45 180 C45 150, 60 142, 100 142 C140 142, 155 150, 155 180 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <path d="M45 180 C45 150, 55 142, 80 142 L90 180 Z" fill="#10b981" />
            <path d="M155 180 C155 150, 145 142, 120 142 L110 180 Z" fill="#10b981" />
            
            {/* Doctor Stethoscope Loop around neck */}
            <path d="M72 135 C72 155, 128 155, 128 135" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="155" r="7" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
            
            {/* Head / Skin Neck */}
            <rect x="90" y="112" width="20" height="28" fill="#fbcfe8" rx="4" />
            <circle cx="100" cy="85" r="34" fill="#fbcfe8" />
            
            {/* Hair - Doctor Headset */}
            <path d="M66 85 C66 45, 134 45, 134 85" stroke="#334155" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M64 80 C60 81, 58 92, 64 94 Z" fill="#475569" />
            <path d="M136 80 C140 81, 142 92, 136 94 Z" fill="#475569" />
            
            {/* Cute Glasses */}
            <rect x="74" y="78" width="22" height="15" rx="3" fill="none" stroke="#047857" strokeWidth="2.5" />
            <rect x="104" y="78" width="22" height="15" rx="3" fill="none" stroke="#047857" strokeWidth="2.5" />
            <line x1="96" y1="85" x2="104" y2="85" stroke="#047857" strokeWidth="2.5" />

            {/* Eyes (Blinking animation) */}
            <ellipse cx="85" cy="85" rx="2" ry="3.5" fill="#1e293b" className="eye-blinking" />
            <ellipse cx="115" cy="85" rx="2" ry="3.5" fill="#1e293b" className="eye-blinking" />

            {/* Doctor Head Mirror / Headband typical icon */}
            <rect x="85" y="47" width="30" height="6" fill="#475569" rx="2" />
            <circle cx="100" cy="42" r="10" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="100" cy="42" r="4" fill="#ffffff" />

            {/* Mouth (Talking animation when speaking) */}
            {isSpeaking ? (
              <path d="M94 105 Q100 114 106 105" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" className="mouth-talking" />
            ) : (
              <path d="M94 105 Q100 110 106 105" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
=======
            animation: eyeBlink 3.2s infinite;
            transform-origin: center;
          }
          .mouth-talking {
            animation: mouthSpeak 0.35s infinite ease-in-out;
            transform-origin: 100px 85px;
          }
          .tutor-breathing {
            animation: subtleFloat 4s infinite ease-in-out;
            transform-origin: center;
          }
        `}} />
        
        <div className="relative w-44 h-44 rounded-full bg-slate-950/20 border-2 border-emerald-500/20 p-2 overflow-hidden flex items-center justify-center shadow-inner" id="hologram-viewport">
          {/* Holographic scanner backdrop ring */}
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-teal-500/10 rounded-full" />
          <div className={`absolute inset-0 rounded-full border border-emerald-400/30 transition-opacity duration-300 ${isSpeaking ? 'opacity-100' : 'opacity-40 animate-pulse'}`} />
          
          <svg 
            viewBox="0 0 200 200" 
            className="w-full h-full tutor-breathing relative z-10"
            id="tutor-avatar-svg"
          >
            {/* Background elements */}
            <defs>
              <linearGradient id="tutorHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="tutorSkinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd8a8" />
                <stop offset="100%" stopColor="#ffeed9" />
              </linearGradient>
              <linearGradient id="tutorGreenDress" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <linearGradient id="tutorWhiteCoat" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>
            </defs>

            {/* Back Hair bun */}
            <circle cx="100" cy="55" r="40" fill="url(#tutorHairGrad)" />

            {/* Shoulders & Clothing: White doctor coat + Emerald green dress */}
            <path d="M 40 180 C 40 135 160 135 160 180 Z" fill="url(#tutorWhiteCoat)" stroke="#e2e8f0" strokeWidth="1" />
            
            {/* Inner green nurse/doctor dress */}
            <path d="M 80 142 L 120 142 L 110 180 L 90 180 Z" fill="url(#tutorGreenDress)" />
            {/* V-Neck cross lapel for the emerald green blouse */}
            <path d="M 90 142 L 100 162 L 110 142 Z" fill="#047857" />

            {/* White Coat Lapels on left & right */}
            <path d="M 52 144 C 65 144 80 155 80 178 L 65 180 Z" fill="#ffffff" />
            <path d="M 148 144 C 135 144 120 155 120 178 L 135 180 Z" fill="#ffffff" />

            {/* Smart Green Stethoscope hanging around neck */}
            <path d="M 72 135 C 72 165 128 165 128 135" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
            <path d="M 100 165 L 100 178" fill="none" stroke="#10b981" strokeWidth="3" />
            <circle cx="100" cy="180" r="5" fill="#f59e0b" stroke="#047857" strokeWidth="2.5" />

            {/* Neck */}
            <rect x="91" y="98" width="18" height="25" fill="#fed7aa" rx="4" />
            <path d="M 91 104 C 91 115 109 115 109 104 Z" fill="#fdbaf7" opacity="0.3" />

            {/* Head Face Oval */}
            <circle cx="100" cy="74" r="32" fill="url(#tutorSkinGrad)" />

            {/* Hair front bangs */}
            <path d="M 68 70 C 68 45 132 45 132 70 C 122 55 110 55 100 60 C 90 55 78 55 68 70 Z" fill="url(#tutorHairGrad)" />
            
            {/* Charming eyes that blink dynamically */}
            <g id="tutor-eyes">
              {/* Left Eye */}
              <ellipse cx="88" cy="72" rx="4.5" ry="3.5" fill="#1e293b" className="eye-blinking" />
              <circle cx="89.5" cy="70.5" r="1.2" fill="#ffffff" className="eye-blinking" />
              {/* Right Eye */}
              <ellipse cx="112" cy="72" rx="4.5" ry="3.5" fill="#1e293b" className="eye-blinking" />
              <circle cx="113.5" cy="70.5" r="1.2" fill="#ffffff" className="eye-blinking" />
            </g>

            {/* Cute smart reading glasses */}
            <g id="tutor-glasses" stroke="#10b981" strokeWidth="1.5" fill="none" opacity="0.85">
              <circle cx="88" cy="72" r="8" />
              <circle cx="112" cy="72" r="8" />
              <line x1="96" y1="72" x2="104" y2="72" />
            </g>

            {/* Blushing cheeks and cultural decor */}
            <circle cx="78" cy="78" r="3" fill="#fda4af" opacity="0.5" />
            <circle cx="122" cy="78" r="3" fill="#fda4af" opacity="0.5" />
            <circle cx="100" cy="58" r="2" fill="#be123c" />  {/* Small traditional red pottu/bindi decor */}

            {/* Speaking Mouth with responsive lips */}
            {isSpeaking ? (
              // Open animated talking mouth
              <ellipse cx="100" cy="85" rx="5" ry="6.5" fill="#4c0519" className="mouth-talking" />
            ) : (
              // Gentle smiling closed mouth
              <path d="M 94 84 Q 100 90 106 84" fill="none" stroke="#be123c" strokeWidth="2.5" strokeLinecap="round" />
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
            )}
          </svg>
        </div>
      </div>

<<<<<<< HEAD
      {/* Helper Tip Text or active message box */}
      <div className="w-full px-4 text-center min-h-[46px]" id="current-speech-bubble-container">
        {isListening && (
          <p className="text-xs text-slate-400 italic animate-pulse font-sans flex items-center justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
            {language === 'ta' ? 'உங்களைக் கேட்கிறேன்... பேசுங்கள்!' : 'Listening closely... Speak now!'}
          </p>
        )}
        {isProcessing && (
          <p className="text-xs text-slate-400 italic font-mono flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
            <span>{language === 'ta' ? 'ஜெமினி கிளினிக்கல் AI பதிலைத் தயாரிக்கிறது...' : 'Consulting FootGuard clinical database...'}</span>
          </p>
        )}
        {!isListening && !isProcessing && !errorText && (
          <p className="text-[11px] text-slate-400 italic leading-tight max-w-[240px] mx-auto font-sans">
            {language === 'ta' 
              ? '"நண்பா மைக் தொட்டு" நலம் கேட்கலாம் (எ.கா. "காயம்", "மலர் மரத்துப்போச்சு", "என்ன சாப்பிடலாம்")' 
              : 'Tap microphone and ask anything (e.g., "how to treat wound?", "heel cracks", "what to eat")'}
          </p>
        )}
        {errorText && (
          <div className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-medium border border-red-100" id="speech-error">
            <AlertCircle className="w-3 C-3 text-red-500" />
            <span>{errorText}</span>
          </div>
        )}
      </div>

      {/* Giant Trigger Mic Key (Aesthetic center pulse ring structure) */}
      <div className="flex flex-col items-center gap-1" id="center-mic-keypad">
        <button
          onClick={toggleListening}
          className={`w-18 h-18 rounded-full flex items-center justify-center transition-all bg-emerald-500 hover:bg-emerald-600 ${
            isListening ? 'bg-red-500 hover:bg-red-600' : ''
          }`}
          title="Toggle Consultation Mic"
          id="toggle-mic-btn"
        >
          {isListening ? (
            <MicOff className="w-8 h-8 text-white animate-pulse" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )}
        </button>
        <span className="text-[10px] font-bold text-slate-400 font-display uppercase tracking-wider">
          {isListening ? (language === 'ta' ? 'நிறுத்து' : 'STOP MIC') : (language === 'ta' ? 'மைக் ஆன்' : 'TAP TO TALK')}
        </span>
      </div>
    </div>
  );
}
=======
      {/* Center Circle Stage of Ripples */}
      <div className="flex flex-col items-center justify-center my-6 relative shrink-0" id="mic-circle-stage">
        {/* Pulsing Backdrops depending on state */}
        {isListening && (
          <div className="absolute w-44 h-44 rounded-full bg-emerald-400/20 animate-ping duration-1000" />
        )}
        {isSpeaking && (
          <div className="absolute w-44 h-44 rounded-full bg-blue-400/10 animate-pulse duration-500" />
        )}
        {isProcessing && (
          <div className="absolute w-48 h-48 rounded-full border border-dashed border-emerald-300 animate-spin" />
        )}

        {/* Outer glowing border rim */}
        <div className={`p-4 rounded-full transition-all duration-300 ${
          isListening 
            ? 'bg-emerald-50 shadow-lg shadow-emerald-200/50' 
            : isSpeaking 
              ? 'bg-blue-50 shadow-lg shadow-blue-200/30' 
              : 'bg-white/80'
        }`}>
          {/* Main Giant Glass Tactile Button */}
          <button
            onClick={toggleListening}
            className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 ${
              isListening
                ? 'bg-gradient-to-tr from-emerald-500 to-emerald-400 text-white shadow-xl shadow-emerald-400/30'
                : isSpeaking
                  ? 'bg-gradient-to-tr from-blue-500 to-blue-400 text-white shadow-xl shadow-blue-400/20'
                  : 'bg-white/40 border border-white/80 text-slate-700 shadow-xl shadow-slate-200/30 hover:bg-white/90'
            }`}
            id="tactile-voice-trigger"
          >
            {isListening ? (
              <Volume2 className="w-10 h-10 animate-bounce" />
            ) : isProcessing ? (
              <Volume2 className="w-10 h-10 animate-pulse" />
            ) : (
              <Mic className="w-10 h-10 text-emerald-500" />
            )}
          </button>
        </div>

        {/* State Label status text (Bilingual) */}
        <div className="mt-5 h-6 flex items-center justify-center" id="voice-state-bubble">
          <p className={`text-xs font-medium tracking-wide ${
            isListening 
              ? 'text-emerald-600 animate-pulse' 
              : isSpeaking 
                ? 'text-blue-600' 
                : isProcessing 
                  ? 'text-slate-500 animate-pulse' 
                  : 'text-slate-400'
          }`}>
            {isListening 
              ? d.voiceListening 
              : isSpeaking 
                ? (language === 'ta' ? 'பேசுகிறது...' : 'Speaking...') 
                : isProcessing 
                  ? d.voiceProcessing 
                  : d.voiceClick}
          </p>
        </div>
      </div>

      {/* Ambient sound waves visual (Standard responsive decorative bars) */}
      <div className="flex gap-1 h-8 items-center justify-center opacity-80 shrink-0" id="dancing-voice-wave font-bold">
        {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, idx) => {
          let durationClass = `duration-[${300 + (idx * 100)}ms]`;
          return (
            <div
              key={idx}
              className={`w-1 rounded-full bg-emerald-400 transition-all ${
                isListening || isSpeaking ? 'animate-bounce' : 'h-1.5'
              }`}
              style={{
                height: isListening || isSpeaking ? `${val * 6}px` : '4px',
                animationDelay: `${idx * 0.1}s`,
                animationDuration: '0.8s'
              }}
            />
          );
        })}
      </div>

      {/* Fallback Warning and permissions status */}
      <div className="w-full mt-4" id="voice-tips-card">
        {errorText ? (
          <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-2 text-[10px] text-rose-600" id="voice-err-box">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            <span>{errorText}</span>
          </div>
        ) : (
          <div className="p-3 bg-slate-50/50 border border-slate-100 rounded-2xl text-[10px] text-slate-400 text-center leading-snug">
            {language === 'ta' 
              ? 'குரல் பயன்முறை: AI தமிழ் மற்றும் ஆங்கிலக் குரல்களைத் தானாகவே கண்டறிந்து உரையாடும்.' 
              : 'Voice Mode is optimized. Tap the mic, ask your foot health question, and stay clean.'}
          </div>
        )}
      </div>
    </div>
  );
}
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
