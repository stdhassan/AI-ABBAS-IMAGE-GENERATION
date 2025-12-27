
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ImageSize, AspectRatio } from "../types";

export class GeminiService {
  private static getAI() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  static async generateImage(
    prompt: string,
    size: ImageSize = '1K',
    referenceImageBase64?: string
  ): Promise<string> {
    const ai = this.getAI();
    
    // Determine the best model based on requested quality/speed
    // gemini-2.5-flash-image is significantly faster for standard generations
    const isHighQuality = size === '2K' || size === '4K';
    const model = isHighQuality ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

    const parts: any[] = [{ text: prompt }];
    
    if (referenceImageBase64) {
      const base64Data = referenceImageBase64.replace(/^data:image\/\w+;base64,/, "");
      parts.push({
        inlineData: {
          data: base64Data,
          mimeType: "image/png"
        }
      });
    }

    try {
      const config: any = {
        imageConfig: {
          aspectRatio: "1:1",
        }
      };

      // imageSize is only supported on the Pro model
      if (isHighQuality) {
        config.imageConfig.imageSize = size;
      }

      const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents: { parts },
        config,
      });

      if (!response.candidates || response.candidates.length === 0) {
        throw new Error("No image generated");
      }

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }

      throw new Error("No image data found in response");
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
        throw new Error("API_KEY_ERROR");
      }
      throw error;
    }
  }
}
