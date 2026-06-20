/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Mic, MessageSquare, ChefHat, ShieldCheck, Languages, Sparkles, Map, BookOpen, AlertTriangle } from 'lucide-react';
import { Language } from './types';
import { DICTIONARY } from './data';
import { DiagnosisTab } from './components/DiagnosisTab';
import { VoiceChatTab } from './components/VoiceChatTab';
import { TextChatTab } from './components/TextChatTab';
import { DietTab } from './components/DietTab';
import { PreventionTab } from './components/PreventionTab';
import { HospitalsTab } from './components/HospitalsTab';
import { DfuInfoTab } from './components/DfuInfoTab';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'scan' | 'voice' | 'text' | 'diet' | 'prevent' | 'clinics' | 'edu'>('scan');

  const d = DICTIONARY[language];

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-0 md:p-6 bg-slate-950 overflow-hidden font-sans select-none" id="app-root-frame">
      {/* Liquid Glowing Dark-Green Backdrop Blobs (Slow fluid atmospheric shifts) */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-emerald-800/10 blur-3xl blob-glow-1 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-teal-900/15 blur-3xl blob-glow-2 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-emerald-950/20 blur-3xl blob-glow-1 pointer-events-none" />

      {/* Main Premium Mobile/Desktop Adaptive Frame Shell with glossy dark-green elements */}
      <div className="relative w-full md:max-w-6xl h-screen md:h-[840px] bg-slate-900/80 md:rounded-[32px] md:border-4 md:border-neutral-800 shadow-2xl md:shadow-emerald-950/40 flex flex-col md:flex-row overflow-hidden backdrop-blur-xl" id="phone-shell">
        
        {/* DESKTOP INTEGRATED SIDEBAR PANEL (768px and up) */}
        <aside className="hidden md:flex w-72 bg-slate-950/50 border-r border-emerald-900/20 flex-col p-6 justify-between select-none shrink-0" id="desktop-sidebar">
          <div className="flex flex-col gap-6">
            {/* Elegant Header with gradient brand icon */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 animate-pulse">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-sm font-display font-black text-white tracking-tight leading-none mb-1">
                  {d.appName}
                </h1>
                <p className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase font-display leading-none">
                  AI Foot Protection
                </p>
              </div>
            </div>

            {/* Language Selection Toggle */}
            <button
              onClick={handleLanguageToggle}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/40 text-emerald-300 border border-emerald-800/35 font-medium text-xs active:scale-98 transition-all cursor-pointer shadow-sm"
              id="desktop-language-toggle-btn"
            >
              <Languages className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{language === 'en' ? 'தமிழ் (Tamil)' : 'English'}</span>
            </button>

            {/* Vertical Navigation Tab Options */}
            <div className="flex flex-col gap-1.5 mt-2" id="sidebar-nav-links">
              {[
                { id: 'scan', label: d.scanTab, icon: Camera },
                { id: 'voice', label: d.voiceTab, icon: Mic },
                { id: 'text', label: d.textTab, icon: MessageSquare },
                { id: 'clinics', label: d.hospitalsTab, icon: Map },
                { id: 'edu', label: d.dfuInfoTab, icon: BookOpen },
                { id: 'diet', label: d.dietTab, icon: ChefHat },
                { id: 'prevent', label: d.preventTab, icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-500/10'
                        : 'text-emerald-400/75 hover:bg-emerald-950/30 hover:text-emerald-300'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Integrated Desktop Caution Box */}
          <div className="bg-amber-950/40 border border-amber-900/30 rounded-2xl p-4 flex flex-col gap-1.5 select-text" id="sidebar-disclaimer-panel">
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">Caution / எச்சரிக்கை</span>
            </div>
            <p className="text-[10px] text-amber-300/95 font-sans leading-tight">
              <strong>Disclaimer:</strong> This application is solely an early prevention tool to build clinical awareness.
            </p>
            <p className="text-[9px] text-amber-400/75 font-sans leading-tight">
              இது ஆரம்பகட்ட விழிப்புணர்வுப் பெட்டி மட்டுமே. ஏதேனும் பிரச்சனைகள் இருந்தால் மருத்துவரை உடனே அணுகவும்.
            </p>
          </div>
        </aside>

        {/* PRIMARY CONTAINER PANEL FOR CENTRAL CONTENT VIEWPORT */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative" id="right-viewport-column-panel">
          
          {/* Mock top status bar (Hidden on desktop sidebar layouts) */}
          <div className="px-6 pt-3 pb-1 flex justify-between items-center text-[10px] text-emerald-600/60 font-mono tracking-tight shrink-0 bg-slate-950/20 backdrop-blur-sm relative z-50 select-none pointer-events-none md:hidden" id="status-bar-pane">
            <span>FootGuard AI v1.5 [TN Clinic Support]</span>
            <span className="float-right flex items-center gap-1.5">
              <span>5G</span>
              <span>100%</span>
            </span>
          </div>

          {/* Dynamic Glass Sticky Header - Visible on Mobile only */}
          <header className="px-5 py-3.5 flex items-center justify-between bg-emerald-950/30 backdrop-blur-md border-b border-emerald-900/20 relative z-50 shrink-0 md:hidden" id="glass-sticky-header">
            <div className="flex items-center gap-2">
              <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 animate-pulse">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <div>
                <h1 className="text-sm font-display font-black text-white tracking-tight leading-none mb-0.5" id="header-app-name-title">
                  {d.appName}
                </h1>
                <p className="text-[9px] text-emerald-400 font-bold tracking-wide uppercase font-display leading-none">
                  AI Foot Protection
                </p>
              </div>
            </div>

            {/* Languages Toggle Switch on Mobile */}
            <button
              onClick={handleLanguageToggle}
              className="px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-[10px] flex items-center gap-1.5 active:scale-95 transition-all shadow-md shadow-emerald-400/10 cursor-pointer"
              id="global-language-toggle-btn"
            >
              <Languages className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          </header>

          {/* Active viewport of sub-screens (Independently scrollable container) */}
          <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 no-scrollbar bg-slate-900/10 relative z-10" id="main-scrollable-viewport">
            {activeTab === 'scan' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><DiagnosisTab language={language} /></div>
            )}

            {activeTab === 'voice' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><VoiceChatTab language={language} /></div>
            )}

            {activeTab === 'text' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><TextChatTab language={language} /></div>
            )}

            {activeTab === 'diet' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><DietTab language={language} /></div>
            )}

            {activeTab === 'prevent' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><PreventionTab language={language} /></div>
            )}

            {activeTab === 'clinics' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><HospitalsTab language={language} /></div>
            )}

            {activeTab === 'edu' && (
              <div className="p-4 rounded-3xl bg-white/95 light-glass-bg shadow-lg animate-fade-in"><DfuInfoTab language={language} /></div>
            )}
          </main>

          {/* PERSISTENT CLINICAL CAUTION & DISCLAIMER (Mobile Only - Hidden on Desktop Sidebar layout) */}
          <div className="bg-amber-950/90 border-t border-b border-amber-500/30 px-4 py-2.5 flex items-start gap-2 text-left relative z-40 shrink-0 select-text md:hidden" id="sticky-medical-warning-box">
            <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
            <div className="flex flex-col gap-1 leading-normal">
              <p className="text-[10px] text-amber-300 font-sans leading-tight">
                <strong>Medical Disclaimer:</strong> This application is solely an early prevention and detection tool to build clinical awareness. It does NOT substitute professional medical/diabetologist diagnosis or expert medical care.
              </p>
              <p className="text-[9px] text-amber-400/80 font-sans leading-tight">
                <strong>மருத்துவ எச்சரிக்கை:</strong> இது ஆரம்பகட்ட பாதப் புண் விழிப்புணர்வு மற்றும் தற்காப்பிற்கக்கான ஒரு கருவி மட்டுமே. இது தகுதியான மருத்துவ கண்டறிதலுக்கு ஈடாகாது. ஏதேனும் பிரச்சனைகள் இருந்தால் தகுதியான மருத்துவரை உடனடியாக அணுகவும்.
              </p>
            </div>
          </div>

          {/* Dynamic horizontally scrolling bottom Tab navigation (Mobile Only - Hidden on Desktop Sidebar layout) */}
          <nav className="bg-emerald-950/60 backdrop-blur-xl border-t border-emerald-900/40 px-3 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar relative z-50 shrink-0 select-none pb-6 sm:pb-3.5 md:hidden" id="ios-navigation-bar">
            
            {/* TAB 1: SCREEN ANALYSIS */}
            <button
              onClick={() => setActiveTab('scan')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'scan'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-scan-selector"
            >
              <Camera className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.scanTab}
              </span>
            </button>

            {/* TAB 2: STRICT VOICE MODE */}
            <button
              onClick={() => setActiveTab('voice')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'voice'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-voice-selector"
            >
              <Mic className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.voiceTab}
              </span>
            </button>

            {/* TAB 3: STRICT TEXT CHAT */}
            <button
              onClick={() => setActiveTab('text')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-text-selector"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.textTab}
              </span>
            </button>

            {/* TAB 4: CLINIC LOCATIONS */}
            <button
              onClick={() => setActiveTab('clinics')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'clinics'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-clinics-selector"
            >
              <Map className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.hospitalsTab}
              </span>
            </button>

            {/* TAB 5: DFU EDUCATION */}
            <button
              onClick={() => setActiveTab('edu')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'edu'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-edu-selector"
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.dfuInfoTab}
              </span>
            </button>

            {/* TAB 6: DIET CARD PAGES */}
            <button
              onClick={() => setActiveTab('diet')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'diet'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-diet-selector"
            >
              <ChefHat className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.dietTab}
              </span>
            </button>

            {/* TAB 7: PREVENTION CORES */}
            <button
              onClick={() => setActiveTab('prevent')}
              className={`flex flex-col items-center justify-center gap-1.5 py-1.5 px-3.5 rounded-2xl transition-all shrink-0 cursor-pointer ${
                activeTab === 'prevent'
                  ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-400/20'
                  : 'text-emerald-400/60 hover:text-emerald-300'
              }`}
              id="tab-prevent-selector"
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[9px] font-sans font-medium tracking-tight">
                {d.preventTab}
              </span>
            </button>
          </nav>

          {/* FootGuard Tech Warriors Copyright Footer */}
          <div className="bg-slate-950/80 py-1.5 flex items-center justify-center border-t border-emerald-950 text-[9.5px] text-emerald-500/50 font-mono tracking-wider select-none shrink-0" id="tech-warriors-copyright">
            © {new Date().getFullYear()} Tech Warriors. All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
