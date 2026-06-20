/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, AlertTriangle, ShieldCheck, Heart, ExternalLink, HelpCircle, Activity, Sparkles, Footprints, Eye, Droplet, CheckCircle } from 'lucide-react';
import { Language } from '../types';

interface StageInfo {
  stage: number;
  title: { en: string; ta: string };
  severity: 'low' | 'moderate' | 'high' | 'critical';
  visualColor: string;
  description: { en: string; ta: string };
  action: { en: string; ta: string };
  tooltip: { en: string; ta: string };
  referenceUrl: string;
  imageUrl: string;
}

const STAGES: StageInfo[] = [
  {
    stage: 0,
    title: { en: "Stage 0: Pre-Ulcerative Skin", ta: "நிலை 0: புண்ணிற்கு முந்தைய தடிமன்" },
    severity: "low",
    visualColor: "bg-emerald-500/10 border-emerald-500 text-emerald-600",
    description: {
      en: "The skin remains fully intact. Thick calluses, scaling, or dry heel fissures appear, serving as silent early warnings.",
      ta: "சருமத்தின் மேற்பகுதி முழுமையாக இருக்கும். தடிமனான ஆணி, விளிம்பு வெடிப்புகள் அல்லது வறண்ட தோல் அறிகுறிகள் காணப்படும்."
    },
    action: {
      en: "Use approved urea-moisturizers twice daily and wear cushioned protective diabetic footwear.",
      ta: "தினமும் தரமான பாத லோஷன் தடவ வேண்டும் மற்றும் மென்மையான துளை கொண்ட காலணிகளை அணிய வேண்டும்."
    },
    tooltip: {
      en: "Risk is low but negligence will trigger skin breaks within weeks.",
      ta: "கவனம் செலுத்தினால் சுலபமாகத் தடுத்துக் கொள்ளலாம்."
    },
    referenceUrl: "https://iwgdfguidelines.org/practical-guidelines/",
    imageUrl: "https://images.unsplash.com/photo-1516062423079-7ca13cca775f?auto=format&fit=crop&w=400&q=80"
  },
  {
    stage: 1,
    title: { en: "Stage 1: Superficial Ulcer", ta: "நிலை 1: மேல்புற தோல் புண்" },
    severity: "moderate",
    visualColor: "bg-amber-500/10 border-amber-500 text-amber-600",
    description: {
      en: "A superficial lesion limited exclusively to the epidermis or dermis. The wound is shallow, without deep subcutaneous penetration.",
      ta: "சருமத்தின் மேல் அடுக்கில் மட்டும் சிறிய அளவிலான புண் அல்லது கொப்புளம் தோன்றும். நரம்புகள் வரை பரவாது."
    },
    action: {
      en: "Perform sterile daily saline dressing. Avoid weight-bearing on that foot completely.",
      ta: "சுத்தமான துணியால் மூடி வைக்கவும், பாதத்தின் மேல் தேவையற்ற அழுத்தத்தைக் குறைக்கவும்."
    },
    tooltip: {
      en: "Requires medical cleaning to prevent bacterial buildup.",
      ta: "தொற்றுக்கள் பரவாமல் தடுக்க உடனே மருத்துவரிடம் லேசான கட்டுப் போடவும்."
    },
    referenceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK537239/",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80"
  },
  {
    stage: 2,
    title: { en: "Stage 2: Deep Ulcer Reach", ta: "நிலை 2: ஆழமான காயம்" },
    severity: "high",
    visualColor: "bg-orange-500/10 border-orange-500 text-orange-600",
    description: {
      en: "The ulcer extends deep into ligaments, tendon sheath, or joint capsule, but fails to infect the bone yet.",
      ta: "புண் உட்புறத் தசைநார்கள், தசை மற்றும் மூட்டு நாண்கள் வரை ஆழமாகப் பரவும். எலும்பை இன்னும் தாக்கவில்லை."
    },
    action: {
      en: "Immediate specialized surgical wound debridement and offloading is mandatory.",
      ta: "உடனடியாக பாத சிகிச்சை மருத்துவரிடம் சென்று ஆழமாகப் பழுத்த திசுக்களைச் சுத்தப்படுத்த வேண்டும்."
    },
    tooltip: {
      en: "Urgent podiatrist advice required to halt tissue gangrene.",
      ta: "இந்த நிலையில் தாமதித்தால் காயம் ஆற நாட்களாகும். உடனடி சிகிச்சை தேவை."
    },
    referenceUrl: "https://www.diabetes.org.uk/guide-to-diabetes/complications/feet/serious-foot-problems",
    imageUrl: "https://images.unsplash.com/photo-1576091159399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80"
  },
  {
    stage: 3,
    title: { en: "Stage 3: Bone Osteomyelitis", ta: "நிலை 3: ஆழமான எலும்புத் தொற்று" },
    severity: "critical",
    visualColor: "bg-rose-500/10 border-rose-500 text-rose-650",
    description: {
      en: "Deep ulcer triggering heavy bone infection (osteomyelitis), localized abscess, or deep tendon sepsis.",
      ta: "புண் எலும்புகளைத் தாக்கி கடுமையான சீழ் பிடிப்பு மற்றும் ஆழமான தசை அழுகலை உண்டாக்கும் நிலை."
    },
    action: {
      en: "Emergency hospital admission for IV empirical antibiotic therapy, MRI bone scanning, and local surgical draining.",
      ta: "உடனடி அவசரச் சிகிச்சை தேவை! உடனே மருத்துவமனையில் அனுமதிக்கப்பட்டு ஆன்டிபயாடிக் மருந்துகள் செலுத்த வேண்டும்."
    },
    tooltip: {
      en: "High amputation risk if left untreated for more than 48 hours.",
      ta: "இந்த நிலை மிக ஆபத்தானது. தாமதமின்றி அருகில் உள்ள அரசு அல்லது தனியார் சிறப்பு வார்டிற்குச் செல்லவும்."
    },
    referenceUrl: "https://www.who.int/news-room/fact-sheets/detail/diabetes",
    imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=400&q=80"
  },
  {
    stage: 4,
    title: { en: "Stage 4: Localized Gangrene", ta: "நிலை 4: தீவிர தசை அழுகல்" },
    severity: "critical",
    visualColor: "bg-zinc-800/10 border-zinc-650 text-zinc-700",
    description: {
      en: "Gangrene in the toes, forefoot, or localized heel tissue. The infected zone is dark/necrotic with blood starvation.",
      ta: "இரத்த ஓட்டம் முற்றிலும் தடைபட்டு, விரல்கள் அல்லது பாதத்தின் ஒரு பகுதி கருமையாக மாறி அழுகிப்போகும் நிலை."
    },
    action: {
      en: "Requires urgent vascular intervention, bypass surgery, or scheduled localized partial amputation.",
      ta: "இரத்தநாள அறுவைசிகிச்சை மருத்துவர் மூலமாகப் பரிசோதனை செய்து, பாதிக்கப்பட்ட பகுதியை அகற்ற வேண்டும்."
    },
    tooltip: {
      en: "Critical. Amputation might be necessary to protect the limb and life.",
      ta: "உயிரைக் காப்பாற்ற பாதிக்கப்பட்ட பகுதியை அகற்ற நேரிடும்."
    },
    referenceUrl: "https://iwgdfguidelines.org",
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=400&q=80"
  }
];

