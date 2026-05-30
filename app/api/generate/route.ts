import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Dynamic fallback content generator based on brand state (8 slides)
function getFallbackCampaign(prompt: string, theme: string, scentFamily: string, mood: string) {
  const safeTheme = theme || "Nocturnal Noir";
  const safeScent = scentFamily || "Spicy Woody";
  const cleanPrompt = prompt || "High-end campaign for Numyst Parfum";
  
  return {
    caption: `Unveiling the absolute signature of contrast. Inspired by ${cleanPrompt}, the new campaign captures the sensory essence of ${safeScent} – carrying a ${mood}. A luxurious whisper, designed for those who command the room without saying a word. Discover the ultimate olfactive signature.\n\n#Numyst #LuxuryFragrance #PerfumeCampaign #OlfactiveSartorial #ScentSignature #EditorialDesign`,
    slides: [
      {
        id: 1,
        tagline: "NUMYST SARTORIAL",
        title: "Scent Is Unspoken Power.",
        subheading: `Introducing the formulation campaign: ${cleanPrompt}. A deep explore into sensory architecture guided by ${safeTheme} codes.`,
        layout: "top-center-details"
      },
      {
        id: 2,
        tagline: "THE COMPOSITION",
        title: "Crafted for Dark Midnight.",
        subheading: `An intricate structural design of rare ${safeScent} elements, blending sheer velvet smoke with magnetic intensity.`,
        layout: "center-bottle"
      },
      {
        id: 3,
        tagline: "OLFACTIVE CODES",
        title: "Sensory Depth Devised.",
        subheading: `Rich textures. ${mood}. Formed layer-by-layer to remain unforgettable on skin.`,
        layout: "monolithic-title"
      },
      {
        id: 4,
        tagline: "BRAND PHILOSOPHY",
        title: "Luxury Isn't Worn. It's Felt.",
        subheading: "A subtle, heavy silence that stands out louder than any crowd. An intimate capsule of pure magnetism.",
        layout: "quote-editorial"
      },
      {
        id: 5,
        tagline: "NUMYST EXCLUSIF",
        title: "Own Your Scent Shadow.",
        subheading: "The collection is now accessible in limited quantities. Locate your unique flask via link in bio.",
        layout: "split-photo"
      },
      {
        id: 6,
        tagline: "MIRAGE COUTURE DUO",
        title: "mirAge X • Saffron Fire",
        subheading: "Featuring the 50ml master iconic flacon paired with our compact 6ml travel roll-on vial. Warm saffron over smoky cedarwood.",
        layout: "photo-feature-6"
      },
      {
        id: 7,
        tagline: "SHADOW COUTURE DUO",
        title: "shadow X • Pure Leather",
        subheading: "Featuring the 50ml master iconic flacon paired with our compact 6ml travel roll-on vial. Intense cedarwood with magnetic dark leather.",
        layout: "photo-feature-7"
      },
      {
        id: 8,
        tagline: "NUMYST COUTURE",
        title: "A Whispered Authority.",
        subheading: "Begin your personal scent custom formulation today. Experience bespoke luxury.",
        layout: "cta-final-8"
      }
    ]
  };
}

