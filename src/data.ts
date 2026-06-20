/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FoodCard, PreventionTip, Hospital } from './types';
<<<<<<< HEAD
import turkeyBerryStewImg from './assets/images/turkey_berry_stew_1781941700963.jpg';
import refinedStarchImg from './assets/images/refined_starch_1781941717143.jpg';

// ... (Rest of DICTIONARY, HOSPITAL_DATA, PREVENTION_TIPS remain fully consistent and unchanged)
=======

export const DICTIONARY = {
  en: {
    appName: "FootGuard AI",
    subTitle: "Smart Foot Care & Diabetic Screening",
    language: "Tamil / தமிழ்",
    scanTab: "Scan",
    voiceTab: "Voice AI",
    textTab: "Text AI",
    dietTab: "Diet",
    preventTab: "Prevention",
    hospitalsTab: "TN Clinics",
    dfuInfoTab: "DFU Education",
    riskTitle: "Risk Level",
    lowRisk: "Low",
    medRisk: "Medium",
    highRisk: "High",
    predicting: "Analyzing photo...",
    uploadPrompt: "Upload or Take a Foot Photo",
    uploadDesc: "Place your foot in good lighting for accurate screening",
    captureBtn: "Take Photo",
    uploadBtn: "Upload Image",
    resultsHeader: "DFU Diagnostic Report",
    whatToDo: "What to Do",
    whatNotToDo: "What NOT to Do",
    voiceClick: "Tap to Speak",
    voiceListening: "Listening...",
    voiceProcessing: "Thinking...",
    voiceInstructions: "Talk in English or Tamil. AI answers aloud.",
    voiceErr: "Microphone error or permission denied.",
    textPlaceholder: "Type symptoms, or ask foot care advice here...",
    dietTitle: "Nutrition Guide",
    dietSub: "Eat and avoid list for blood sugar & nerve protection",
    eatHeader: "EAT - Ideal Foods",
    avoidHeader: "AVOID - High Risk Foods",
    preventTitle: "Prevention Tips",
    preventSub: "Daily diabetic foot maintenance checklist",
    confidence: "Confidence Level",
    hospTitle: "Tamil Nadu DFU Specialist Hospitals",
    hospSub: "Interactive map of state centers & quick dial support",
    infoTitle: "Understanding Diabetic Foot Ulcers",
    infoSub: "Origins, warning symptoms, and clinical references",
  },
  ta: {
    appName: "புட்கார்டு AI",
    subTitle: "சரியான பாத பராமரிப்பு & சர்க்கரை நோய் பரிசோதனை",
    language: "English / ஆங்கிலம்",
    scanTab: "பரிசோதனை",
    voiceTab: "குரல் AI",
    textTab: "உரை AI",
    dietTab: "உணவுமுறை",
    preventTab: "தற்காப்பு",
    hospitalsTab: "மருத்துவமனைகள்",
    dfuInfoTab: "அறிவுரைப் பக்கம்",
    riskTitle: "அபாய நிலை",
    lowRisk: "குறைவு",
    medRisk: "மிதமானது",
    highRisk: "அதிகம்",
    predicting: "படம் பரிசோதிக்கப்படுகிறது...",
    uploadPrompt: "பாதத்தின் புகைப்படத்தை பதிவேற்றவும்",
    uploadDesc: "துல்லியமான பரிசோதனைக்கு பாதத்தினை நல்ல வெளிச்சத்தில் படம் பிடிக்கவும்",
    captureBtn: "படம் எடுக்கவும்",
    uploadBtn: "கோப்பைத் தேர்ந்தெடுக்கவும்",
    resultsHeader: "பாத புண் கண்டறிதல் அறிக்கை",
    whatToDo: "செய்ய வேண்டியவை",
    whatNotToDo: "செய்யக் கூடாதவை",
    voiceClick: "பேசுவதற்கு அழுத்தவும்",
    voiceListening: "கேட்கிறது...",
    voiceProcessing: "யோசிக்கிறது...",
    voiceInstructions: "ஆங்கிலம் அல்லது தமிழில் பேசவும். AI உரக்கப் பதிலளிக்கும்.",
    voiceErr: "ஒலிவாங்கி பிழை அல்லது அனுமதி மறுக்கப்பட்டது.",
    textPlaceholder: "அறிகுறிகளை தட்டச்சு செய்யவும், அல்லது பாத பாதுகாப்பு ஆலோசனை கேட்கவும்...",
    dietTitle: "உணவுமுறை கையேடு",
    dietSub: "இரத்த சர்க்கரை மற்றும் நரம்பு பாதுகாப்பிற்கான உணவுகள்",
    eatHeader: "சாப்பிட வேண்டியவை",
    avoidHeader: "தவிர்க்க வேண்டியவை",
    preventTitle: "தற்காப்பு குறிப்புகள்",
    preventSub: "தினசரி பாத பராமரிப்பு சரிபார்ப்பு பட்டியல்",
    confidence: "நம்பகத்தன்மை நிலை",
    hospTitle: "தமிழ்நாடு பாதச்சிகிச்சை மருத்துவமனைகள்",
    hospSub: "அரசு மற்றும் தனியார் மையங்களின் வரைபடம்",
    infoTitle: "பாதப் புண் விழிப்புணர்வு",
    infoSub: "புண்கள் ஏற்படக் காரணம் மற்றும் பராமரிப்பு வழிகாட்டிகள்",
  }
};

