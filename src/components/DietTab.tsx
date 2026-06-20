/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChefHat, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { FOOD_CARDS } from '../data';

interface DietTabProps {
  language: Language;
}

export function DietTab({ language }: DietTabProps) {
  const [filterType, setFilterType] = useState<'all' | 'eat' | 'avoid'>('all');
  
  const filteredFoods = FOOD_CARDS.filter(
    food => filterType === 'all' ? true : food.type === filterType
  );

  return (
    <div className="flex flex-col items-center w-full px-1 py-1 font-sans" id="diet-tab-stage">
      {/* Page Header */}
      <div className="text-center mb-5" id="diet-header-block">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <ChefHat className="w-5 h-5 text-emerald-500" />
          {language === 'ta' ? 'உணவு வழிகாட்டி' : 'Diet Guide'}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 max-w-[300px]">
          {language === 'ta' 
            ? 'இரத்த சர்க்கரை அளவைக் கட்டுப்படுத்தவும் நரம்புகளைப் பாதுகாக்கவும் சிறந்த உணவுகள்' 
            : 'Minimal glycemic dietary list for optimal blood glucose & nerve support'}
        </p>
      </div>

      {/* Mini Segmented Toggle Button */}
      <div className="flex p-0.5 rounded-xl bg-slate-100/80 mb-5 w-full max-w-[280px]" id="diet-filter-pill-row">
        <button
          onClick={() => setFilterType('all')}
          className={`flex-1 text-center py-1 rounded-lg text-[10px] font-bold transition-all ${
            filterType === 'all'
              ? 'bg-white text-slate-800 shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          {language === 'ta' ? 'அனைத்தும்' : 'All'}
        </button>

        <button
          onClick={() => setFilterType('eat')}
          className={`flex-1 text-center py-1 rounded-lg text-[10px] font-bold transition-all ${
            filterType === 'eat'
              ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200/50'
              : 'text-emerald-600 hover:text-emerald-700'
          }`}
        >
          {language === 'ta' ? 'சாப்பிடவும்' : 'Eat'}
        </button>

        <button
          onClick={() => setFilterType('avoid')}
          className={`flex-1 text-center py-1 rounded-lg text-[10px] font-bold transition-all ${
            filterType === 'avoid'
              ? 'bg-rose-500 text-white shadow-sm shadow-rose-200/50'
              : 'text-rose-600/80 hover:text-rose-700'
          }`}
        >
          {language === 'ta' ? 'தவிர்க்கவும்' : 'Avoid'}
        </button>
      </div>

      {/* Grid List of cards */}
      <div className="w-full space-y-4 max-h-[360px] overflow-y-auto no-scrollbar pr-0.5" id="diet-grid-list">
        {filteredFoods.map((food) => {
          const isEat = food.type === 'eat';
          return (
            <div
              key={food.id}
              className="group overflow-hidden rounded-3xl glass-panel relative border border-white/60 transition-all hover:scale-[1.01] duration-300"
              id={`diet-card-${food.id}`}
            >
              {/* Card visual aspect-thumbnail image */}
              <div className="w-full h-32 relative bg-slate-100 overflow-hidden" id="card-hero-thumbnail-frame">
                <img
                  src={food.image}
                  alt={language === 'ta' ? food.name.ta : food.name.en}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 duration-500"
                />
                
                {/* Visual Glow Status Indicator Overlay Tag */}
                <div className="absolute top-2.5 left-2.5" id="tag-badge">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold flex items-center gap-1 shadow-md ${
                    isEat 
                      ? 'bg-emerald-500/90 text-white shadow-emerald-300/20' 
                      : 'bg-rose-500/90 text-white shadow-rose-300/20'
                  }`}>
                    {isEat ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                        {language === 'ta' ? 'நல்லது' : 'EAT'}
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3 h-3" />
                        {language === 'ta' ? 'தவிர்க்கவும்' : 'AVOID'}
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Card content text */}
              <div className="p-3.5 bg-white/40 backdrop-blur-sm" id="card-body-text">
                <h3 className="text-xs font-bold font-display text-slate-800 leading-tight">
                  {language === 'ta' ? food.name.ta : food.name.en}
                </h3>
                <p className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {language === 'ta' ? food.benefit.ta : food.benefit.en}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Small medical warning footer for DietTab */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col gap-1.5" id="diet-caution-footer">
        <div className="flex items-start gap-2">
          <ChefHat className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-amber-400 font-display uppercase tracking-wider">
              {language === 'ta' ? 'அதிகாரப்பூர்வ மருத்துவ வழிகாட்டுதல்' : 'Clinical Protocol Notice'}
            </span>
            <p className="text-[9px] text-zinc-300 font-sans leading-relaxed">
              {language === 'ta'
                ? 'உலக சுகாதார நிறுவனம் (WHO) மற்றும் மருத்துவ அங்கீகாரம் பெற்ற நீரிழிவு உணவு வழிகாட்டுதல்களின்படி (Professional Clinical Guidelines) மட்டுமே இந்த உணவுப் பரிந்துரைகள் வழங்கப்பட்டுள்ளன. உங்களின் தற்போதைய மருத்துவ நிலைக்கு ஏற்ப இதனைப் பின்பற்ற மருத்துவர் அல்லது நீரிழிவு நிபுணரின் நேரடி வழிகாட்டுதல் அவசியம்.'
                : 'This therapeutic dietary guide is created strictly in adherence to the World Health Organization (WHO) clinical recommendations and professional diabetology and dietetic evidence. Always utilize these recommendations under direct clinical supervision or with specialized medical guidance.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
