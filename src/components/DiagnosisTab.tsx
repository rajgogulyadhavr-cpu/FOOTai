/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, AlertTriangle, CheckCircle, RefreshCw, Footprints, Ban, Check, Info } from 'lucide-react';
import { Language, RiskAnalysis } from '../types';
import { DICTIONARY } from '../data';

interface DiagnosisTabProps {
  language: Language;
}

export function DiagnosisTab({ language }: DiagnosisTabProps) {
  const d = DICTIONARY[language];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<RiskAnalysis | null>(null);
  const [err, setErr] = useState<string | null>(null);

  // Live webcam state
  const [showLiveCam, setShowLiveCam] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // File Upload / Standard Capture Ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Cleanup webcam stream on unmount
  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  const startWebcam = async () => {
    setErr(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setShowLiveCam(true);
    } catch (error: any) {
      console.error('Camera capture error:', error);
      setErr(language === 'ta' ? 'கேமரா அணுகல் அனுமதி மறுக்கப்பட்டுள்ளது.' : 'Camera access permission denied or unavailable.');
    }
  };

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setShowLiveCam(false);
  };

  const captureWebcamSnapshot = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setSelectedImage(dataUrl);
        stopWebcam();
        analyzeFootImage(dataUrl);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setSelectedImage(reader.result);
          analyzeFootImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeFootImage = async (base64DataUrl: string) => {
    setIsAnalyzing(true);
    setErr(null);
    setResult(null);

    try {
      // Extract clean raw base64 string
      const commaIndex = base64DataUrl.indexOf(',');
      const rawBase64 = commaIndex !== -1 ? base64DataUrl.substring(commaIndex + 1) : base64DataUrl;
      const mimeType = base64DataUrl.substring(5, base64DataUrl.indexOf(';')) || 'image/jpeg';

      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: rawBase64, mimeType })
      });

      if (!response.ok) {
        throw new Error(language === 'ta' ? 'பரிசோதனை செய்வதில் பிழை ஏற்பட்டது.' : 'Server side analysis returned an error status.');
      }

      const reportData: RiskAnalysis = await response.json();
      setResult(reportData);
    } catch (e: any) {
      console.error(e);
      setErr(e.message || 'Error conducting AI Foot Diagnosis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetDiagnosis = () => {
    setSelectedImage(null);
    setResult(null);
    setErr(null);
    stopWebcam();
  };

  return (
    <div className="flex flex-col items-center w-full px-1 py-1" id="diagnosis-tab-container">
      {/* Title block */}
      <div className="text-center mb-5" id="scan-heading-block">
        <h2 className="text-xl font-display font-bold text-slate-800 tracking-tight flex items-center justify-center gap-1.5 leading-none">
          <Footprints className="w-5 h-5 text-emerald-500 animate-pulse" />
          {d.scanTab}
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-[320px] mx-auto font-sans leading-relaxed">
          {d.uploadDesc}
        </p>
      </div>

      {err && (
        <div className="w-full mb-4 p-3 bg-red-50/80 border border-red-200/50 rounded-2xl flex items-start gap-2 text-xs text-red-600 font-sans" id="scan-error-msg">
          <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{err}</span>
        </div>
      )}

      {/* STATE 1: INITIAL CHOOSE IMAGE (No image, not analyzing) */}
      {!selectedImage && !isAnalyzing && !showLiveCam && (
        <div className="w-full flex flex-col gap-4" id="upload-panel">
          {/* Main Drag/Drop Glass Area */}
          <div
            className="w-full py-10 px-4 rounded-3xl border-2 border-dashed border-slate-300 bg-white/30 backdrop-blur-md flex flex-col items-center justify-center text-center cursor-pointer hover:border-emerald-400 hover:bg-white/40 transition-all duration-300"
            onClick={() => fileInputRef.current?.click()}
            id="drag-drop-zone"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 shadow-inner shadow-emerald-100/50">
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-slate-700 font-sans">
              {d.uploadPrompt}
            </p>
            <p className="text-xs text-slate-400 mt-2">
              JPG, PNG {language === 'ta' ? 'வடிவங்கள்' : 'formats up to 10MB'}
            </p>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            id="foot-file-input"
          />

          {/* Camera Buttons Row */}
          <div className="grid grid-cols-2 gap-3" id="launch-actions">
            <button
              onClick={startWebcam}
              className="py-3.5 px-4 rounded-2xl bg-emerald-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-200/50 active:scale-95 transition-transform"
              id="start-webcam-btn"
            >
              <Camera className="w-4 h-4" />
              {d.captureBtn}
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="py-3.5 px-4 rounded-2xl glass-button text-slate-700 font-medium text-xs flex items-center justify-center gap-1.5"
              id="trigger-file-btn"
            >
              <Upload className="w-4 h-4 text-slate-500" />
              {d.uploadBtn}
            </button>
          </div>
        </div>
      )}

      {/* STATE 2: LIVE WEBCAM SCANNING VIEW */}
      {showLiveCam && (
        <div className="w-full flex flex-col items-center gap-4 bg-slate-900 rounded-3xl p-3 overflow-hidden shadow-xl shadow-slate-900/10" id="live-webcam-frame">
          <div className="relative w-full rounded-2xl bg-black overflow-hidden aspect-[4/3]" id="webcam-view-port">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
            {/* Overlay indicators */}
            <div className="absolute inset-0 border-2 border-emerald-400/40 m-6 rounded-2xl flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 border-t-2 border-l-2 border-emerald-400 absolute top-0 left-0 rounded-tl-lg" />
              <div className="w-10 h-10 border-t-2 border-r-2 border-emerald-400 absolute top-0 right-0 rounded-tr-lg" />
              <div className="w-10 h-10 border-b-2 border-l-2 border-emerald-400 absolute bottom-0 left-0 rounded-bl-lg" />
              <div className="w-10 h-10 border-b-2 border-r-2 border-emerald-400 absolute bottom-0 right-0 rounded-br-lg" />
              <p className="text-[10px] text-emerald-400 bg-black/50 px-2.5 py-1 rounded-full font-mono">
                {language === 'ta' ? 'பாதத்தை காட்டவும்' : 'Align foot inside box'}
              </p>
            </div>
          </div>

          <div className="flex gap-2 w-full justify-center" id="webcam-controls">
            <button
              onClick={captureWebcamSnapshot}
              className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-medium text-xs hover:bg-emerald-600"
              id="webcam-snap-btn"
            >
              {language === 'ta' ? 'படம் பிடிக்கவும்' : 'Capture Snapshot'}
            </button>
            <button
              onClick={stopWebcam}
              className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 font-medium text-xs hover:bg-slate-700"
              id="webcam-cancel-btn"
            >
              {language === 'ta' ? 'மூடுக' : 'Close'}
            </button>
          </div>
        </div>
      )}

      {/* STATE 3: ANALYZING LOADER STATE */}
      {isAnalyzing && (
        <div className="w-full py-16 flex flex-col items-center justify-center text-center" id="scan-analyzing-loader">
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute w-20 h-20 rounded-full border-4 border-emerald-400/10 animate-ping" />
            <div className="absolute w-16 h-16 rounded-full border-4 border-emerald-400/20 animate-spin border-t-emerald-500" />
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-md">
              <Camera className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <p className="text-sm font-semibold text-emerald-700 animate-pulse font-sans">
            {d.predicting}
          </p>
          <p className="text-xs text-slate-400 mt-2 max-w-[280px]">
            {language === 'ta' ? 'ஜெமினி AI உங்கள் பாதத்துணையை ஆராய்கிறது. தற்காலிகமாக காத்திருக்கவும்!' : 'Our Gemini Clinical AI is inspecting dermatological skin features.'}
          </p>
        </div>
      )}

      {/* STATE 4: DFU RESULT DISPLAY PAGE */}
      {result && (
        <div className="w-full flex flex-col gap-4" id="prediction-results-area">
          {/* Clean header summary card */}
          <div className="p-4 rounded-3xl glass-panel relative overflow-hidden" id="glass-report-card">
            {/* Visual backdrop color bleed depending on hazard */}
            <div className={`absolute top-0 right-0 w-36 h-36 rounded-full filter blur-3xl opacity-20 -mr-6 -mt-6 ${
              result.riskLevel === 'High' ? 'bg-red-500' : result.riskLevel === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
            }`} />

            <div className="flex items-center justify-between mb-3" id="risk-status">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                {d.resultsHeader}
              </span>
              <button
                onClick={resetDiagnosis}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 active:scale-95 duration-150"
                title="Scan another foot"
                id="reset-scan"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {/* Classification Prediction Normal or DFU Badge */}
            <div className="mb-4 p-2 bg-slate-900/10 border border-slate-200/40 rounded-xl flex items-center justify-between" id="classification-badge">
              <span className="text-[10px] text-slate-500 font-sans font-bold leading-none">
                {language === 'ta' ? 'பரிசோதனை வகைபாடு' : 'AI Classification:'}
              </span>
              <div className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider font-display flex items-center gap-1 shadow-sm leading-none ${
                result.prediction === 'DFU'
                  ? 'bg-rose-600 text-white shadow-rose-200/40 animate-pulse'
                  : 'bg-emerald-600 text-white shadow-emerald-200/40'
              }`}>
                {result.prediction === 'DFU' ? (
                  <>
                    <AlertTriangle className="w-3 h-3 stroke-[2.5]" />
                    {language === 'ta' ? 'பாதப் புண் பாதிப்பு (DFU)' : 'DFU - Diabetic Foot Ulcer'}
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-3 h-3 stroke-[2.5]" />
                    {language === 'ta' ? 'சாதாரண ஆரோக்கியப் பாதம்' : 'NORMAL HEALTHY FOOT'}
                  </>
                )}
              </div>
            </div>

            {/* Main Risk Display Row */}
            <div className="flex items-center gap-3.5" id="risk-level-badge-layout">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                result.riskLevel === 'High' 
                  ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                  : result.riskLevel === 'Medium' 
                    ? 'bg-amber-50 text-amber-600 border border-amber-100' 
                    : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
              }`}>
                {result.riskLevel === 'High' ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : result.riskLevel === 'Medium' ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <CheckCircle className="w-6 h-6" />
                )}
              </div>

              <div>
                <p className="text-xs text-slate-400 font-sans leading-none mb-1">
                  {d.riskTitle}
                </p>
                <h3 className={`text-xl font-display font-black leading-none ${
                  result.riskLevel === 'High' 
                    ? 'text-rose-600' 
                    : result.riskLevel === 'Medium' 
                      ? 'text-amber-600' 
                      : 'text-emerald-700'
                }`}>
                  {result.riskLevel === 'High' 
                    ? d.highRisk 
                    : result.riskLevel === 'Medium' 
                      ? d.medRisk 
                      : d.lowRisk}
                </h3>
              </div>
              
              <div className="ml-auto text-right">
                <span className="text-[10px] text-slate-400 block font-mono">{d.confidence}</span>
                <span className="text-sm font-mono font-bold text-slate-700">{result.confidence}%</span>
              </div>
            </div>

            {/* Brief Medical text description */}
            <hr className="border-slate-100 my-3.5" />
            <p className="text-xs text-slate-600 font-sans leading-relaxed">
              {language === 'ta' ? result.explanation.ta : result.explanation.en}
            </p>
          </div>

          {/* DFU RESULT DETAILS PAGE: WHAT TO DO & WHAT NOT TO DO CARDS */}
          <div className="grid grid-cols-1 gap-3.5" id="advice-columns">
            {/* DO's */}
            <div className="p-4 rounded-3xl bg-emerald-50/60 border border-emerald-100 shadow-sm" id="dos-advice-card">
              <h4 className="text-xs font-display font-bold text-emerald-800 flex items-center gap-1.5 mb-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                {d.whatToDo}
              </h4>
              <ul className="flex flex-col gap-2">
                {(language === 'ta' ? result.dos.ta : result.dos.en).map((item, idx) => (
                  <li key={idx} className="text-[11px] text-slate-600 font-sans leading-snug flex items-start gap-1.5">
                    <span className="text-emerald-500 select-none shrink-0 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DONT's */}
            <div className="p-4 rounded-3xl bg-rose-50/60 border border-rose-100 shadow-sm" id="donts-advice-card">
              <h4 className="text-xs font-display font-bold text-rose-800 flex items-center gap-1.5 mb-2">
                <span className="w-4 h-4 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                  <Ban className="w-2.5 h-2.5" />
                </span>
                {d.whatNotToDo}
              </h4>
              <ul className="flex flex-col gap-2">
                {(language === 'ta' ? result.donts.ta : result.donts.en).map((item, idx) => (
                  <li key={idx} className="text-[11px] text-slate-600 font-sans leading-snug flex items-start gap-1.5">
                    <span className="text-rose-400 select-none shrink-0 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Warning disclaimer note */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2.5" id="medical-disclaimer">
            <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
            <div className="flex flex-col gap-1 text-[10px] text-slate-500 font-sans leading-relaxed">
              <p>
                <strong>Early Prevention Tool:</strong> This is purely an early prevention and pocket screening awareness tool to alert you early. This does NOT replace professional diagnosis. You must always consult a registered healthcare provider / diabetologist.
              </p>
              <p className="text-[9px] text-slate-400">
                <strong>முன்னெச்சரிக்கை அறிவிப்பு:</strong> இது ஆரம்பகட்ட பாதப் புண் பாதிப்பை கண்டறிவதற்கான ஒரு உதவிக்கருவி மட்டுமே. தகுதியான முடிவுகளுக்கு உடனடியாக நரம்பியல் அல்லது நீரிழிவு சிறப்பு மருத்துவரை நேரில் அணுக வேண்டும்.
              </p>
            </div>
          </div>

          <button
            onClick={resetDiagnosis}
            className="w-full py-3 rounded-2xl bg-slate-800 text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 duration-100"
            id="scan-another-footer-btn"
          >
            <RefreshCw className="w-4 h-4" />
            {language === 'ta' ? 'மீண்டும் பரிசோதிக்கவும்' : 'Scan a New Photo'}
          </button>
        </div>
      )}
    </div>
  );
}
