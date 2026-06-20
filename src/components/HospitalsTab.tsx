/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Phone, Hospital as HospIcon, Award, Map as MapIcon, Shield, Sparkles } from 'lucide-react';
import { Language, Hospital } from '../types';
import { HOSPITALS } from '../data';

interface HospitalsTabProps {
  language: Language;
}

export function HospitalsTab({ language }: HospitalsTabProps) {
  const [filterType, setFilterType] = useState<'all' | 'govt' | 'private'>('all');
  const [selectedHospId, setSelectedHospId] = useState<string>('hosp_chennai');

  // Filter hospitals based on selected type
  const filteredHospitals = HOSPITALS.filter((h) => {
    if (filterType === 'all') return true;
    return h.type === filterType;
  });

  // Ensure the selected hospital is part of the filtered list, otherwise fallback to the first item
  const selectedHospital = filteredHospitals.find((h) => h.id === selectedHospId) || filteredHospitals[0] || HOSPITALS[0];

  const handleDial = (contactNumber: string) => {
    window.open(`tel:${contactNumber.replace(/\s+/g, '')}`, '_self');
  };

  return (
    <div className="flex flex-col items-center w-full px-1 py-1 font-sans animate-fade-in" id="hospitals-tab-pane">
      {/* Page Header */}
      <div className="text-center mb-4" id="hosp-header">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <MapIcon className="w-5 h-5 text-emerald-500 animate-pulse" />
          {language === 'ta' ? 'தமிழ்நாடு சிறப்பு வார்டுகள்' : 'Tamil Nadu Specialists'}
        </h2>
        <p className="text-[11px] text-slate-500 mt-1 max-w-[320px]">
          {language === 'ta' 
            ? 'அரசு மற்றும் தனியார் பிரிவின் கீழ் உள்ள சிறப்பு பாதப் புண் சிகிச்சை மையங்கள்' 
            : 'Explore leading government divisions and verified private specialist clinics'}
        </p>
      </div>

      {/* DETAILED SEGMENT SELECTOR (Govt vs Private) */}
      <div className="w-full grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-2xl mb-4" id="govt-private-filter-bar">
        <button
          onClick={() => {
            setFilterType('all');
            const list = HOSPITALS;
            if (list.length > 0) setSelectedHospId(list[0].id);
          }}
          className={`py-2 rounded-xl text-[10px] font-bold transition-all text-center cursor-pointer ${
            filterType === 'all'
              ? 'bg-emerald-900 text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {language === 'ta' ? 'அனைத்தும்' : 'All Centers'}
        </button>

        <button
          onClick={() => {
            setFilterType('govt');
            const list = HOSPITALS.filter(h => h.type === 'govt');
            if (list.length > 0) setSelectedHospId(list[0].id);
          }}
          className={`py-2 rounded-xl text-[10px] font-bold transition-all text-center cursor-pointer ${
            filterType === 'govt'
              ? 'bg-emerald-950 text-white shadow-sm border-l border-emerald-800'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {language === 'ta' ? 'அரசு வார்டுகள்' : 'Govt Only'}
        </button>

        <button
          onClick={() => {
            setFilterType('private');
            const list = HOSPITALS.filter(h => h.type === 'private');
            if (list.length > 0) setSelectedHospId(list[0].id);
          }}
          className={`py-2 rounded-xl text-[10px] font-bold transition-all text-center cursor-pointer ${
            filterType === 'private'
              ? 'bg-teal-900 text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {language === 'ta' ? 'தனியார் கிளினிக்' : 'Private Special'}
        </button>
      </div>

      {/* STYLIZED VECTOR TAMIL NADU MAP BLOCK */}
      <div className="w-full p-4 rounded-3xl bg-emerald-950/85 border border-emerald-800/60 shadow-inner relative overflow-hidden mb-5 flex flex-col items-center" id="tn-map-frame">
        {/* Glow backdrop behind map */}
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-emerald-500/10 filter blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="absolute top-2.5 left-3 text-[10px] font-mono text-emerald-400 font-bold tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {language === 'ta' ? 'ஊடாடும் தமிழ்நாடு வரைபடம்' : 'ACTIVE CLINIC LOCATOR (TN)'}
        </div>

        {/* Legend */}
        <div className="absolute top-2.5 right-3 flex items-center gap-3 text-[8px] font-mono font-bold text-emerald-400/80">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            GOVT
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            PVT
          </span>
        </div>

        {/* SVG stylized outline representing Tamil Nadu simplified shape */}
        <div className="relative w-full max-w-[280px] aspect-[4/5] mt-4 flex items-center justify-center" id="vector-canvas-map">
          <svg
            viewBox="0 0 100 120"
            className="w-full h-full text-emerald-900/40 drop-shadow-[0_4px_12px_rgba(4,20,17,0.5)]"
          >
            {/* Artistic Tamil Nadu polygon template */}
            <path
              d="M 68 12 Q 78 10, 83 15 Q 89 20, 80 25 Q 73 29, 68 35 Q 56 46, 52 52 Q 45 61, 48 72 Q 53 82, 50 94 Q 47 101, 35 112 Q 28 116, 25 108 Q 23 103, 20 89 Q 15 76, 20 62 Q 22 55, 14 50 Q 8 46, 12 36 Q 16 26, 25 25 Q 35 24, 45 20 Q 55 15, 68 12"
              fill="rgba(16, 185, 129, 0.08)"
              stroke="rgba(52, 211, 153, 0.4)"
              strokeWidth="1.2"
              strokeDasharray="1.5"
            />
            
            {/* Visual Grid Lines to represent clinical layout */}
            <line x1="10" y1="30" x2="90" y2="30" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
            <line x1="10" y1="60" x2="90" y2="60" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
            <line x1="10" y1="90" x2="90" y2="90" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.5" />
          </svg>

          {/* Interactive Coordinate Pins (rendering ONLY filtered elements) */}
          {filteredHospitals.map((h) => {
            const isSelected = h.id === selectedHospId;
            const isGovt = h.type === 'govt';
            return (
              <button
                key={h.id}
                onClick={() => setSelectedHospId(h.id)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all p-1 group z-10 cursor-pointer"
                style={{ left: `${h.coordinates.x}%`, top: `${h.coordinates.y}%` }}
                id={`map-pin-${h.id}`}
              >
                {/* Ping animation behind selected station */}
                {isSelected && (
                  <span className={`absolute inset-0 w-8 h-8 -m-1.5 rounded-full animate-ping ${
                    isGovt ? 'bg-emerald-400/35' : 'bg-cyan-400/35'
                  }`} />
                )}
                
                {/* Physical pin indicator */}
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shadow-lg transition-transform ${
                  isSelected 
                    ? `${isGovt ? 'bg-emerald-400' : 'bg-cyan-400'} text-slate-900 scale-125 ring-4 ${isGovt ? 'ring-emerald-400/20' : 'ring-cyan-400/20'}` 
                    : `${isGovt ? 'bg-emerald-800 text-emerald-200' : 'bg-cyan-900 text-cyan-200'} hover:scale-110`
                }`}>
                  <MapPin className="w-3 h-3 stroke-[2.5]" />
                </div>

                {/* Micro tooltip */}
                <span className={`absolute left-1/2 -translate-x-1/2 bottom-6 text-[8px] font-bold font-mono px-1.5 py-0.5 rounded shadow-md pointer-events-none transition-all shrink-0 ${
                  isSelected 
                    ? `${isGovt ? 'bg-emerald-400' : 'bg-cyan-400'} text-slate-900 opacity-100 scale-100` 
                    : 'bg-slate-800 text-slate-300 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'
                }`}>
                  {h.locationName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FILTERED CLINIC CHIPS LIST */}
      <div className="flex gap-1.5 overflow-x-auto w-full no-scrollbar pb-3.5 shrink-0" id="city-pill-selector-bar">
        {filteredHospitals.map((hp) => {
          const isSelected = hp.id === selectedHospId;
          const isPrivate = hp.type === 'private';
          return (
            <button
              key={hp.id}
              onClick={() => setSelectedHospId(hp.id)}
              className={`px-3.5 py-2 rounded-xl text-[10px] font-bold transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer ${
                isSelected
                  ? hp.type === 'private' 
                    ? 'bg-teal-900 text-white shadow-md' 
                    : 'bg-emerald-900 text-white shadow-md'
                  : 'bg-slate-100 border border-slate-200/60 text-slate-500 hover:bg-slate-200'
              }`}
            >
              <MapPin className={`w-3 h-3 ${isPrivate ? 'text-teal-500' : 'text-emerald-500'}`} />
              <span>{hp.locationName}</span>
              <span className={`text-[8px] px-1 rounded font-mono ${
                isPrivate ? 'bg-teal-100 text-teal-800' : 'bg-emerald-100 text-emerald-850'
              }`}>
                {isPrivate ? 'PVT' : 'GOVT'}
              </span>
            </button>
          );
        })}
      </div>

      {/* SELECTED HOSPITAL DETAIL CARD (Beautiful liquid glassmorphism card template) */}
      {selectedHospital && (
        <div className="w-full p-4 rounded-3xl glass-panel relative overflow-hidden transition-all duration-300" id="hosp-rendered-details-card">
          {/* Top backdrop glow matching center type */}
          <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl pointer-events-none opacity-40 ${
            selectedHospital.type === 'private' ? 'bg-teal-450' : 'bg-emerald-450'
          }`} />

          <div className="flex items-start gap-3 mb-3.5" id="hosp-banner">
            <div className={`w-9.5 h-9.5 rounded-xl flex items-center justify-center shrink-0 ${
              selectedHospital.type === 'private' 
                ? 'bg-teal-50 text-teal-700' 
                : 'bg-emerald-50 text-emerald-600'
            }`}>
              <HospIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1 leading-none">
                <span className={`text-[8px] font-mono font-black tracking-wider px-1.5 py-0.5 rounded leading-none ${
                  selectedHospital.type === 'private' 
                    ? 'bg-teal-100 text-teal-850' 
                    : 'bg-emerald-100 text-emerald-900'
                }`}>
                  {selectedHospital.type === 'private' 
                    ? (language === 'ta' ? 'தனியார் சிறப்பு மையம்' : 'PRIVATE SPECIALIST UNIT') 
                    : (language === 'ta' ? 'அரசு சிறப்பு வார்டு' : 'GOVT SPECIALTY DIVISION')
                  }
                </span>
              </div>
              <h3 className="text-xs font-bold font-display text-slate-800 leading-tight">
                {language === 'ta' ? selectedHospital.name.ta : selectedHospital.name.en}
              </h3>
            </div>
          </div>

          <hr className="border-slate-100/80 my-3" />

          {/* Specialist doctor details */}
          <div className="flex items-center gap-2.5 mb-2.5" id="spec-row">
            <Award className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="text-[10px] text-slate-600 font-medium font-sans">
              <strong>{language === 'ta' ? 'முதன்மை மருத்துவர்:' : 'Specialist Consultant: '} </strong>
              {language === 'ta' ? selectedHospital.specialist.ta : selectedHospital.specialist.en}
            </span>
          </div>

          {/* Postal Address */}
          <div className="flex items-start gap-2.5 mb-4.5" id="address-row">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span className="text-[10px] text-slate-500 font-sans leading-relaxed">
              {language === 'ta' ? selectedHospital.address.ta : selectedHospital.address.en}
            </span>
          </div>

          {/* Responsive dial telephone link button */}
          <button
            onClick={() => handleDial(selectedHospital.contact)}
            className={`w-full py-3 rounded-2xl text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-[0.98] duration-150 transition-all cursor-pointer shadow-md ${
              selectedHospital.type === 'private'
                ? 'bg-gradient-to-tr from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 shadow-teal-200'
                : 'bg-gradient-to-tr from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 shadow-emerald-200'
            }`}
            id="dial-hosp-btn"
          >
            <Phone className="w-3.5 h-3.5 fill-white animate-pulse" />
            <span>{language === 'ta' ? 'தொடர்பு கொள்ள:' : 'Call Specialist Hotline:'} {selectedHospital.contact}</span>
          </button>
        </div>
      )}

      {/* Small medical warning footer for HospitalsTab */}
      <div className="w-full mt-4 p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-2" id="hosp-caution-footer">
        <HospIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-[9px] text-zinc-400 font-sans leading-tight">
          {language === 'ta'
            ? 'அறிவிப்பு: இந்த மருத்துவ பட்டியல் ஒரு தற்காலிக வழிகாட்டி மட்டுமே. மருத்துவ அவசர நிலைகளுக்கு உடனடியாக உள்ளூர் அரசு அல்லது தனியார் அவசர பிரிவை தொடர்பு கொள்ளவும்.'
            : 'Disclaimer: This specialist center directory is only a supportive guide. For serious wounds or medical emergencies, please bypass listings and visit an emergency clinical room immediately.'}
        </p>
      </div>
    </div>
  );
}
