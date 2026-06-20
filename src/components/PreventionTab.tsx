/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Eye, Droplet, Footprints, Sparkles, Scissors } from 'lucide-react';
import { Language } from '../types';
import { PREVENTION_TIPS } from '../data';

interface PreventionTabProps {
  language: Language;
}

export function PreventionTab({ language }: PreventionTabProps) {
  // Render selected Lucide Icons dynamically based on name
  const renderTipIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-emerald-600";
    switch (iconName) {
      case 'Eye':
        return <Eye className={iconClass} />;
      case 'Droplet':
        return <Droplet className={iconClass} />;
      case 'Footprints':
        return <Footprints className={iconClass} />;
      case 'Sparkles':
        return <Sparkles className={iconClass} />;
      case 'Scissors':
        return <Scissors className={iconClass} />;
      default:
        return <ShieldCheck className={iconClass} />;
    }
  };

  return (
    <div className="flex flex-col items-center w-full px-1 py-1 font-sans" id="prevent-tab-stage">
      {/* Page Header */}
      <div className="text-center mb-5" id="prevent-heading-block">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          {language === 'ta' ? 'தற்காப்பு குறிப்புகள்' : 'Prevention'}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 max-w-[280px]">
          {language === 'ta' 
            ? 'தினமும் பின்பற்ற வேண்டிய பாதுகாப்பான பாத பராமரிப்பு வழிமுறைகள்' 
            : 'Evade chronic ulcers by committing to these simple care checklists'}
        </p>
      </div>

      {/* Checklist Grid */}
      <div className="w-full space-y-3 max-h-[380px] overflow-y-auto no-scrollbar pr-0.5" id="prevent-tips-list">
        {PREVENTION_TIPS.map((tip) => (
          <div
            key={tip.id}
            className="flex items-start gap-3.5 p-3.5 rounded-2xl glass-panel border border-white/60 shadow-sm"
            id={`prevent-tip-card-${tip.id}`}
          >
            {/* Left Circular Icon Bubble */}
            <div className="w-10 h-10 rounded-xl bg-emerald-50 shrink-0 flex items-center justify-center shadow-inner shadow-emerald-100/50" id="tip-icon-frame">
              {renderTipIcon(tip.iconName)}
            </div>

            {/* Right Text Block */}
            <div className="space-y-1" id="tip-text-block">
              <h3 className="text-xs font-bold font-display text-slate-800 leading-tight">
                {language === 'ta' ? tip.title.ta : tip.title.en}
              </h3>
              <p className="text-[10px] text-slate-500 leading-normal">
                {language === 'ta' ? tip.description.ta : tip.description.en}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Small medical warning footer for PreventionTab */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-2" id="prevent-caution-footer">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-[9px] text-zinc-400 font-sans leading-tight">
          {language === 'ta'
            ? 'அறிவிப்பு: இவை பொதுவான தற்காப்பு குறிப்புகள் மட்டுமே. ஏதேனும் தீவிர பாத வெடிப்புகள் அல்லது காயங்கள் இருந்தால் தகுதியான மருத்துவரை அணுக வேண்டும்.'
            : 'Disclaimer: These are general prevention tips. Always consult a qualified medical doctor/clinician/diabetologist for any active foot cracks.'}
        </p>
      </div>
    </div>
  );
}