export const FOOD_CARDS: FoodCard[] = [
  // --- DETAILED HEALTHY EAT FOODS (10 ITEMS) ---
  {
    id: "eat_1",
    name: {
      en: "Murungai Keerai (Moringa Leaf Soup / Poriyal)",
      ta: "முருங்கைக்கீரை சூப் / பொரியல் (இரும்புச் சத்து)"
    },
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
    type: "eat",
    benefit: {
      en: "Rich in iron, calcium, and vitamin C. Speeds up peripheral nerve regeneration and microvascular flow in feet.",
      ta: "பூர்வீக முருங்கைக்கீரை வாரம் இருமுறை. அதிகப்படியான இரும்புச்சத்து மற்றும் ஆன்டி-ஆக்ஸிடன்ட்கள் நிறைந்துள்ளதால் நரம்பு எரிச்சலை முற்றிலும் தடுக்கும்."
    }
  },
  {
    id: "eat_2",
    name: {
      en: "Kambu & Thinai (Pearl & Foxtail Millets)",
      ta: "பாரம்பரிய கம்பு மற்றும் தினை கூழ் / சாப்பாடு"
    },
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=400&q=80",
    type: "eat",
    benefit: {
      en: "Traditional whole grain millets with a very low glycemic index. Prevents post-meal arterial glucose spikes.",
      ta: "சாதாரண அரிசியைக் காட்டிலும் குறைந்த சர்க்கரை குறியீடு (Low GI) கொண்டது. ரத்த சர்க்கரை அளவை கட்டுப்படுத்தி சிறு இரத்த நாளங்களை பலப்படுத்தும்."
    }
  },
  {
    id: "eat_3",
    name: {
      en: "Mappillai Samba Rice (Traditional Parboiled Red Rice)",
      ta: "மாப்பிள்ளை சம்பா சிவப்பு அரிசி சாப்பாடு"
    },
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    type: "eat",
    benefit: {
      en: "Unpolished red rice rich in natural fiber and Vitamin B1 (Thiamine). Prevents lower limb numbness and neuropathy.",
      ta: "உமி நீக்கப்படாத பாரம்பரிய சிவப்பு அரிசி வகை. வைட்டமின் பி1 (தயமின்) சத்து மிகுதியாக உள்ளதால் கால் மரத்துப்போதலை குணமாக்கும்."
    }
  },
  {
    id: "eat_4",
    name: {
      en: "Nethili Meen Kuzhambu (Small Anchovies Stew - Omega-3)",
      ta: "நெத்திலி மீன் குழம்பு (ஒமேகா-3 மற்றும் புரதம்)"
    },
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80",
    type: "eat",
    benefit: {
      en: "Small regional fish prepared as a non-fried tamarind gravy. Loaded with lean proteins & Omega-3 to heal skin ulcers.",
      ta: "எண்ணெயில் வறுக்காத பாரம்பரிய மாங்காய் மீன் குழம்பு. இதிலுள்ள ஒமேகா-3 கொழுப்பு அமிலங்கள் பாதப்புண் திசுக்களை வேகமாக புதுப்பிக்கும்."
    }
  },
  {
    id: "eat_7",
    name: {
      en: "Inji-Poondu Rasam (Ginger-Garlic Herbal Soup)",
      ta: "இஞ்சி-பூண்டு நரம்பு ஊக்க ரசம்"
    },
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80",
    type: "eat",
    benefit: {
      en: "A warm, thin traditional herbal soup packed with gingerol and allicin. Acts as a natural vasodilator, improving circulation to toes.",
      ta: "இஞ்சி பூண்டு மற்றும் மிளகு கலந்த ரசம். இது இரத்த நாளங்களை விரிவடையச் செய்து பாதத்தின் விரல் நுனிகள் வரை இரத்த ஓட்டத்தை மேம்படுத்தும்."
    }
  },
  {
    id: "eat_10",
    name: {
      en: "Sundaikkai Kuzhambu (Turkey Berry Stew)",
      ta: "சுண்டைக்காய் காரக்குழம்பு (நோய் எதிர்ப்புச் சக்தி)"
    },
    image: "/src/assets/images/turkey_berry_stew_1781938903038.jpg",
    type: "eat",
    benefit: {
      en: "Traditional bitter turkey berry packed with antimicrobial agents. Curbs internal skin infections and purges blood toxins.",
      ta: "சுண்டைக்காய் இரத்த வெள்ளை அணுக்களைத் தூண்டி பாதங்களில் கிருமித் தொற்று தீவிரமடைவதைத் தடுக்க மிகவும் வல்லது."
    }
  },
  // --- DETAILED JUNK/AVOID FOODS (10 ITEMS) ---
  {
    id: "avoid_1",
    name: {
      en: "Polished White Ponni Rice (Refined Starch)",
      ta: "தீட்டப்பட்ட வெள்ளை பொன்னி அரிசி சாதம்"
    },
    image: "/src/assets/images/refined_starch_1781938918491.jpg",
    type: "avoid",
    benefit: {
      en: "Refined polished rice strips fiber completely, releasing instant glucose into the bloodstream. Spikes vascular pressure.",
      ta: "தீட்டப்பட்ட அரிசியில் அதிக மாவுச்சத்து உள்ளதால், ரத்த சர்க்கரை அளவை திடீரென அதிகமாக்கி பாத நரம்புகளை செயலிழக்க செய்யும்."
    }
  },
  {
    id: "avoid_2",
    name: {
      en: "Deep Fried Medu Vada & Samosa",
      ta: "எண்ணெயில் பொரித்த உளுந்து வடை மற்றும் சமோசாக்கள்"
    },
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Reheated oil trans-fats block micro-capillary walls. Severely inhibits blood and oxygen supply to lower heels.",
      ta: "கெட்ட கொழுப்புகள் மற்றும் டிரான்ஸ்-ஃபேட் உள்ள பொரித்த உணவுகள் இரத்தக் குழாய்களை அடைத்து காயங்களுக்கு ஆக்சிஜன் செல்வதை தடுத்துவிடும்."
    }
  },
  {
    id: "avoid_3",
    name: {
      en: "Sweet Sakkarai Pongal & Payasam",
      ta: "வெல்லம் கலந்த சர்க்கரைப் பொங்கல் மற்றும் பாயசம்"
    },
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Enormous concentrations of dense jaggery/white sugar immediately lock white blood cell activity, causing bacterial growth.",
      ta: "காரீய வெல்ல சர்க்கரை அடர்த்தி உடலின் நோய் எதிர்ப்பு சக்தியை தற்காலிகமாக செயலிழக்க செய்து, புண்களில் கிருமிகள் வளர வழிவகுக்கும்."
    }
  },
  {
    id: "avoid_4",
    name: {
      en: "Maida Flour Parotta & Spicy Salna",
      ta: "மைதா புரோட்டா மற்றும் காரசாரமான சால்னா"
    },
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Refined white flour strips dietary fiber. Triggers diabetic shock, creating severe dry skin splits and wounds.",
      ta: "நார்ச்சத்து இல்லாத மைதா மாவு ரத்தத்தில் குளுகோஸ் சுமையை திணிக்கும். பாதம் வறண்டுபோய் தீவிர விளிம்பு வெடிப்புகள் உண்டாக காரணமாகும்."
    }
  },
  {
    id: "avoid_5",
    name: {
      en: "Ghee Roast Dosa & High-Salt Spicy Pickles",
      ta: "நெய் ரோஸ்ட் தோசை மற்றும் அதிக உப்பு கார ஊறுகாய்கள்"
    },
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Excess sodium and heavy fats raise fluid retention in ankles. Squeezes nerve ends to amplify critical foot pain.",
      ta: "அதிகப்படியான உப்பு மற்றும் நெய் கொழும்பு கணுக்காலில் நீர் வீக்கத்தை (Edema) உண்டாக்கி காயம் ஆறுவதை முற்றிலும் முடக்கிவிடும்."
    }
  },
  {
    id: "avoid_6",
    name: {
      en: "Packed Bottled Soft Drinks & Sugary Cola",
      ta: "சரக்கு பாட்டில் குளிர்பானங்கள் மற்றும் இனிப்பு பானங்கள்"
    },
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Loaded with high-fructose corn syrup. Causes massive blood glucose spikes and directly spikes cellular dehydration.",
      ta: "பதப்படுத்தப்பட்ட செயற்கை இனிப்புகள் உடலின் நீர் அளவைக் குறைத்து பாதத் தோலை மிக வேகமாக வறண்டு போகச் செய்யும்."
    }
  },
  {
    id: "avoid_7",
    name: {
      en: "Bakery Cream Buns & Puffs",
      ta: "பேக்கரி கிரீம் பன் மற்றும் பொரித்த பப்ஸ்"
    },
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Contains high amounts of saturated hydrogenated fats and white flour. Promotes system-wide inflammation.",
      ta: "பேக்கரி கொழுப்பு மற்றும் வெண்ணெய் கலந்த மாவு பொருட்கள் பாதத்திலிருக்கும் மெல்லிய இரத்தக் குழாய்களில் கொழுப்பைச் சேர்த்து அடைப்பை ஏற்படும்."
    }
  },
  {
    id: "avoid_8",
    name: {
      en: "Halwa & Deep Condensed Milk Sweets",
      ta: "நெய் அல்வா மற்றும் பால் ஸ்வீட்கள்"
    },
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Very high fat and calorie density which disrupts normal cellular metabolism and slows down peripheral nerve healing.",
      ta: "கனமான சர்க்கரை மற்றும் அதிக பால் கொழுப்பு கொண்ட இனிப்புகள் உடலின் இன்சுலின் செயல்திறனை முற்றிலுமாக செயலிழக்கச் செய்துவிடும்."
    }
  },
  {
    id: "avoid_9",
    name: {
      en: "Instant Packet Noodles & Salty Chips",
      ta: "இன்ஸ்டன்ட் நூடுல்ஸ் மற்றும் உப்பு சிப்ஸ்"
    },
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Heavy MSG and salt load rises arterial blood pressure, which limits capillary perfusion in lower extremities.",
      ta: "அதிதீவிர ரசாயன உப்புகள் மற்றும் எம்.எஸ்.ஜி அடங்கிய சிப்ஸ் வகைகள் இரத்த ஓட்டத்தை குறைத்து கால் மரத்துப்போதலை அதிகரிக்கும்."
    }
  },
  {
    id: "avoid_10",
    name: {
      en: "Rava Upma with Refined Palm Oil",
      ta: "சுத்திகரிக்கப்பட்ட எண்ணெயில் செய்த ரவை உப்புமா"
    },
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80",
    type: "avoid",
    benefit: {
      en: "Made of refined wheat flour without fiber. Causes sharp glycemic spikes, slow digestion and high artery clogging.",
      ta: "நார்ச்சத்து இல்லாத ரவை மற்றும் மலிவான பாமாயில் பயன்பாடு ரத்த சர்க்கரை அளவை உயர்த்தும்."
    }
  }
];

