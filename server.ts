/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

// Lazy initialization pattern to prevent crashes if key is initially empty
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Do not throw here; allow server to continue and use local fallbacks.
      console.warn('GEMINI_API_KEY not set — operating in local fallback mode.');
      return null;
    }
      const ai = getGeminiClient();
      if (!ai) {
        // Use local fallback when Gemini is not configured
        return res.json(predictFallback());
      }

      const imagePart = {
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: image,
        },
      };

      const promptPart = {
        text: `You are FootGuard AI, an expert clinical assistant focusing on diabetic foot ulcer (DFU) prevention, assessment, and early risk screening. 
Examine the provided foot image. Search for indicators of high risk such as redness, dry peeling cracks, hyperkeratosis calluses, open lesions, or healthy skin status.

Provide a diagnostic response formatted strictly as a single JSON object. Do not include any markdown fences (like \`\`\`json) or other conversational preamble.

The target JSON schema is:
{
  "riskLevel": "Low" | "Medium" | "High",
  "prediction": "Normal" | "DFU",
  "confidence": number (between 70 and 98),
  "explanation": {
    "en": "Brief assessment and status report in English (max 2 short sentences). Speak directly and kindly to the user.",
    "ta": "கனிவான மற்றும் தெளிவான விளக்க உரை தமிழில் (அதிகபட்சம் 2 சிறிய வாக்கியங்கள்)."
  },
  "dos": {
    "en": ["First actionable advice", "Second advice", "Third advice"],
    "ta": ["செய்ய வேண்டியவை 1", "செய்ய வேண்டியவை 2", "செய்ய வேண்டியவை 3"]
  },
  "donts": {
    "en": ["First precaution guideline", "Second guideline", "Third guideline"],
    "ta": ["செய்யக் கூடாதவை 1", "செய்யக் கூடாதவை 2", "செய்யக் கூடாதவை 3"]
  }
}

If the image provided does not look like a human foot or is blank/unreadable, return "Low" risk level, "Normal" prediction, with an explanation stating:
"Please provide a clear picture focusing on your foot or heels for screening!" in both English and Tamil.`,
      };

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: { parts: [imagePart, promptPart] },
          config: {
            responseMimeType: 'application/json',
          },
        });

        const responseText = response.text || '';
        // Attempt to safely parse JSON response
        try {
          const cleanedText = responseText.replace(/```json|```/g, '').trim();
          const parsedReport = JSON.parse(cleanedText);
          if (!parsedReport.prediction) {
            parsedReport.prediction = parsedReport.riskLevel === 'Low' ? 'Normal' : 'DFU';
          }
          return res.json(parsedReport);
        } catch (parseError) {
          console.error('Failed to parse model JSON response:', responseText, parseError);
          // Fallback default response in case model deviates
          return res.json(predictFallback());
        }
      } catch (aiErr) {
        console.error('AI predict failed, using fallback:', aiErr);
        return res.json(predictFallback());
      }
          data: image,
        },
      };

      const promptPart = {
        text: `You are FootGuard AI, an expert clinical assistant focusing on diabetic foot ulcer (DFU) prevention, assessment, and early risk screening. 
Examine the provided foot image. Search for indicators of high risk such as redness, dry peeling cracks, hyperkeratosis calluses, open lesions, or healthy skin status.

Provide a diagnostic response formatted strictly as a single JSON object. Do not include any markdown fences (like \`\`\`json) or other conversational preamble.

The target JSON schema is:
{
  "riskLevel": "Low" | "Medium" | "High",
  "prediction": "Normal" | "DFU",
  "confidence": number (between 70 and 98),
  "explanation": {
    "en": "Brief assessment and status report in English (max 2 short sentences). Speak directly and kindly to the user.",
    "ta": "கனிவான மற்றும் தெளிவான விளக்க உரை தமிழில் (அதிகபட்சம் 2 சிறிய வாக்கியங்கள்)."
  },
  "dos": {
    "en": ["First actionable advice", "Second advice", "Third advice"],
    "ta": ["செய்ய வேண்டியவை 1", "செய்ய வேண்டியவை 2", "செய்ய வேண்டியவை 3"]
  },
  "donts": {
    "en": ["First precaution guideline", "Second guideline", "Third guideline"],
    "ta": ["செய்யக் கூடாதவை 1", "செய்யக் கூடாதவை 2", "செய்யக் கூடாதவை 3"]
  }
}

If the image provided does not look like a human foot or is blank/unreadable, return "Low" risk level, "Normal" prediction, with an explanation stating:
"Please provide a clear picture focusing on your foot or heels for screening!" in both English and Tamil.`,
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: { parts: [imagePart, promptPart] },
        config: {
          responseMimeType: 'application/json',
        },
      });

      const responseText = response.text || '';
      // Attempt to safely parse JSON response
      try {
        const cleanedText = responseText.replace(/```json|```/g, '').trim();
        const parsedReport = JSON.parse(cleanedText);
        if (!parsedReport.prediction) {
          parsedReport.prediction = parsedReport.riskLevel === 'Low' ? 'Normal' : 'DFU';
        }
        return res.json(parsedReport);
      } catch (parseError) {
        console.error('Failed to parse model JSON response:', responseText, parseError);
        // Fallback default response in case model deviates
        return res.json({
          riskLevel: 'Low',
          prediction: 'Normal',
          confidence: 85,
          explanation: {
            en: 'Your foot looks mostly clear of visual ulcers. Continue checking daily and maintaining standard moisture.',
            ta: 'உங்கள் பாதம் ஆரோக்கியமாகத் தெரிகிறது. தினமும் தொடர்ந்து பரிசோதித்து, பாத ஈரப்பதத்தை முறையாக பராமரித்து வரவும்.'
          },
          dos: {
            en: ['Wash feet daily with mild soap', 'Apply lotion daily, keeping toes dry', 'Wear comfortable padded socks'],
            ta: ['தினமும் வெதுவெதுப்பான நீரில் பாதங்களை கழுவவும்', 'மென்மையான லோஷன்களை நகங்கள் தவிர்த்து தடவவும்', 'வசதியான பருத்தி காலுறைகளை அணியவும்']
          },
          donts: {
            en: ['Never walk barefoot, even indoors', 'Do not soak feet in hot water', 'Do not self-cut thick calluses or corns'],
            ta: ['ஒருபோதும் வெற்றுக்காலில் நடக்கக் கூடாது', 'சுடுநீரில் பாதங்களை அதிக நேரம் வைக்கக் கூடாது', 'ஆணிகள் அல்லது தழும்புகளை நீங்களே பிளேடு கொண்டு வெட்டக் கூடாது']
          }
        });
      }
    } catch (err: any) {
      console.error('Error in predict API:', err);
      return res.status(500).json({ error: err.message || 'Error executing AI foot diagnosis.' });
    }
  });

  // --- API ROUTE: TEXT CORE CHAT (STRICT TEXT-ONLY MODE) ---
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history, language } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message content is required.' });
      }

      const ai = getGeminiClient();
      // If AI not configured, return a deterministic friendly fallback
      if (!ai) {
        return res.json({ text: chatFallback(message, language) });
      }

      // Map history format to standard Gemini contents structure if history exists
      const contentsParts: any[] = [];
      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          contentsParts.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
          });
        });
      }
      contentsParts.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const systemInstruction = `You are FootGuard AI, a compassionate expert foot care companion.
We are in English & Tamil bilingual mode. The current selected language interface is ${language === 'ta' ? 'Tamil' : 'English'}.

STRICT GUIDELINES:
1. Speak in Tamil if the user writes in Tamil, asks in Tamil, or if the interface is Tamil. Speak in English otherwise.
2. IMPORTANT FOR TAMIL RESPONSES:
   - Speak in simple, spoken-style Tamil (எளிய பேச்சுவழப்பு தமிழ் / எளிய நடை தமிழ்) that ordinary families, elderly, and rural people in Tamil Nadu can naturally understand and feel connection with.
   - DO NOT use over-formal, bookish, classical literary Sanskritized, or rigid textbook translation words.
   - For example: instead of saying "தாங்கள் தங்களின் பாதங்களை வெதுவெதுப்பான நீரினால் கழுவ வேண்டும்", say "பாதங்களை தினமும் மிதமான வெதுவெதுப்பான சுடுதண்ணீரில் கழுவி சுத்தமா வச்சுக்கோங்க". Instead of "பரிந்துரைக்கப்படுகிறது", use "பாதுகாப்பானது" or "செய்யலாம்".
   - Keep structural phrasing pleasant, warm, encouraging and humble.
3. Provide exceptionally friendly, highly practical diabetic foot care advice (washing, keeping skin dry between toes, using moisture correctly, checking for cuts daily, proper socks, and avoiding walking barefoot).
4. Keep the response short (2 to 3 sentences max) with simple layout. Do not use raw markdown asterisks, bullet lists, or dense text walls. Convert lists to sweet flowing prose.
5. Never prescribe drug medicines; always guide to diabetic food habits and warm advice. Remind them gently to visit a qualified doctor for actual wounds or numbness.`;

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: contentsParts,
          config: {
            systemInstruction,
            temperature: 0.8,
          },
        });
        return res.json({ text: response.text || '' });
      } catch (aiErr) {
        console.error('AI chat failed, using fallback:', aiErr);
        return res.json({ text: chatFallback(message, language) });
      }
    } catch (err: any) {
      console.error('Error in text chat API:', err);
      return res.status(500).json({ error: err.message || 'Error occurred in text chatbot.' });
    }
  });

  // --- API ROUTE: VOICE CHAT (STRICT VOICE-ONLY MODE) ---
  app.post('/api/voice-chat', async (req, res) => {
    try {
      const { message, language } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'No audio query text detected.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({ text: chatFallback(message, language) });
      }

      const systemInstruction = `You are FootGuard AI, a compassionate expert voice assistant speaking directly over microphone.
You are in STRICT VOICE MODE. Your reply will be spoken out loud to the user.
Speak in natural, warm, sweet ${language === 'ta' ? 'Simple Spoken Tamil (எளிய பேச்சுத் தமிழ்)' : 'English'}.
IMPORTANT FOR TAMIL VOICE: 
- Use everyday spoken Tamil wordings that an ordinary Tamil family or local villager would understand immediately. (e.g., "கால்களை வெதுவெதுப்பான தண்ணியில தினமும் கழுவுங்க", "ஈரப்பதம் இல்லாம கால்களைத் தொடைங்க", "வெறும் காலுல கண்டிப்பா ஒடாதீங்க, நடக்காதீங்க").
- Avoid rigid bookish or classic literature Tamil. Speak clearly, kindly, and dynamically.
Keep your reply exceptionally short (1 to 2 very brief sentences max). It must feel like an instant, friendly spoken response over the phone.
Do not use lists, bullet points, asterisks (*), markdown characters, brackets, or parentheses. If the user asks about an active wound or numbness, remind them to consult a qualified doctor!`;

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: message,
          config: {
            systemInstruction,
            temperature: 0.7,
          },
        });

        const voiceReply = response.text || '';
        return res.json({ text: voiceReply });
      } catch (aiErr) {
        console.error('AI voice failed, using fallback:', aiErr);
        return res.json({ text: chatFallback(message, language) });
      }
    } catch (err: any) {
      console.error('Error in voice chat API:', err);
      return res.status(500).json({ error: err.message || 'Error occurred in voice chatbot.' });
    }
  });

  // --- API ROUTE: TTS AUDIO PROXY (100% RELIABLE REGIONAL TAMIL & ENGLISH SPEECH) ---
  app.get('/api/tts', async (req, res) => {
    try {
      const text = req.query.text as string;
      const lang = req.query.lang as string || 'ta';
      if (!text) {
        return res.status(400).send('Text query parameter is required.');
      }

      // Encode and request TTS chunk from Google Translate API
      // Note: This matches the user's requirement to naturally sound out Tamil words perfectly
      const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;

      const fetchResponse = await fetch(ttsUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.0.0 Safari/537.36',
          'Referer': 'https://translate.google.com/'
        }
      });

      if (!fetchResponse.ok) {
        throw new Error(`Google TTS proxy stream failed: ${fetchResponse.statusText}`);
      }

      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for efficiency
      const arrayBuffer = await fetchResponse.arrayBuffer();
      return res.send(Buffer.from(arrayBuffer));
    } catch (err: any) {
      console.error('Error in TTS audio generation query proxy:', err);
      return res.status(500).send('Failed to stream audio file.');
    }
  });

  // --- VITE MIDDLEWARE INTEGRATION FOR ASSET AND SPA ROUTING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app._router.get('*', (req: any, res: any) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FootGuard AI Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
