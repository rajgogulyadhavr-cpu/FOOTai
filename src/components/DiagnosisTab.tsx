// @ts-nocheck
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
  const [showLiveCam, setShowLiveCam] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowLiveCam(true);
    } catch (e) {
      setErr(language === 'ta' ? 'கேமரா அனுமதி கிடைக்கவில்லை.' : 'Camera access denied.');
    }
  };

  const captureWebcamSnapshot = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setSelectedImage(dataUrl);
      setShowLiveCam(false);
      streamRef.current?.getTracks().forEach(t => t.stop());
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="flex flex-col items-center w-full p-4">
      <h2 className="text-xl font-bold">{d.scanTab}</h2>
      {err && <p className="text-red-500">{err}</p>}
      
      {!showLiveCam && !selectedImage && (
        <div className="flex flex-col gap-4">
          <button onClick={startWebcam} className="bg-emerald-500 text-white p-4 rounded-xl">Capture Photo</button>
          <button onClick={() => fileInputRef.current?.click()} className="bg-slate-200 p-4 rounded-xl">Upload File</button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        </div>
      )}
      
      {showLiveCam && (
        <div className="flex flex-col gap-2">
          <video ref={videoRef} autoPlay playsInline className="w-full rounded-2xl" />
          <button onClick={captureWebcamSnapshot} className="bg-blue-600 text-white p-3 rounded-lg">Snapshot</button>
        </div>
      )}
    </div>
  );
}
