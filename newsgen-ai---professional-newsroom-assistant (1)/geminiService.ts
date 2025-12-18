
import { GoogleGenAI, Type, Modality } from "@google/genai";

export class NewsGeminiService {
  private static getAI() {
    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey === "undefined") {
      throw new Error("ระบบตรวจไม่พบ API_KEY กรุณาตั้งค่าใน Environment Variables");
    }
    return new GoogleGenAI({ apiKey });
  }

  static async generateArticleDraft(prompt: string, referenceStyle?: string) {
    const ai = this.getAI();
    
    const systemInstruction = `คุณคือบรรณาธิการข่าวและผู้เชี่ยวชาญโซเชียลมีเดียของ พช.น่าน (กรมการพัฒนาชุมชน จังหวัดน่าน)
    ภารกิจ: ร่างข่าวจากข้อมูลที่ได้รับให้ถูกต้องตามมาตรฐานข่าวราชการที่อ่านง่ายและน่าสนใจ
    
    เกณฑ์การสร้างแฮชแท็ก:
    1. ต้องมีแฮชแท็กหลัก: #พชน่าน #กรมการพัฒนาชุมชน #น่าน #CDONan
    2. ต้องมีแฮชแท็กตามเนื้อหา: เช่น #ผ้าไทยใส่ให้สนุก #OTOP #โคกหนองนา
    3. รวมแล้ว 7-10 แฮชแท็ก
    
    ให้ผลลัพธ์เป็น JSON เท่านั้น และห้ามมี Markdown ปนมาใน JSON`;

    const contents = referenceStyle 
      ? `ใช้สำนวนแบบนี้: \n${referenceStyle}\n\nเพื่อร่างข่าวจากข้อมูลนี้: \n${prompt}`
      : `จงเขียนข่าวและสร้างแท็กอัตโนมัติจากข้อมูลนี้: \n${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "พาดหัวข่าวที่ดึงดูด" },
            socialHeadline: { type: Type.STRING, description: "พาดหัวสั้นสำหรับโซเชียล" },
            content: { type: Type.STRING, description: "เนื้อหาข่าวฉบับเต็ม" },
            summary: { type: Type.STRING, description: "สรุปใจความสำคัญ" },
            hashtags: { type: Type.STRING, description: "รายการแฮชแท็กทั้งหมด" },
            reporter: { type: Type.STRING, description: "ตำแหน่งผู้รายงาน" }
          },
          required: ["title", "socialHeadline", "content", "summary", "hashtags", "reporter"]
        }
      }
    });
    
    return JSON.parse(response.text);
  }

  static async searchGrounding(query: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `ตรวจสอบข้อมูลล่าสุดเกี่ยวกับ: ${query}`,
      config: { tools: [{ googleSearch: {} }] },
    });
    
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'แหล่งอ้างอิง',
      uri: chunk.web?.uri || ''
    })).filter((s: any) => s.uri) || [];
    
    return { text: response.text, sources };
  }

  static async generateTTS(text: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `อ่านข่าวนี้ด้วยเสียงที่เป็นทางการและชัดเจน: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || "";
  }
}

export async function playPCM(base64Data: string) {
  if(!base64Data) return;
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const dataInt16 = new Int16Array(bytes.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
  buffer.getChannelData(0).set(Array.from(dataInt16).map(v => v / 32768.0));
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  source.start();
}