interface DfuInfoTabProps {
  language: Language;
}

export function DfuInfoTab({ language }: DfuInfoTabProps) {
  const [active3dNode, setActive3dNode] = useState<'toes' | 'heel' | 'arch' | 'nails'>('toes');
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  // Interactive 3D Node advice helper
  const getNodeAdvice = (node: 'toes' | 'heel' | 'arch' | 'nails') => {
    switch (node) {
      case 'toes':
        return {
          title: language === 'ta' ? 'விரல்கள் மற்றும் முன்னங்கால்' : 'Toes & Forefoot Care',
          text: language === 'ta' 
            ? 'விரல்களுக்கு நடுவே எப்போதும் உலர வைக்க வேண்டும். ஈரம் தங்கி காளான் தொற்று பரவுவதைத் தடுக்கவும்.' 
            : 'Always dry thoroughly between toes. Dampness promotes immediate fungal breeding and tissue split.'
        };
      case 'heel':
        return {
          title: language === 'ta' ? 'குதிங்கால் பராமரிப்பு' : 'Heel Softening',
          text: language === 'ta' 
            ? 'குதிங்கால் வெடிப்புகளை தினமும் எண்ணெய் தடவி சரிசெய்யவும். ஆழமான பிளவுகள் புண்களை உண்டாக்கலாம்.' 
            : 'Heels split easily due to diabetic anhydrous dry skin. Moisturize twice daily to keep skin elastic.'
        };
      case 'arch':
        return {
          title: language === 'ta' ? 'பாத வளைவு (Arch)' : 'Sole Arch Protection',
          text: language === 'ta' 
            ? 'பாத வளைவுகளைத் தாங்கக் கூடிய சரியான குஷனிய காலுறைகளைத் தேர்ந்தெடுத்து நரம்புகள் அழுத்தப்படுவதைக் குறைக்கவும்.' 
            : 'Wear specialized orthotic insoles to uniform pressure across the sole, avoiding high friction spots.'
        };
      case 'nails':
        return {
          title: language === 'ta' ? 'நகங்கள் வெட்டுதல்' : 'Nail Management',
          text: language === 'ta' 
            ? 'நகங்களை ஒருபோதும் மூலைகளில் ஆழமாக வெட்டாதீர்கள். நேராக வெட்டி முனைகளை லேசாக உராய்வும்.' 
            : 'Cut nails straight across. Cutting inward curves leads to ingrown wounds that escalate into osteomyelitis.'
        };
    }
  };

  const adviceObj = getNodeAdvice(active3dNode);

  return (
    <div className="flex flex-col items-center w-full px-1 py-1 font-sans" id="dfu-info-tab-pane">
      {/* Page Header */}
      <div className="text-center mb-5" id="info-header">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <BookOpen className="w-5 h-5 text-emerald-500" />
          {language === 'ta' ? 'பாதப் புண் விழிப்புணர்வு' : 'DFU Core Information'}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 max-w-[300px]">
          {language === 'ta' 
            ? 'பாதப் புண்கள் எவ்வாறு ஏற்படுகின்றன? தற்காப்பு முறைகளின் முழுமையான விளக்கம்' 
            : 'Understand the pathway of Diabetic Foot Ulcers & evidence-based preventative science'}
        </p>
      </div>

      {/* PICTORIAL DIAGRAM: HOW IT STARTS (Pathophysiology flow) */}
      <div className="w-full p-4 rounded-3xl glass-panel border border-white/60 mb-5 relative" id="origins-section">
        <div className="flex items-center gap-2 mb-3.5" id="origins-title-box">
          <Activity className="w-4.5 h-4.5 text-emerald-500" />
          <h3 className="text-xs font-bold font-display text-slate-800 uppercase tracking-wide">
            {language === 'ta' ? 'உண்டாகும் விதம் (Pathology)' : 'How DFU Formulates'}
          </h3>
        </div>

        {/* Dynamic Horizontal/Vertical step boxes */}
        <div className="flex flex-col gap-3" id="diagram-step-flow">
          {/* Step 1 */}
          <div className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-2xl border border-slate-100" id="step-1-brick">
            <div className="w-6 h-6 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
              01
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-slate-800 leading-none mb-1">
                {language === 'ta' ? 'உயர் சர்க்கரை அளவு' : 'Chronic Hyperglycemia'}
              </h4>
              <p className="text-[10px] text-slate-500 leading-snug">
                {language === 'ta' 
                  ? 'இரத்தத்தில் உள்ள சர்க்கரை நரம்புகள் மற்றும் இரத்தக் குழாய்களை அரித்து பலவீனப்படுத்துகிறது.' 
                  : 'High blood sugar creates systemic stress, stiffening small vessels and slowing blood flow.'}
              </p>
            </div>
          </div>

          {/* Connect Arrow */}
          <div className="w-full flex justify-center -my-1 text-slate-300">↓</div>

          {/* Step 2 */}
          <div className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-2xl border border-slate-100" id="step-2-brick">
            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
              02
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-slate-800 leading-none mb-1">
                {language === 'ta' ? 'மரத்துப் போதல் (Neuropathy)' : 'Nerve Damage (Neuropathy)'}
              </h4>
              <p className="text-[10px] text-slate-500 leading-snug">
                {language === 'ta' 
                  ? 'பாதங்களின் உணர்வுத்திறன் குறைவதால், கொப்புளம் அல்லது காயங்கள் வலிப்பதில்லை.' 
                  : 'Limb sensations fade out. Minor shoe friction or unnoticed small pebbles cause painless skin cuts.'}
              </p>
            </div>
          </div>

          {/* Connect Arrow */}
          <div className="w-full flex justify-center -my-1 text-slate-300">↓</div>

          {/* Step 3 */}
          <div className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-2xl border border-slate-100" id="step-3-brick">
            <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
              03
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-slate-800 leading-none mb-1">
                {language === 'ta' ? 'தாமதமாகும் காயம் ஆறுதல்' : 'Blocked Blood Supply'}
              </h4>
              <p className="text-[10px] text-slate-500 leading-snug">
                {language === 'ta' 
                  ? 'சுழற்சி இல்லாததால் இரத்த வெள்ளையணுக்கள் கிடைக்காமல் காயம் எளிதில் தொற்று அடைந்து புண்ணாகும்.' 
                  : 'Ischemia prevents healing oxygen from reaching the wound, leaving it vulnerable to bacteria.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE ENGAGING 3D OBJECT VIEWPORT CONTAINER */}
      <div className="w-full p-4 rounded-3xl bg-neutral-900 border border-neutral-800 shadow-xl relative overflow-hidden mb-5 text-center flex flex-col items-center" id="rotating-3d-engaging-stage">
        
        {/* Sparkle Tag */}
        <div className="absolute top-2.5 left-3 text-[9px] font-mono text-emerald-400 font-bold tracking-wider flex items-center gap-1.5 uppercase">
          <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
          {language === 'ta' ? '3D பாத அமைப்பின் ஊடாடல்' : 'Interactive 3D Blueprint'}
        </div>

        {/* 3D perspective wrapper container */}
        <div className="relative w-44 h-44 my-5 flex items-center justify-center perspective-[800px]" id="perspective-envelope">
          {/* Glowing matrix grid behind the 3D hologram */}
          <div className="absolute inset-0 border border-emerald-500/10 rounded-full scale-110 pointer-events-none" />
          <div className="absolute inset-2 border border-emerald-500/5 rounded-full scale-100 animate-pulse pointer-events-none" />

          {/* Spinning 3D CSS object shaped like active volumetric model shield layers */}
          <div className="w-24 h-24 relative model-3d-rotating transition-transform duration-500 hover:pause select-none" id="physical-3d-hologram">
            
            {/* Top translucent glass face (representing foot care cap) */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/40 to-teal-500/20 rounded-full border border-emerald-300/30 backdrop-blur-xs flex items-center justify-center shadow-lg" style={{ transform: 'translateZ(20px)' }}>
              <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center">
                <Footprints className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_8px_#34d399]" />
              </div>
            </div>

            {/* Back face base plate */}
            <div className="absolute inset-0 bg-zinc-950/90 rounded-full border border-emerald-700/40 flex items-center justify-center shadow-black" style={{ transform: 'translateZ(-20px) rotateY(180deg)' }}>
              <span className="text-[8px] font-mono text-emerald-600 font-bold">FOOT SENSOR</span>
            </div>

            {/* Left connects */}
            <div className="absolute inset-0 bg-emerald-500/10 border-l border-emerald-400/20" style={{ transform: 'rotateY(90deg) translateZ(12px)' }} />
            <div className="absolute inset-0 bg-emerald-500/10 border-r border-emerald-400/20" style={{ transform: 'rotateY(-90deg) translateZ(12px)' }} />
          </div>

          {/* Anchors layered absolutely as selector nodes around the 3D widget */}
          <div className="absolute top-3 left-4" id="anchor-toes">
            <button
              onClick={() => setActive3dNode('toes')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold transition-all border ${
                active3dNode === 'toes'
                  ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
              }`}
            >
              • {language === 'ta' ? 'விரல்கள்' : 'Toes'}
            </button>
          </div>

          <div className="absolute top-3 right-4" id="anchor-nails">
            <button
              onClick={() => setActive3dNode('nails')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold transition-all border ${
                active3dNode === 'nails'
                  ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
              }`}
            >
              • {language === 'ta' ? 'நகங்கள்' : 'Nails'}
            </button>
          </div>

          <div className="absolute bottom-4 left-4" id="anchor-arch">
            <button
              onClick={() => setActive3dNode('arch')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold transition-all border ${
                active3dNode === 'arch'
                  ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
              }`}
            >
              • {language === 'ta' ? 'பாதவளைவு' : 'Arch'}
            </button>
          </div>

          <div className="absolute bottom-4 right-4" id="anchor-heel">
            <button
              onClick={() => setActive3dNode('heel')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold transition-all border ${
                active3dNode === 'heel'
                  ? 'bg-emerald-500 text-white border-emerald-400 scale-105 shadow-md'
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
              }`}
            >
              • {language === 'ta' ? 'குதிங்கால்' : 'Heel'}
            </button>
          </div>
        </div>

        {/* Feedback dynamic advice panel inside 3D viewer container */}
        <div className="w-full p-3.5 rounded-2xl bg-zinc-950/80 border border-neutral-800/80 text-left mt-2" id="advice-rendered-3d-node">
          <h4 className="text-[11px] font-bold font-display text-emerald-400 mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            {adviceObj.title}
          </h4>
          <p className="text-[10px] text-zinc-400 leading-snug">
            {adviceObj.text}
          </p>
        </div>
      </div>

      {/* STRICT EPIDEMIOLOGY: SYMPTOMS INDICATORS CARDS */}
      <div className="w-full p-4 rounded-3xl glass-panel border border-white/60 mb-5 text-left" id="symptoms-section">
        <h3 className="text-xs font-bold font-display text-slate-800 uppercase tracking-wide flex items-center gap-1.5 mb-3.5">
          <AlertTriangle className="w-4.5 h-4.5 text-rose-500" />
          {language === 'ta' ? 'துவக்க கட்ட அறிகுறிகள்' : 'Watch Out: DFU Symptoms'}
        </h3>

        <div className="grid grid-cols-2 gap-3" id="symptom-cards-grid">
          <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1.5">
            <div className="w-5 h-5 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-[10px]"><Eye className="w-3.5 h-3.5" /></div>
            <h4 className="text-[10px] font-bold text-slate-850 leading-none">{language === 'ta' ? 'நிறம் மாறுதல்' : 'Red/Dark Spots'}</h4>
            <p className="text-[9px] text-slate-500 leading-tight">{language === 'ta' ? 'அதிகப்படியான அழுத்தம் அல்லது அடிப்பட்ட காயம்' : 'Intense color changes signal friction.'}</p>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1.5">
            <div className="w-5 h-5 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center text-[10px]"><Droplet className="w-3.5 h-3.5" /></div>
            <h4 className="text-[10px] font-bold text-slate-850 leading-none">{language === 'ta' ? 'நீர் கசிவு' : 'Fluid/Drainage'}</h4>
            <p className="text-[9px] text-slate-500 leading-tight">{language === 'ta' ? 'அடிப்பகுதியில் சீழ் அல்லது திரவக் கசிவு' : 'Wetness is an early warning sign of tissue break.'}</p>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1.5">
            <div className="w-5 h-5 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center text-[10px]"><AlertTriangle className="w-3.5 h-3.5" /></div>
            <h4 className="text-[10px] font-bold text-slate-850 leading-none">{language === 'ta' ? 'தடித்த தோல்' : 'Thick Callus'}</h4>
            <p className="text-[9px] text-slate-500 leading-tight">{language === 'ta' ? 'ஆணி அல்லது தடிமனான மஞ்சள் தோல்' : 'Asymmetric dead skin that masks internal bleeding.'}</p>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1.5">
            <div className="w-5 h-5 rounded-lg bg-zinc-100 text-zinc-900 flex items-center justify-center text-[10px]"><Activity className="w-3.5 h-3.5" /></div>
            <h4 className="text-[10px] font-bold text-slate-850 leading-none">{language === 'ta' ? 'துர்நாற்றம்' : 'Unusual Odor'}</h4>
            <p className="text-[9px] text-slate-500 leading-tight">{language === 'ta' ? 'திசுக்கள் அழுகும் போது ஏற்படும் வாசனை' : 'Foul odor alerts to necrotic underlying infection.'}</p>
          </div>
        </div>
      </div>

      {/* INTERACTIVE COMPREHENSIVE ULCER PROGRESSION STAGES (WAGNER CLASSIFICATION) */}
      <div className="w-full p-4 rounded-3xl glass-panel border border-white/60 mb-5 text-left" id="progression-stages-section">
        <div className="flex items-center justify-between mb-3" id="progression-header">
          <div className="flex items-center gap-2">
            <Activity className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
            <h3 className="text-xs font-bold font-display text-slate-800 uppercase tracking-wide">
              {language === 'ta' ? 'புண்ணின் வளர்ச்சி நிலைகள்' : 'Ulcer Progression Stages'}
            </h3>
          </div>
          <span className="text-[8px] font-mono font-bold bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full border border-slate-200">
            WAGNER SCALE
          </span>
        </div>

        <p className="text-[10px] text-slate-500 font-sans mb-4 leading-relaxed">
          {language === 'ta'
            ? 'பாதப் புண்களின் தீவிரத்தை வகைப்படுத்தும் சர்வதேச மருத்துவக் குறியீடு இதோ. கீழே உள்ள நிலைகளைத் தொட்டு அதற்கான காரணங்களைக் காணவும்.'
            : 'Select the stages below to explore the chronological depth of subcutaneous tissue degradation, key symptoms, and essential preventive measures.'}
        </p>

        {/* 1. Horizontal Scrollable Stage Selector Chips */}
        <div className="flex gap-2 pb-3 overflow-x-auto no-scrollbar scroll-smooth" id="stages-scrollable-bar">
          {STAGES.map((item) => {
            const isActive = selectedStage === item.stage;
            return (
              <button
                key={item.stage}
                onClick={() => {
                  setSelectedStage(item.stage);
                  setShowTooltip(false);
                }}
                className={`py-2 px-3.5 rounded-2xl text-[10px] font-black shrink-0 transition-all duration-300 border flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{language === 'ta' ? `நிலை ${item.stage}` : `Stage ${item.stage}`}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />}
              </button>
            );
          })}
        </div>

        {/* 2. Primary Layout Block: Stage Data + Interactive SVG Illustration */}
        {(() => {
          const s = STAGES.find((st) => st.stage === selectedStage) || STAGES[0];
          return (
            <div className="mt-2.5 p-3.5 bg-slate-50/60 rounded-2xl border border-slate-100/80 flex flex-col gap-4" id="stage-panel-card">
              {/* Heading with severity badge */}
              <div className="flex items-center justify-between gap-2" id="stage-card-header">
                <h4 className="text-[11px] font-black text-rose-800 font-display uppercase tracking-wide leading-tight">
                  {language === 'ta' ? s.title.ta : s.title.en}
                </h4>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                  s.severity === 'low'
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    : s.severity === 'moderate'
                      ? 'bg-amber-50 text-amber-600 border border-amber-100'
                      : s.severity === 'high'
                        ? 'bg-orange-50 text-orange-600 border border-orange-100'
                        : 'bg-rose-50 text-rose-600 border border-rose-150 animate-pulse'
                }`}>
                  {language === 'ta' 
                    ? (s.severity === 'low' ? 'லேசானது' : s.severity === 'moderate' ? 'மிதமானது' : s.severity === 'high' ? 'அபாயம்' : 'தீவிர அவசரநிலை')
                    : s.severity}
                </span>
              </div>

              {/* Grid block containing interactive pictorial SVG on left, and descriptions on right */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center" id="stage-card-body">
                {/* Dynamically layered custom SVG skin cross section illustrating skin layers */}
                <div className="sm:col-span-5 bg-white rounded-2xl p-2.5 border border-slate-100 flex flex-col gap-1 text-center" id="svg-col-visual">
                  <p className="text-[8px] font-mono text-slate-400 uppercase font-black tracking-widest leading-none mb-1">
                    {language === 'ta' ? 'தோலின் ஆழமான அடுக்கு சித்திரம்' : 'Skin Layer Loss Mapping'}
                  </p>
                  
                  <svg viewBox="0 0 200 130" className="w-full max-w-[170px] h-auto drop-shadow-sm mx-auto" id="skin-slice-svg">
                    {/* Epidermis Layer */}
                    <path d="M 10 32 Q 100 27 190 32 L 190 45 Q 100 40 10 45 Z" fill="#fbcfe8" opacity="0.9" />
                    <text x="15" y="40" fontSize="5.5" className="fill-pink-700 font-mono font-bold">EPIDERMIS / வெளித்தோல்</text>

                    {/* Dermis Layer */}
                    <path d="M 10 45 Q 100 40 190 45 L 190 70 Q 100 65 10 70 Z" fill="#fecdd3" />
                    <text x="15" y="56" fontSize="5.5" className="fill-rose-700 font-mono font-bold">DERMIS / நடுத்தோல்</text>

                    {/* Deep Tissue/Muscle Layer */}
                    <path d="M 10 70 Q 100 65 190 70 L 190 100 Q 100 95 10 100 Z" fill="#fda4af" />
                    <text x="15" y="82" fontSize="5.5" className="fill-rose-800 font-mono font-bold">SUBCUTANEOUS TISSUE / கொழுப்புத் திசு</text>

                    {/* Bone Layer */}
                    <path d="M 30 105 L 170 105 L 160 120 L 40 120 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.75" />
                    <text x="75" y="114" fontSize="5.5" className="fill-slate-500 font-mono font-bold">BONE LAYER / எலும்புப் பகுதி</text>

                    {/* Stage 0 is intact skin */}
                    {selectedStage === 0 && (
                      <circle cx="100" cy="30" r="2.5" className="fill-emerald-500 animate-pulse" />
                    )}

                    {/* Stage 1: shallow lesion on epidermis layer */}
                    {selectedStage === 1 && (
                      <>
                        <path d="M 85 30 Q 100 44 115 30 Z" fill="#e11d48" />
                        <circle cx="100" cy="33" r="2" className="fill-amber-400 animate-pulse" />
                      </>
                    )}

                    {/* Stage 2: deeper lesion cut into dermis & muscle */}
                    {selectedStage === 2 && (
                      <>
                        <path d="M 72 29 Q 100 76 128 29 Z" fill="#be123c" />
                        <path d="M 82 45 Q 100 72 118 45 Z" fill="#9f1239" />
                        <circle cx="100" cy="56" r="2.5" className="fill-amber-300 animate-pulse" />
                      </>
                    )}

                    {/* Stage 3: deep lesion hitting bone layer, yellow infection indicators */}
                    {selectedStage === 3 && (
                      <>
                        <path d="M 62 28 Q 100 105 138 28 Z" fill="#9f1239" />
                        <path d="M 78 52 Q 100 105 122 52 Z" fill="#4c0519" />
                        <circle cx="100" cy="104" r="4" className="fill-yellow-400 animate-ping" />
                        <circle cx="100" cy="104" r="3" className="fill-amber-400" />
                        <text x="75" y="94" fontSize="5" className="fill-yellow-300 font-mono font-bold animate-bounce">OSTEOMYELITIS</text>
                      </>
                    )}

                    {/* Stage 4: black localized gangrene mask */}
                    {selectedStage === 4 && (
                      <>
                        <path d="M 10 32 Q 100 27 190 32 L 190 100 Q 100 95 10 100 Z" fill="#18181b" opacity="0.9" />
                        <path d="M 50 32 Q 100 115 150 32 Z" fill="#09090b" />
                        <circle cx="100" cy="65" r="7" className="fill-rose-600/30 animate-pulse" />
                        <text x="80" y="62" fontSize="7" className="fill-rose-500 font-mono font-black animate-pulse">NECROSIS / GANGRENE</text>
                      </>
                    )}
                  </svg>
                </div>

                <div className="sm:col-span-7 flex flex-col gap-3" id="svg-col-details">
                  {/* Localized Stage Description */}
                  <div>
                    <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
                      {language === 'ta' ? 'அறிகுறி விளக்கம்' : 'Clinical Description:'}
                    </span>
                    <p className="text-[10.5px] text-slate-600 font-sans leading-relaxed">
                      {language === 'ta' ? s.description.ta : s.description.en}
                    </p>
                  </div>

                  {/* Required Emergency action */}
                  <div className="p-2.5 bg-rose-50/50 border border-rose-100 rounded-xl">
                    <span className="text-[8px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-0.5">
                      {language === 'ta' ? 'தேவையான பாதுகாப்பு வழிமுறை' : 'Mandatory Offloading Action:'}
                    </span>
                    <p className="text-[10px] text-slate-700 font-sans leading-relaxed">
                      {language === 'ta' ? s.action.ta : s.action.en}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Interactive Tooltip Trigger and Link */}
              <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between pt-2 border-t border-slate-100/90 mt-1" id="stage-interactive-footer">
                <div className="relative">
                  <button
                    onClick={() => setShowTooltip(!showTooltip)}
                    className="text-[10px] text-rose-700 font-sans font-bold flex items-center gap-1.5 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Read clinical caution"
                    id="trigger-tooltip-btn"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-rose-500" />
                    <span>{language === 'ta' ? 'கிளினிக்கல் எச்சரிக்கை உதவிக்குறிப்பு' : 'Clinician Alert Tooltip'}</span>
                  </button>

                  {/* Animated Tooltip Bubble Overlay */}
                  {showTooltip && (
                    <div className="absolute left-0 bottom-7 z-30 w-64 p-3 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-800 text-[10px] leading-relaxed transition-all" id="tooltip-bubble">
                      <p>
                        {language === 'ta' ? s.tooltip.ta : s.tooltip.en}
                      </p>
                      <div className="absolute left-4 -bottom-1 w-2.5 h-2.5 bg-slate-900 rotate-45 border-r border-b border-slate-800" />
                    </div>
                  )}
                </div>

                {/* Direct Medical peer-reading outbound link */}
                <a
                  href={s.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 hover:text-purple-800 border border-purple-100 text-[10px] font-bold flex items-center justify-center gap-1 transition-colors"
                >
                  <span>{language === 'ta' ? 'மருத்துவ வாசிப்பு' : 'Read Scientific Literature'}</span>
                  <ExternalLink className="w-3 h-3 text-purple-500" />
                </a>
              </div>
            </div>
          );
        })()}

        {/* Local warning disclaimer footnote inside this specific tab as requested */}
        <div className="mt-4 p-3 rounded-2xl bg-amber-900/10 border border-amber-500/15 flex items-start gap-2 text-[9px] text-zinc-600 font-sans leading-tight" id="stages-local-warning">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
          <p>
            {language === 'ta'
              ? 'அறிவிப்பு: நிலைகள் பற்றிய தகவல்கள் விழிப்புணர்விற்காக மட்டுமே. உங்களுக்கோ அல்லது குடும்பத்தினருக்கோ புண் இருந்தால் உடனடியாக நீரிழிவு சிறப்பு மருத்துவரை அணுகவும்.'
              : 'Medical Warning: Wagner scale definitions are purely for clinical prevention awareness. Always bypass self-analysis and consult aqualified doctor immediately for treatment.'}
          </p>
        </div>
      </div>

      {/* VALID CLINICAL REFERENCE LINKS SECTION */}
      <div className="w-full p-4 rounded-3xl bg-emerald-50/40 border border-emerald-100 flex flex-col gap-3" id="clinical-references">
        <h4 className="text-[10px] font-mono font-bold text-emerald-800 tracking-wider">
          {language === 'ta' ? 'நம்பகமான சர்வதேச வழிகாட்டுதல்கள்' : 'VALID CLINICAL RESOURCES (GLOBAL)'}
        </h4>

        <div className="flex flex-col gap-2 shadow-inner" id="reference-hyperlinks-list">
          <a
            href="https://www.who.int/news-room/fact-sheets/detail/diabetes"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-white text-slate-700 hover:text-emerald-500 border border-slate-200/50 text-[10px] font-medium transition-colors cursor-pointer"
          >
            <span>World Health Organization (WHO) Diabetes FAQ</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="https://iwgdfguidelines.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-white text-slate-700 hover:text-emerald-500 border border-slate-200/50 text-[10px] font-medium transition-colors cursor-pointer"
          >
            <span>IWGDF Diabetic Foot Guidelines 2023</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <a
            href="https://www.diabetes.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-white text-slate-700 hover:text-emerald-500 border border-slate-200/50 text-[10px] font-medium transition-colors cursor-pointer"
          >
            <span>American Diabetes Association (ADA) Care Manual</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