export const PREVENTION_TIPS: PreventionTip[] = [
  {
    id: "tip_1",
    title: {
      en: "Daily Foot Inspection",
      ta: "தினசரி பாத பரிசோதனை"
    },
    description: {
      en: "Check daily for cuts, blisters, redness, or swelling. Use a mirror for the soles.",
      ta: "காயங்கள், கொப்புளங்கள், சிவப்புத் தழும்புகள் அல்லது வீக்கம் இருக்கிறதா என்று தினமும் கண்ணாடியுடன் சரிபார்க்கவும்."
    },
    iconName: "Eye"
  },
  {
    id: "tip_2",
    title: {
      en: "Wash and Dry Completely",
      ta: "பாதங்களை கழுவி நன்கு உலர்த்துதல்"
    },
    description: {
      en: "Wash feet with lukewarm water and mild soap. Always dry thoroughly between toes.",
      ta: "உளவெதுப்பான நீரில் பாதங்களை மென்மையான சோப்பு கொண்டு கழுவி, விரல்களுக்கு இடையில் நன்கு உலர்த்தவும்."
    },
    iconName: "Droplet"
  },
  {
    id: "tip_3",
    title: {
      en: "Never Walk Barefoot",
      ta: "வெற்றுக்காலில் நடக்கக் கூடாது"
    },
    description: {
      en: "Always wear indoor slippers or seamless socks. Minor cuts can grow into serious ulcers.",
      ta: "மென்மையான உட்புற காலணிகளை அணியுங்கள். சிறு காயம் கூட பெரிய அலர்ஜியை ஏற்படுத்தக்கூடும்."
    },
    iconName: "Footprints"
  },
  {
    id: "tip_4",
    title: {
      en: "Moisturize Your Feet",
      ta: "பாதங்களில் ஈரப்பதம் காத்தல்"
    },
    description: {
      en: "Apply thin lotion on the tops and bottoms of your feet, but NEVER between the toes.",
      ta: "பாதத்தின் மேல் மற்றும் கீழ் பகுதிகளில் லோஷன் தடவவும், ஆனால் ஒருபோதும் விரல்களின் இடையில் தடவ வேண்டாம்."
    },
    iconName: "Sparkles"
  },
  {
    id: "tip_5",
    title: {
      en: "Trim Nails Carefully",
      ta: "நகங்களை நேராக வெட்டுதல்"
    },
    description: {
      en: "Trim straight across and round the edges. Do not cut deep into corners to avoid ingrowth.",
      ta: "நகங்களை வளைக்காமல் நேராக வெட்டவும், மூலைகளில் ஆழமாக வெட்டுவதை தவிர்க்கவும்."
    },
    iconName: "Scissors"
  }
];