export async function POST(req: NextRequest) {
  try {
    const { prompt, theme, primaryColor, accentColor, textColor, mood, scentFamily, styleDescription, layoutStyle } = await req.json();

    const cleanPrompt = prompt || "luxury campaign";
    const safeTheme = theme || "luxury noir";
    const safeScent = scentFamily || "Woody";
    const safeMood = mood || "mysterious sensory depth";

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined. Using adaptive fallback campaigns.");
      return NextResponse.json(getFallbackCampaign(cleanPrompt, safeTheme, safeScent, safeMood));
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const creativeBrief = `
You are an award-winning upscale copywriter and Head of Visual Design for ultra-luxury perfume brands (Dior Exclusifs, Tom Ford Private Blend, Chanel Les Exclusifs, YSL Vestiaire).
We are designing a highly aesthetic, premium, poetic 8-slide Instagram Carousel for the luxury perfume brand "Numyst".

CONTEXT:
- Brand Name: Numyst (pronounced 'Noo-mist', mysterious, tactile, premium)
- Perfume Bottle Style Description: ${styleDescription || "Minimal luxury glass flask"}
- Scent Family: ${safeScent}
- Mood / Vibe of the Perfume: ${safeMood}
- Selected Accent Tones: ${accentColor || "#D4AF37"} accents over ${primaryColor || "#050505"} background
- Style Reference requested: ${layoutStyle || "Dior Editorial style"}
- Campaign Prompt (User Request): "${cleanPrompt}"

YOUR TASK:
Generate a cohesive storytelling narrative arc across EXACTLY 8 Instagram Carousel slides, keeping words extremely punchy, profound, emotionally resonant, and elegant. No cheap exclamation marks. No cheezy emojis. High-end, heavy editorial tone, like a perfume campaign ad that costs millions.

Slide sequence structure (Adhere STRICTLY to this layout sequence mapping):
- Slide 1: MUST use 'top-center-details' layout. The title and tagline should introduce the fragrance concept. The subheading should explain the core formula context.
- Slide 2: MUST use one of 'center-bottle' or 'split-photo'. Focuses on the premium visual scent.
- Slide 3: MUST use one of 'monolithic-title' or 'split-photo'. Visual/ingredients focus.
- Slide 4: MUST use 'quote-editorial' layout with a highly intellectual/artistic statement.
- Slide 5: MUST use one of 'split-photo' or 'center-bottle' or 'monolithic-title'.
- Slide 6: MUST use 'photo-feature-6' layout. Title should highlight the "mirAge X" warm golden saffron scent, paired with a travel vial representation.
- Slide 7: MUST use 'photo-feature-7' layout. Title should highlight the "shadow X" magnetic woody leather scent, paired with a travel vial representation.
- Slide 8: MUST use 'cta-final-8' layout. Elegantly directs the client to buy, reserve, or browse collections at numyst.com.

Provide all of this in the requested JSON structure.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: creativeBrief,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            caption: { 
              type: Type.STRING, 
              description: "A gorgeous luxury copywriting Instagram caption. It includes a sensory hook, an evocative description of the Numyst bottle, a call to action, and 5-6 sophisticated hashtags." 
            },
            slides: {
              type: Type.ARRAY,
              description: "Must contain exactly 8 slides representing the narrative flow of the carousel",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { 
                    type: Type.INTEGER, 
                    description: "The sequence number (1, 2, 3, 4, 5, 6, 7, 8)" 
                  },
                  tagline: { 
                    type: Type.STRING, 
                    description: "An uppercase monologue chapter or collection identifier (e.g., 'NUMYST PRIVATE COLLECTION', 'SENSORY CODES', 'THE NOCTURNAL ACCORD'). Maximum 3-4 words." 
                  },
                  title: { 
                    type: Type.STRING, 
                    description: "A profound editorial headline in serif/display font style. Heavy, deep, elegant, short (e.g. 'A Whispered Authority.', 'Shadow. Form. Skin.')" 
                  },
                  subheading: { 
                    type: Type.STRING, 
                    description: "Beautiful supporting body text. Richly descriptive and emotional. Keep between 10 and 22 words." 
                  },
                  layout: { 
                    type: Type.STRING, 
                    description: "The layout of the slide. MUST match the exact layout requested for its id: id 1 gets 'top-center-details', ids 2-5 get one of 'split-photo', 'center-bottle', 'monolithic-title', 'quote-editorial', id 6 gets 'photo-feature-6', id 7 gets 'photo-feature-7', id 8 gets 'cta-final-8'." 
                  }
                },
                required: ["id", "tagline", "title", "subheading", "layout"]
              }
            }
          },
          required: ["caption", "slides"]
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Content Generation Error:", error);
    // Graceful fallback
    return NextResponse.json(getFallbackCampaign("Mystery Luxury Campaign", "Luxury Gold Accord", "Oriental Woody Spicy", "Deep amber & smoked cedar"));
  }
}
