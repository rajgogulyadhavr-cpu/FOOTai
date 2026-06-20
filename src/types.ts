/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'ta';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface RiskAnalysis {
  riskLevel: 'Low' | 'Medium' | 'High';
  prediction: 'Normal' | 'DFU';
  confidence: number;
  explanation: {
    en: string;
    ta: string;
  };
  dos: {
    en: string[];
    ta: string[];
  };
  donts: {
    en: string[];
    ta: string[];
  };
}

export interface FoodCard {
  id: string;
  name: {
    en: string;
    ta: string;
  };
  image: string;
  type: 'eat' | 'avoid';
  benefit: {
    en: string;
    ta: string;
  };
}

export interface PreventionTip {
  id: string;
  title: {
    en: string;
    ta: string;
  };
  description: {
    en: string;
    ta: string;
  };
  iconName: string;
}

export interface Hospital {
  id: string;
  name: {
    en: string;
    ta: string;
  };
  specialist: {
    en: string;
    ta: string;
  };
  address: {
    en: string;
    ta: string;
  };
  contact: string;
  locationName: string;
  type?: 'govt' | 'private';
  coordinates: {
    x: number; // Percent on map (0-100) for beautiful SVG plotting
    y: number; // Percent on map (0-100)
  };
}
