import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Fallback luxury data when Gemini API is unavailable or limits apply
const FALLBACK_BRANDING = {
  theme: "luxury dark",
  primaryColor: "#0c0c0d",
  accentColor: "#d4af37",
  textColor: "#f3f4f6",
  secondaryColor: "#171719",
  mood: "Mysterious nocturnal vanilla & smoky amber aura",
  scentFamily: "Woody Spicy",
  styleDescription: "Elegant heavy obsidian flask with monolithic proportions, sandblasted gold geometric detailing, and a massive luxury magnetic closure."
};

export async function POST(req: NextRequest) {
  try {
    const { image, mimeType } = await req.json();

    if (!image) {
      return NextResponse.json({ error: "Missing image data" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined. Using fallback luxury branding.");
      return NextResponse.json(FALLBACK_BRANDING);
    }

    // Initialize @google/genai SDK on the server with recommended User-Agent header
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Clean base64 image (remove raw headers)
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType || "image/jpeg"
      }
    };

    const promptText = "You are a senior creative director for elite perfume brands like Dior, Tom Ford, and Chanel. Analyze this perfume bottle design. Extract its luxury visual core and suggest an optimal, highly aesthetic color theme palette suitable for a social media marketing slide. Return the result in a precise JSON schema matching the definition.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: {
        parts: [
          imagePart,
          { text: promptText }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            theme: { 
              type: Type.STRING, 
              description: "Elegant marketing theme keyword (e.g., 'nocturnal mystery', 'amber desert', 'ocean mist', 'champagne rose')" 
            },
            primaryColor: { 
              type: Type.STRING, 
              description: "Luxury background color hex code, typically dark slate/black or refined cream/off-white (e.g. '#0d0d0f' or '#faf9f6')" 
            },
            accentColor: { 
              type: Type.STRING, 
              description: "Sophisticated premium accent hex code (e.g. rich gold '#D4AF37', brushed platinum '#A1A1AA', copper '#C27D38', or deep burgundy '#641C25')" 
            },
            textColor: { 
              type: Type.STRING, 
              description: "Highly legible text color hex code matching the background tint (e.g. '#F3F4F6' for dark backgrounds or '#1F2937' for light backgrounds)" 
            },
            secondaryColor: { 
              type: Type.STRING, 
              description: "Complementary background or panel color hex code (e.g., '#1C1C1E' or '#EBE7DF')" 
            },
            mood: { 
              type: Type.STRING, 
              description: "Evocative mood phrase summarizing the olfactory and visual aesthetic (e.g., 'Warm sandalwood, smoky vetiver, and sheer gold velvet')" 
            },
            scentFamily: { 
              type: Type.STRING, 
              description: "Olfactive scent family (e.g. Woody Oriental, Fresh Citrus, Floral Gourmand, Leather Spicy, Marine Mineral)" 
            },
            styleDescription: { 
              type: Type.STRING, 
              description: "A short elegant critique of the bottle glass shape, typographic style, cap presence, and liquid color contrast." 
            }
          },
          required: ["theme", "primaryColor", "accentColor", "textColor", "secondaryColor", "mood", "scentFamily", "styleDescription"]
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Image Analysis Error:", error);
    // Graceful fallback so operational flow never breaks for the user
    return NextResponse.json(FALLBACK_BRANDING);
  }
}