// --- CLINIC DATA: AVAILABLE DFU SPECIALISTS & HOSPITALS IN TAMIL NADU ---
export const HOSPITALS: Hospital[] = [
  {
    id: "hosp_chennai",
    name: {
      en: "Rajiv Gandhi Government General Hospital (Diabetic Foot Clinic)",
      ta: "ராஜீவ் காந்தி அரசு பொது மருத்துவமனை (பாதப் புண் சிறப்பு வார்டு)"
    },
    specialist: {
      en: "Dr. L. S. Radhakrishnan, Sr. Podiatrist & Wound Reconstruction Head",
      ta: "டாக்டர் எல். எஸ். ராதாகிருஷ்ணன், மூத்த பாத சிகிச்சை நிபுணர்"
    },
    address: {
      en: "Poonamallee High Road, Near Central Station, Chennai - 600003",
      ta: "பூந்தமல்லி நெடுஞ்சாலை, சென்ட்ரல் ரயில் நிலையம் அருகில், சென்னை - 600003"
    },
    contact: "+91 44 2530 5000",
    locationName: "Chennai",
    type: "govt",
    coordinates: {
      x: 75, // Visual coordinates on Tamil Nadu SVG map (percent layout)
      y: 15
    }
  },
  {
    id: "hosp_madurai",
    name: {
      en: "Madurai Rajaji Government Medical College & Hospital",
      ta: "மதுரை ராஜாஜி அரசு மருத்துவக் கல்லூரி மற்றும் பொது மருத்துவமனை"
    },
    specialist: {
      en: "Dr. K. Pandian, Chief Vascular Surgeon & Diabetic Foot Care Unit",
      ta: "டாக்டர் கே. பாண்டியன், முதன்மை இரத்தநாள அறுவைசிகிச்சை நிபுணர்"
    },
    address: {
      en: "Alwar Puram, Madurai - 625020",
      ta: "ஆழ்வார்புரம், மதுரை - 625020"
    },
    contact: "+91 452 254 3000",
    locationName: "Madurai",
    type: "govt",
    coordinates: {
      x: 42,
      y: 65
    }
  },
  {
    id: "hosp_coimbatore",
    name: {
      en: "Coimbatore Government Medical College Hospital (Podiatry Wing)",
      ta: "கோயம்புத்தூர் அரசு மருத்துவக் கல்லூரி மருத்துவமனை (பாடியாட்ரி பிரிவு)"
    },
    specialist: {
      en: "Dr. S. Subramanian, Reconstructive Micro-Surgeries Specialist",
      ta: "டாக்டர் எஸ். சுப்பிரமணியன், திசு சீரமைப்பு நுண் மருத்துவ நிபுணர்"
    },
    address: {
      en: "Trichy Road, Coimbatore - 641018",
      ta: "திருச்சி சாலை, கோயம்புத்தூர் - 641018"
    },
    contact: "+91 422 230 1393",
    locationName: "Coimbatore",
    type: "govt",
    coordinates: {
      x: 15,
      y: 43
    }
  },
  {
    id: "hosp_trichy",
    name: {
      en: "Mahatma Gandhi Memorial Government Hospital & Wound Clinic",
      ta: "மகாத்மா காந்தி நினைவு அரசு பொது மருத்துவமனை மற்றும் புண் சிகிச்சை பிரிவு"
    },
    specialist: {
      en: "Dr. R. Vijayakumar, Diabetic Ulcer Specialist & General Surgeon",
      ta: "டாக்டர் ஆர். விஜயகுமார், நீரிழிவு புண் சிறப்பு மருத்துவர்"
    },
    address: {
      en: "Collector Office Rd, Tiruchirappalli - 620001",
      ta: "கலெக்டர் ஆபீஸ் ரோடு, திருச்சிராப்பள்ளி - 620001"
    },
    contact: "+91 431 241 5533",
    locationName: "Tiruchirappalli",
    type: "govt",
    coordinates: {
      x: 48,
      y: 45
    }
  },
  {
    id: "hosp_salem",
    name: {
      en: "Salem Government Mohan Kumaramangalam Medical College Hospital",
      ta: "சேலம் அரசு மோகன் குமாரமங்கலம் மருத்துவக் கல்லூரி மருத்துவமனை"
    },
    specialist: {
      en: "Dr. M. Sangeetha, Diabetologist & Peripheral Neuropathy Head",
      ta: "டாக்டர் எம். சங்கீதா, நரம்புத் தளர்ச்சி மற்றும் நீரிழிவு துறைத் தலைவர்"
    },
    address: {
      en: "Fort Main Road, Salem - 636001",
      ta: "கோட்டை மெயின் ரோடு, சேலம் - 636001"
    },
    contact: "+91 427 221 3131",
    locationName: "Salem",
    type: "govt",
    coordinates: {
      x: 45,
      y: 28
    }
  },
  {
    id: "hosp_mv_chennai",
    name: {
      en: "M.V. Hospital for Diabetes & Diabetic Foot Care (Private)",
      ta: "எம்.வி. சர்க்கரை நோய் மற்றும் பாத பாதுகாப்பு சிறப்பு மருத்துவமனை (தனியார்)"
    },
    specialist: {
      en: "Dr. Vijay Viswanathan, Chief Podiatric Consultant & Diabetes Advisor",
      ta: "டாக்டர் விஜய் விஸ்வநாதன், முதன்மை பாத சிகிச்சை நிபுணர்"
    },
    address: {
      en: "No. 4, West Mada Church Road, Royapuram, Chennai - 600013",
      ta: "எண். 4, மேற்கு மாடா சர்ச் ரோடு, ராயபுரம், சென்னை - 600013"
    },
    contact: "+91 44 2595 4913",
    locationName: "Chennai (Pvt)",
    type: "private",
    coordinates: {
      x: 82,
      y: 12
    }
  },
  {
    id: "hosp_mohans_chennai",
    name: {
      en: "Dr. Mohan's Diabetes Specialities Centre (Private)",
      ta: "டாக்டர் மோகன் நீரிழிவு சிறப்பு மையம் (தனியார்)"
    },
    specialist: {
      en: "Dr. V. Mohan, Senior Diabetologist & Founder",
      ta: "டாக்டர் வி. மோகன், மூத்த சர்க்கரை நோய் சிறப்பு நிபுணர்"
    },
    address: {
      en: "Conran Smith Road, Gopalapuram, Chennai - 600086",
      ta: "கான்ரான் ஸ்மித் ரோடு, கோபாலபுரம், சென்னை - 600086"
    },
    contact: "+91 44 4396 8888",
    locationName: "Chennai (Pvt)",
    type: "private",
    coordinates: {
      x: 77,
      y: 19
    }
  },
  {
    id: "hosp_kmch_coimbatore",
    name: {
      en: "Kovai Medical Center and Hospital (KMCH) Diabetic Wound Unit (Private)",
      ta: "கோவை மருத்துவ மையம் மற்றும் மருத்துவமனை - பாதப் புண் வார்டு (தனியார்)"
    },
    specialist: {
      en: "Dr. Prabhu Premkumar, Lead Specialist in Podiatric Surgery",
      ta: "டாக்டர் பிரபு பிரேம்குமார், முன்னணி பாத அறுவைசிகிச்சை நிபுணர்"
    },
    address: {
      en: "Avinashi Road, Coimbatore - 641014",
      ta: "அவிநாசி சாலை, கோயம்புத்தூர் - 641014"
    },
    contact: "+91 422 432 3800",
    locationName: "Coimbatore (Pvt)",
    type: "private",
    coordinates: {
      x: 18,
      y: 39
    }
  },
  {
    id: "hosp_kauvery_trichy",
    name: {
      en: "Kauvery Hospital Diabetic Foot Care Centre (Private)",
      ta: "காவேரி மருத்துவமனை சர்க்கரை நோய் பாத புண் சிறப்பு மையம் (தனியார்)"
    },
    specialist: {
      en: "Dr. J. Edwin, Consultant Vascular & Reconstructive Podiatrist",
      ta: "டாக்டர் ஜெ. எட்வின், இரத்தநாள மற்றும் பாத சீரமைப்பு நிபுணர்"
    },
    address: {
      en: "Tennur High Road, Tennur, Tiruchirappalli - 620017",
      ta: "தென்னூர் நெடுஞ்சாலை, தென்னூர், திருச்சிராப்பள்ளி - 620017"
    },
    contact: "+91 431 407 7777",
    locationName: "Tiruchirappalli (Pvt)",
    type: "private",
    coordinates: {
      x: 52,
      y: 49
    }
  },
  {
    id: "hosp_shalini_madurai",
    name: {
      en: "Shalini Diabetic Foot Care Center (Private)",
      ta: "ஷாலினி நீரிழிவு பாத பாதுகாப்பு சிகிச்சை மையம் (தனியார்)"
    },
    specialist: {
      en: "Dr. A. Sivakumar, Chief Podiatrist & Wound Biomechanics Specialist",
      ta: "டாக்டர் ஏ. சிவகுமார், முதன்மை பாத புண் மற்றும் பயோ-மெக்கானிக்ஸ் நிபுணர்"
    },
    address: {
      en: "80 Feet Road, LDC Road, KK Nagar, Madurai - 625020",
      ta: "80 அடி ரோடு, எல்.டி.சி சாலை அருகில், கே.கே நகர், மதுரை - 625020"
    },
    contact: "+91 452 258 1111",
    locationName: "Madurai (Pvt)",
    type: "private",
    coordinates: {
      x: 39,
      y: 69
    }
  }
];
>>>>>>> b3c91d6ab700af372e537373f3cea75d3a50bd5f
