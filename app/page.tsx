'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Image as ImageIcon, 
  RefreshCw, 
  Palette, 
  Sliders, 
  Layers, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Heart,
  HelpCircle,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Slide {
  id: number;
  tagline: string;
  title: string;
  subheading: string;
  layout: string;
  customBottleImage?: string | null;
  bottleSize?: number;
  bottleXOffset?: number;
  bottleYOffset?: number;
  bottlePosition?: string; // 'center' | 'left' | 'right' | 'none'
  bottleType?: 'preset' | 'uploaded';
  textXOffset?: number;
  textYOffset?: number;
  titleLetterSpacing?: number;
  motionType?: string;
  motionDuration?: number;
  motionOffset?: number;
}

interface BrandIdentity {
  theme: string;
  primaryColor: string;
  accentColor: string;
  textColor: string;
  secondaryColor: string;
  mood: string;
  scentFamily: string;
  styleDescription: string;
}

interface CampaignData {
  caption: string;
  slides: Slide[];
}

// Preset Premium Fragrances
const PRESETS = [
  {
    id: 'office-day',
    name: 'Office Day',
    scentFamily: 'Fresh Citrus Woody',
    tagline: 'BERGAMOT • CLARY SAGE • CEDARWOOD',
    mood: 'Professional energy, long-lasting freshness, crisp bergamot, green violet leaf, and rich cedarwood',
    primaryColor: '#0a141c',
    accentColor: '#4fabd4', // Crisp Platinum Blue
    textColor: '#f1f8fc',
    secondaryColor: '#122533',
    styleDescription: 'Clear crystal linear flacon, thick-walled bottom, filled with a silver-azure fluid, topped with a micro-brushed gunmetal steel cap.'
  },
  {
    id: 'date-night',
    name: 'Date Night',
    scentFamily: 'Warm Amber Spicy',
    tagline: 'SPICY CARDAMOM • FLORENTINE IRIS • LEATHER',
    mood: 'Nocturnal allure, warm cardamom heat, powdery iris, rich cedar, and sweet amber sandalwood',
    primaryColor: '#1a0c0a',
    accentColor: '#d67a53', // Cinnamon copper
    textColor: '#fff5f0',
    secondaryColor: '#2d1612',
    styleDescription: 'Luxurious heavy crystal bottle with deep crimson-to-black ombre base, polished copper lettering, capped with a rich brown walnut collar.'
  },
  {
    id: 'social-club',
    name: 'Social Club',
    scentFamily: 'Aromatic Woody',
    tagline: 'GOLD SAFFRON • MOUSSY CEDARWOOD • AMBERGRIS',
    mood: 'High-energy celebration, bold saffron sparkle, sweet jasmine breeze, mossy balsam, and warm cashmere woods',
    primaryColor: '#0b1911',
    accentColor: '#dfb15b', // Saffron Gold
    textColor: '#f0fcf4',
    secondaryColor: '#142c1f',
    styleDescription: 'Vibrant emerald faceted bottle with vertical lines, gold embossed labeling, and a heavy geometric solid-brass crown.'
  },
  {
    id: 'discovery-set',
    name: 'Vibe Discovery Set',
    scentFamily: 'Olfactive Trio Pack',
    tagline: 'OFFICE DAY • DATE NIGHT • SOCIAL CLUB',
    mood: 'Dynamic olfactory exploration: 3x10ml premier sample vials covering your entire day\'s routine',
    primaryColor: '#16161a',
    accentColor: '#d4af37', // Gold branding
    textColor: '#fafafa',
    secondaryColor: '#222227',
    styleDescription: 'Sleek custom luxury gift pack housing three elegant 10ml clear atomizers in a beautiful dense velvet-lined slate slides box.'
  }
];

export default function NumystStudio() {
  // State variables
  const [selectedPreset, setSelectedPreset] = useState<string>('office-day');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [customImageMime, setCustomImageMime] = useState<string>('image/jpeg');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [campaignPrompt, setCampaignPrompt] = useState<string>('');
  const [promptStyle, setPromptStyle] = useState<string>('Dior Editorial style');
  
  // Brand Configuration State (Analyzed or Preset)
  const [brandIdentity, setBrandIdentity] = useState<BrandIdentity>({
    theme: PRESETS[0].name,
    primaryColor: PRESETS[0].primaryColor,
    accentColor: PRESETS[0].accentColor,
    textColor: PRESETS[0].textColor,
    secondaryColor: PRESETS[0].secondaryColor,
    mood: PRESETS[0].mood,
    scentFamily: PRESETS[0].scentFamily,
    styleDescription: PRESETS[0].styleDescription
  });

  // Generated Text State
  const [campaignData, setCampaignData] = useState<CampaignData>({
    caption: `Numyst Office Day // Elevating the Routine.\n\nIntroducing our flagship campaign. Custom-engineered for professional longevity, blending sharp Italian bergamot, clary sage, clary lavender, and rich textured cedarwood. Built to survive meetings, humid commutes, and high-intensity days.\n\n#Numyst #OfficeDay #VibeBasedPerfume #MadeInIndia #ScentOfSuccess #ProfessionalLongevity`,
    slides: [
      {
        id: 1,
        tagline: "NUMYST LABS",
        title: "The Scent of Pure Focus.",
        subheading: "Custom-engineered for supreme workplace performance. A deep aromatic shield powered by crisp bergamot, green violet, and intense structured cedar.",
        layout: "top-center-details"
      },
      {
        id: 2,
        tagline: "THE GLASS MONOLITH",
        title: "Sculpted Crystal Architecture.",
        subheading: "Housed in our thick-walled minimalist 50ml rectangular glass flacon and crowned with our signature solid brushed steel cap.",
        layout: "center-bottle"
      },
      {
        id: 3,
        tagline: "SENSORY TIMELINE",
        title: "12-Hour Workplace Endurance.",
        subheading: "A highly persistent, clean wood scent shadow calibrated specifically to survive demanding meetings, humid commutes, and high-intensity days.",
        layout: "monolithic-title"
      },
      {
        id: 4,
        tagline: "THE EMOTIVE CODES",
        title: "Authority Is Never Loud.",
        subheading: "Command the room with absolute visual poise and an understated, persistent scent shadow of pure focused refinement.",
        layout: "quote-editorial"
      },
      {
        id: 5,
        tagline: "SENSORY WARDROBE",
        title: "Complete the Vibe Collection.",
        subheading: "Acquire your signature 50ml Workplace Bottle or unlock our luxurious Discovery Set to explore all fragrance frequencies.",
        layout: "cta-signature"
      },
      {
        id: 6,
        tagline: "THE SIGNATURE COMPANION",
        title: "mirAge Vibe — Warm Saffron Cedar.",
        subheading: "An ethereal amberwood glow that captures professional transition. Saffron spark meets velvet cashmere for distinct twilight hours.",
        layout: "photo-feature-6"
      },
      {
        id: 7,
        tagline: "THE NOCTURNAL INTENSITY",
        title: "shadow Vibe — Pure Leather Allure.",
        subheading: "Rich spicy cardamom pairs with dark Florentine iris and smoky leather. An uncompromising midnight signature designed for raw impact.",
        layout: "photo-feature-7"
      },
      {
        id: 8,
        tagline: "THE FINAL GATEWAY",
        title: "Unlock Your Olfactive Codes.",
        subheading: "Claim your bottle or sample flight exclusively via the signature link. Elevate your presence on numyst.com.",
        layout: "cta-final-8"
      }
    ]
  });

  // Loading States
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedCaption, setCopiedCaption] = useState<boolean>(false);
  const [generatingStepText, setGeneratingStepText] = useState<string>('');

  // Sandbox Customization State
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [bottleSize, setBottleSize] = useState<number>(1.0); // 0.4 to 1.8
  const [bottlePosition, setBottlePosition] = useState<string>('center'); // left, center, right, background, none
  const [bottleXOffset, setBottleXOffset] = useState<number>(0); // -250px to 250px
  const [bottleYOffset, setBottleYOffset] = useState<number>(0); // -250px to 250px
  const [showAmbientGlow, setShowAmbientGlow] = useState<boolean>(true);
  const [showDropShadow, setShowDropShadow] = useState<boolean>(true);
  const [exportingZip, setExportingZip] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Unified 4-Page System Dynamic Navigation Tabs
  const [activeTab, setActiveTab ] = useState<string>('campaign'); // 'campaign' | 'logo' | 'heading' | 'bottle'

  // Brand Logo Studio custom states (Page 2)
  const [logoType, setLogoType] = useState<string>('text'); // 'text' | 'image'
  const [customLogoImage, setCustomLogoImage] = useState<string | null>(null);
  const [logoAlignment, setLogoAlignment] = useState<string>('default'); // 'default' | 'left' | 'center' | 'right'
  const [logoMarginTop, setLogoMarginTop] = useState<number>(120); // 60px to 220px
  const [logoScale, setLogoScale] = useState<number>(1.0); // 0.4x to 2.2x
  const [logoFontSize, setLogoFontSize] = useState<number>(21); // 12px to 40px
  const [logoLetterSpacing, setLogoLetterSpacing] = useState<number>(8); // 0px to 24px

  // Heading & Typography Page custom states (Page 3)
  const [headingAlignment, setHeadingAlignment] = useState<string>('default'); // 'default' | 'left' | 'center' | 'right'
  const [headingFontSize, setHeadingFontSize] = useState<number>(68); // 32px to 92px
  const [subheadingFontSize, setSubheadingFontSize] = useState<number>(24); // 16px to 42px
  const [headingLineHeight, setHeadingLineHeight] = useState<number>(82); // 40px to 110px
  const [headingMarginBottom, setHeadingMarginBottom] = useState<number>(30); // 10px to 120px
  const [selectedFontSerif, setSelectedFontSerif] = useState<string>('Playfair Display'); // Playfair Display, Cinzel, Cormorant Garamond, Bodoni Moda, Montserrat
  const [textXOffset, setTextXOffset] = useState<number>(0); // -150px to 150px
  const [textYOffset, setTextYOffset] = useState<number>(0); // -200px to 200px
  const [titleLetterSpacing, setTitleLetterSpacing] = useState<number>(0); // -4px to 16px
  const [motionType, setMotionType] = useState<string>('fade-up'); // 'fade-up' | 'scale' | 'slide-side' | 'none'
  const [motionDuration, setMotionDuration] = useState<number>(0.65); // 0.2s to 1.5s
  const [motionOffset, setMotionOffset] = useState<number>(35); // 0px to 80px

  // References
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoFileInputRef = useRef<HTMLInputElement>(null);
  const slideBottleFileInputRef = useRef<HTMLInputElement>(null);

  // Derived state values for the active slide text customizations
  const sTextXOffset = campaignData.slides[activeSlideIndex]?.textXOffset !== undefined 
    ? campaignData.slides[activeSlideIndex].textXOffset 
    : textXOffset;
  const sTextYOffset = campaignData.slides[activeSlideIndex]?.textYOffset !== undefined 
    ? campaignData.slides[activeSlideIndex].textYOffset 
    : textYOffset;
  const sTitleLetterSpacing = campaignData.slides[activeSlideIndex]?.titleLetterSpacing !== undefined 
    ? campaignData.slides[activeSlideIndex].titleLetterSpacing 
    : titleLetterSpacing;
  const sMotionType = campaignData.slides[activeSlideIndex]?.motionType !== undefined 
    ? campaignData.slides[activeSlideIndex].motionType 
    : motionType;
  const sMotionDuration = campaignData.slides[activeSlideIndex]?.motionDuration !== undefined 
    ? campaignData.slides[activeSlideIndex].motionDuration 
    : motionDuration;
  const sMotionOffset = campaignData.slides[activeSlideIndex]?.motionOffset !== undefined 
    ? campaignData.slides[activeSlideIndex].motionOffset 
    : motionOffset;

  // Dynamic sync helper for presets setting
  const selectPresetCollection = (presetId: string) => {
    setSelectedPreset(presetId);
    setCustomImage(null);
    const preset = PRESETS.find(p => p.id === presetId);
    if (preset) {
      setBrandIdentity({
        theme: preset.name,
        primaryColor: preset.primaryColor,
        accentColor: preset.accentColor,
        textColor: preset.textColor,
        secondaryColor: preset.secondaryColor,
        mood: preset.mood,
        scentFamily: preset.scentFamily,
        styleDescription: preset.styleDescription
      });
    }
  };

  // Clean success message timeout
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Helper font styling mapping
  const getSerifFontFamily = (name: string) => {
    switch (name) {
      case 'Cinzel': return 'Cinzel, serif';
      case 'Cormorant Garamond': return 'Cormorant Garamond, serif';
      case 'Bodoni Moda': return 'Bodoni Moda, serif';
      case 'Montserrat': return 'Montserrat, sans-serif';
      case 'Playfair Display':
      default:
        return 'Playfair Display, serif';
    }
  };

  // Dynamic calculation to place bottle in WYSIWYG matching canvas layout
  const getBottleStyle = (layout: string) => {
    const slide = campaignData.slides[activeSlideIndex];
    const sSize = slide?.bottleSize !== undefined ? slide.bottleSize : bottleSize;
    const sPosition = slide?.bottlePosition !== undefined ? slide.bottlePosition : bottlePosition;
    const sXOffset = slide?.bottleXOffset !== undefined ? slide.bottleXOffset : bottleXOffset;
    const sYOffset = slide?.bottleYOffset !== undefined ? slide.bottleYOffset : bottleYOffset;

    let bx = 1080 / 2;
    let by = 1350 * 0.65; // lower anchor to avoid title overlaps
    let bw = 240 * sSize; // elegant compact width
    let bh = 270 * sSize; // elegant compact height

    if (layout === 'split-photo') {
      bx = 1080 * 0.68;
      by = 1350 * 0.55;
      bw = 250 * sSize;
      bh = 280 * sSize;
    } else if (layout === 'monolithic-title') {
      bx = 1080 / 2;
      by = 1350 * 0.70; // pushed down so big title is fully legible at the top
      bw = 320 * sSize;
      bh = 355 * sSize;
    } else if (layout === 'quote-editorial') {
      bx = 1080 * 0.5;
      by = 1350 * 0.76;
      bw = 140 * sSize;
      bh = 160 * sSize;
    } else if (layout === 'cta-signature') {
      bx = 1080 * 0.78;
      by = 1350 * 0.72;
      bw = 150 * sSize;
      bh = 170 * sSize;
    } else if (layout === 'photo-feature-6' || layout === 'photo-feature-7') {
      bx = 1080 * 0.38; // shifted left to let side roll-on shine
      by = 1350 * 0.60; // pushed down nicely
      bw = 240 * sSize;
      bh = 270 * sSize;
    }

    if (sPosition === 'left' && layout !== 'split-photo' && layout !== 'photo-feature-6' && layout !== 'photo-feature-7') {
      bx = 1080 * 0.3;
    } else if (sPosition === 'right' && layout !== 'split-photo' && layout !== 'photo-feature-6' && layout !== 'photo-feature-7') {
      bx = 1080 * 0.7;
    }

    // Apply manual user offset adjustments
    bx += sXOffset;
    by += sYOffset;

    const wPct = (bw / 1080) * 100;
    const hPct = (bh / 1350) * 100;
    const leftPct = ((bx - bw / 2) / 1080) * 100;
    const topPct = ((by - bh / 2) / 1350) * 100;

    return {
      width: `${wPct}%`,
      height: `${hPct}%`,
      left: `${leftPct}%`,
      top: `${topPct}%`,
    };
  };

  // Drag and drop mechanics
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      setCustomImageMime(file.type);
      reader.onload = async (event) => {
        const base64String = event.target?.result as string;
        setCustomImage(base64String);
        setSelectedPreset('custom');
        
        // Trigger automated AI visual analysis
        await analyzeUploadedBottle(base64String, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const processLogoFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target?.result as string;
        setCustomLogoImage(base64String);
        setLogoType('image');
        setSuccessMessage('Custom brand logo image loaded on canvas.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processLogoFile(e.target.files[0]);
    }
  };

  const triggerLogoFileSelect = () => {
    logoFileInputRef.current?.click();
  };

  const triggerSlideBottleFileSelect = () => {
    slideBottleFileInputRef.current?.click();
  };

  const handleSlideBottleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64String = event.target?.result as string;
          updateActiveSlideField('customBottleImage', base64String);
          updateActiveSlideField('bottleType', 'uploaded');
          setSuccessMessage(`Custom bottle image uploaded for Slide 0${activeSlideIndex + 1}.`);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  // Perform AI Bottle Image analysis via Server API
  const analyzeUploadedBottle = async (imageBase64: string, mime: string) => {
    setIsAnalyzing(true);
    setGeneratingStepText('Initiating sensory optic scan of bottle capsule...');
    
    // Simulate smart dynamic timeline ticks
    const scanTicks = [
      'Scanning crystalline optical refraction index...',
      'Isolating fragrance fluid hue tones...',
      'Interrogating brand typographic imprint details...',
      'Mapping color spectrum variables...'
    ];
    let tickIdx = 0;
    const interval = setInterval(() => {
      if (tickIdx < scanTicks.length) {
        setGeneratingStepText(scanTicks[tickIdx]);
        tickIdx++;
      }
    }, 1500);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageBase64, mimeType: mime })
      });
      
      const result = await response.json();
      clearInterval(interval);
      
      if (result && !result.error) {
        setBrandIdentity({
          theme: result.theme || 'Custom Scent',
          primaryColor: result.primaryColor || '#0a0a0c',
          accentColor: result.accentColor || '#d4af37',
          textColor: result.textColor || '#f3f4f6',
          secondaryColor: result.secondaryColor || '#141416',
          mood: result.mood || 'Tailored luxury scent profile',
          scentFamily: result.scentFamily || 'Sartorial Luxury',
          styleDescription: result.styleDescription || 'Scanned custom perfume bottle'
        });
        showNotification('Crystalline scan complete. Elegance profile updated.');
      }
    } catch (err) {
      console.error(err);
      clearInterval(interval);
    } finally {
      setIsAnalyzing(false);
      setGeneratingStepText('');
    }
  };

  // Generate Instagram Campaign copies via Server API
  const handleGenerateCampaign = async () => {
    setIsGenerating(true);
    setGeneratingStepText('Composing perfume creative campaign brief...');
    
    const draftTicks = [
      'Orchestrating narrative arc with ' + promptStyle + '...',
      'Deconstructing notes for slide typography...',
      'Drafting Dior/Tom Ford poetic chapters...',
      'Formatting layouts for high-end typography spacing...'
    ];
    let tickIdx = 0;
    const interval = setInterval(() => {
      if (tickIdx < draftTicks.length) {
        setGeneratingStepText(draftTicks[tickIdx]);
        tickIdx++;
      }
    }, 2000);

    try {
      const requestPayload = {
        prompt: campaignPrompt,
        theme: brandIdentity.theme,
        primaryColor: brandIdentity.primaryColor,
        accentColor: brandIdentity.accentColor,
        textColor: brandIdentity.textColor,
        mood: brandIdentity.mood,
        scentFamily: brandIdentity.scentFamily,
        styleDescription: brandIdentity.styleDescription,
        layoutStyle: promptStyle
      };

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      });

      const result = await response.json();
      clearInterval(interval);

      if (result && result.slides) {
        setCampaignData(result);
        setActiveSlideIndex(0); // Reset focal editor to Slide 1
        showNotification('Campaign generated successfully in ' + promptStyle + '!');
      }
    } catch (err) {
      console.error(err);
      clearInterval(interval);
    } finally {
      setIsGenerating(false);
      setGeneratingStepText('');
    }
  };

  // Helper notice handler
  const showNotification = (message: string) => {
    setSuccessMessage(message);
  };

  // Copy text caption to clipboard
  const copyCaptionToClipboard = () => {
    navigator.clipboard.writeText(campaignData.caption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2500);
  };

  // Directly update campaign data (live sandbox modification)
  const updateActiveSlideText = (field: 'tagline' | 'title' | 'subheading', text: string) => {
    const updatedSlides = [...campaignData.slides];
    updatedSlides[activeSlideIndex] = {
      ...updatedSlides[activeSlideIndex],
      [field]: text
    };
    setCampaignData({
      ...campaignData,
      slides: updatedSlides
    });
  };

  const updateActiveSlideLayout = (layout: string) => {
    const updatedSlides = [...campaignData.slides];
    updatedSlides[activeSlideIndex] = {
      ...updatedSlides[activeSlideIndex],
      layout: layout
    };
    setCampaignData({
      ...campaignData,
      slides: updatedSlides
    });
  };

  const updateActiveSlideField = (field: string, value: any) => {
    const updatedSlides = [...campaignData.slides];
    updatedSlides[activeSlideIndex] = {
      ...updatedSlides[activeSlideIndex],
      [field]: value
    };
    setCampaignData({
      ...campaignData,
      slides: updatedSlides
    });
  };

  /* 
     =========================================
     ULTRA HIGH FIDELITY DIRECT CANVAS RENDERER
     =========================================
     Generates EXACT, uncompressed 1080x1350 IG Portrait Slide.
     We draw the perfume glass bottles using professional vector commands 
     complete with shadows, glass glare, metallic collar reflections, and liquids!
  */
  const renderSlideToCanvasRef = async (
    slide: Slide,
    canvas: HTMLCanvasElement,
    forceHighRes: boolean = true
  ): Promise<string> => {
    // Elegant base64 preloading cache to run drawing operations synchronously once loaded
    const preloadImg = (src: string | null): Promise<HTMLImageElement | null> => {
      return new Promise((resolve) => {
        if (!src) {
          resolve(null);
          return;
        }
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
      });
    };

    const slideBottleImage = slide.customBottleImage || (selectedPreset === 'custom' ? customImage : null);
    const loadedBottleImg = await preloadImg(slideBottleImage);
    const loadedLogoImg = await preloadImg(logoType === 'image' && customLogoImage ? customLogoImage : null);

    return new Promise((resolve) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve('');
        return;
      }

      const W = 1080;
      const H = 1350;
      const sansFamily = 'Inter, system-ui, sans-serif';
      const monoFamily = 'JetBrains Mono, Courier, monospace';
      canvas.width = W;
      canvas.height = H;

      // Draw background
      ctx.fillStyle = brandIdentity.primaryColor;
      ctx.fillRect(0, 0, W, H);

      // Add modern subtle radial luxury vignette light
      const rx = W / 2;
      const ry = H * 0.45;
      const radialGradient = ctx.createRadialGradient(
        rx, ry, 10,
        rx, ry, W * 0.95
      );
      
      // Compute highly premium dark/warm hues for the ambient smoke lights
      const bgAccentColor = hexToRGBA(brandIdentity.accentColor, 0.08);
      radialGradient.addColorStop(0, bgAccentColor);
      radialGradient.addColorStop(1, 'rgba(0,0,0,0)');
      
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, W, H);

      // Draw structural gridlines/watermarks if matching Dior/Tom Ford formats
      ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.12);
      ctx.lineWidth = 1;
      
      // Frame boundaries
      ctx.beginPath();
      ctx.rect(60, 60, W - 120, H - 120);
      ctx.stroke();

      // Horizontal dividers
      ctx.beginPath();
      ctx.moveTo(60, 160);
      ctx.lineTo(W - 60, 160);
      ctx.moveTo(60, H - 160);
      ctx.lineTo(W - 60, H - 160);
      ctx.stroke();

      // Small hairline grid corner ticks
      const ticks = [
        [60, 60], [W-60, 60], [60, H-60], [W-60, H-60]
      ];
      ticks.forEach(([tx, ty]) => {
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, Math.PI * 2);
        ctx.fillStyle = brandIdentity.accentColor;
        ctx.fill();
      });

      // Render custom uploaded bottle or gorgeous designer preset silhouette
      const drawBottle = () => {
        const sSize = slide.bottleSize !== undefined ? slide.bottleSize : bottleSize;
        const sPosition = slide.bottlePosition !== undefined ? slide.bottlePosition : bottlePosition;
        const sXOffset = slide.bottleXOffset !== undefined ? slide.bottleXOffset : bottleXOffset;
        const sYOffset = slide.bottleYOffset !== undefined ? slide.bottleYOffset : bottleYOffset;
        const sType = slide.bottleType || (slide.customBottleImage ? 'uploaded' : (selectedPreset === 'custom' ? 'uploaded' : 'preset'));

        // Compute coordinates based on the layout selection
        let bx = W / 2;
        let by = H * 0.65; // lower anchor to avoid title overlaps
        let bw = 240 * sSize; // elegant compact width
        let bh = 270 * sSize; // elegant compact height

        // Custom positions
        if (slide.layout === 'split-photo') {
          bx = W * 0.68;
          by = H * 0.55;
          bw = 250 * sSize;
          bh = 280 * sSize;
        } else if (slide.layout === 'monolithic-title') {
          bx = W / 2;
          by = H * 0.70; // pushed down so big title is fully legible at the top
          bw = 320 * sSize;
          bh = 355 * sSize;
        } else if (slide.layout === 'quote-editorial') {
          bx = W * 0.5;
          by = H * 0.76;
          bw = 140 * sSize;
          bh = 160 * sSize;
        } else if (slide.layout === 'cta-signature') {
          bx = W * 0.78;
          by = H * 0.72;
          bw = 150 * sSize;
          bh = 170 * sSize;
        } else if (slide.layout === 'photo-feature-6' || slide.layout === 'photo-feature-7') {
          bx = W * 0.38; // shifted left to let side roll-on shine
          by = H * 0.60; // pushed down nicely
          bw = 240 * sSize;
          bh = 270 * sSize;
        } else if (slide.layout === 'top-center-details' || slide.layout === 'cta-final-8' || slide.id === 1 || slide.id === 8) {
          // Slide 1 has a clean details card, Slide 8 has clean end CTA, no bottle is drawn
          drawText();
          return;
        }

        if (sPosition === 'left' && slide.layout !== 'split-photo' && slide.layout !== 'photo-feature-6' && slide.layout !== 'photo-feature-7') {
          bx = W * 0.3;
        } else if (sPosition === 'right' && slide.layout !== 'split-photo' && slide.layout !== 'photo-feature-6' && slide.layout !== 'photo-feature-7') {
          bx = W * 0.7;
        } else if (sPosition === 'none') {
          // Continue text processing directly
          drawText();
          return;
        }

        // Apply manual user offset adjustments
        bx += sXOffset;
        by += sYOffset;

        // Draw soft ambient dynamic radial light reflection behind the bottle inside the canvas
        if (showAmbientGlow) {
          ctx.save();
          const radialGlow = ctx.createRadialGradient(bx, by, 10, bx, by, bw * 1.4);
          radialGlow.addColorStop(0, hexToRGBA(brandIdentity.accentColor, 0.4));
          radialGlow.addColorStop(0.4, hexToRGBA(brandIdentity.accentColor, 0.12));
          radialGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = radialGlow;
          ctx.globalCompositeOperation = 'screen';
          ctx.beginPath();
          ctx.arc(bx, by, bw * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Draw shadow under base first
        ctx.save();
        if (showDropShadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
          ctx.shadowBlur = 75;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 40;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0)';
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        }
        
        if (sType === 'uploaded' && loadedBottleImg) {
          // Render the high-res custom user uploaded bottle
          const imgAspect = loadedBottleImg.width / loadedBottleImg.height;
          const boundingAspect = bw / bh;
          let drawW = bw;
          let drawH = bh;
          if (imgAspect > boundingAspect) {
            drawW = bw;
            drawH = bw / imgAspect;
          } else {
            drawH = bh;
            drawW = bh * imgAspect;
          }
          ctx.drawImage(loadedBottleImg, bx - drawW/2, by - drawH/2, drawW, drawH);
          ctx.restore();
          drawText();
        } else {
          // Render elegant custom canvas vector bottle
          if (slide.layout === 'photo-feature-6') {
            drawPresetBottle(ctx, 'social-club', bx, by, bw, bh);
            drawRollOnVial(ctx, bx, by, bw, bh, '#ffd066', 'mirAge X');
          } else if (slide.layout === 'photo-feature-7') {
            drawPresetBottle(ctx, 'date-night', bx, by, bw, bh);
            drawRollOnVial(ctx, bx, by, bw, bh, '#e38b62', 'shadow X');
          } else {
            drawPresetBottle(ctx, selectedPreset === 'custom' ? 'office-day' : selectedPreset, bx, by, bw, bh);
          }
          ctx.restore();
          drawText();
        }
      };

      // Helper helper font styling mapping
      const getSerifFontFamily = (name: string) => {
        switch (name) {
          case 'Cinzel': return 'Cinzel, serif';
          case 'Cormorant Garamond': return 'Cormorant Garamond, serif';
          case 'Bodoni Moda': return 'Bodoni Moda, serif';
          case 'Montserrat': return 'Montserrat, sans-serif';
          case 'Playfair Display':
          default:
            return 'Playfair Display, serif';
        }
      };

      // Draw texts after (or on top) of layouts
      const drawText = () => {
        const serifFamily = `${getSerifFontFamily(selectedFontSerif)}`;
        const sTextXOffset = slide.textXOffset !== undefined ? slide.textXOffset : textXOffset;
        const sTextYOffset = slide.textYOffset !== undefined ? slide.textYOffset : textYOffset;
        const sTitleLetterSpacing = slide.titleLetterSpacing !== undefined ? slide.titleLetterSpacing : titleLetterSpacing;

        // INTERCEPT SLIDE 1: TOP CENTER HEADING AND formulation Box DETAILS
        if (slide.layout === 'top-center-details' || slide.id === 1) {
          if (logoType === 'image' && loadedLogoImg) {
            // Draw uploaded logo image centered at the top
            ctx.save();
            const lScale = logoScale;
            const maxLogoW = 340 * lScale;
            const maxLogoH = 90 * lScale;
            const aspect = loadedLogoImg.width / loadedLogoImg.height;
            let drawW = maxLogoW;
            let drawH = maxLogoW / aspect;
            if (drawH > maxLogoH) {
              drawH = maxLogoH;
              drawW = drawH * aspect;
            }
            const targetX = W / 2 - drawW / 2 + sTextXOffset;
            const targetY = 140 - drawH / 2 + sTextYOffset;
            ctx.drawImage(loadedLogoImg, targetX, targetY, drawW, drawH);
            ctx.restore();
          } else {
            // Draw "numyst" logo wordmark
            ctx.save();
            ctx.fillStyle = brandIdentity.textColor;
            ctx.textAlign = 'center';
            ctx.font = `400 68px "Comfortaa", "Montserrat", ${sansFamily}`;
            ctx.letterSpacing = '8px';
            ctx.fillText("numyst", W / 2 + sTextXOffset, 160 + sTextYOffset);
            ctx.restore();
          }

          const taglineYPos = 225 + sTextYOffset;
          ctx.fillStyle = brandIdentity.accentColor;
          ctx.textAlign = 'center';
          ctx.font = `600 21px ${monoFamily}`;
          ctx.save();
          ctx.letterSpacing = '12px';
          ctx.fillText(slide.tagline.toUpperCase(), W / 2 + sTextXOffset, taglineYPos);
          ctx.restore();

          ctx.fillStyle = brandIdentity.textColor;
          ctx.font = `bold 62px ${serifFamily}`;
          const titleYPos = 345 + sTextYOffset;

          const titleWords = slide.title.split(' ');
          const wrappedTitleLines: string[] = [];
          let currentLine = '';
          const maxTitleWidth = W * 0.85;

          for (let i = 0; i < titleWords.length; i++) {
            const testLine = currentLine + (currentLine ? ' ' : '') + titleWords[i];
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxTitleWidth && i > 0) {
              wrappedTitleLines.push(currentLine);
              currentLine = titleWords[i];
            } else {
              currentLine = testLine;
            }
          }
          wrappedTitleLines.push(currentLine);

          wrappedTitleLines.forEach((line, lineIdx) => {
            ctx.save();
            ctx.letterSpacing = `${sTitleLetterSpacing}px`;
            ctx.fillText(line, W / 2 + sTextXOffset, titleYPos + (lineIdx * 75));
            ctx.restore();
          });

          // Draw "one box for little details as per heading" under title
          const boxYPos = titleYPos + (wrappedTitleLines.length * 75) + 30;
          const boxW = 840;
          const boxH = 340;
          const boxX = W / 2 - boxW / 2 + sTextXOffset;

          ctx.fillStyle = hexToRGBA(brandIdentity.secondaryColor || '#101012', 0.5);
          ctx.beginPath();
          ctx.roundRect(boxX, boxYPos, boxW, boxH, 12);
          ctx.fill();

          ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.4);
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.15);
          ctx.lineWidth = 0.5;
          ctx.strokeRect(boxX + 6, boxYPos + 6, boxW - 12, boxH - 12);

          ctx.fillStyle = brandIdentity.textColor;
          ctx.font = `600 24px ${monoFamily}`;
          ctx.save();
          ctx.letterSpacing = '2px';
          ctx.fillText("FRAGRANCE FORMULATION SPECTRA", W / 2 + sTextXOffset, boxYPos + 55);
          ctx.restore();

          ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.25);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(W / 2 - 220 + sTextXOffset, boxYPos + 78);
          ctx.lineTo(W / 2 + 220 + sTextXOffset, boxYPos + 78);
          ctx.stroke();

          ctx.font = `300 22px ${sansFamily}`;
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.8);
          ctx.textAlign = 'left';
          
          const keyX = boxX + 50;
          const valX = boxX + 395;

          ctx.fillText("SCENT CLASSIFICATION :", keyX, boxYPos + 135);
          ctx.font = `bold 22px ${serifFamily}`;
          ctx.fillStyle = brandIdentity.accentColor;
          ctx.fillText((brandIdentity.scentFamily || "Aromatic Woody").toUpperCase(), valX, boxYPos + 135);

          ctx.font = `300 22px ${sansFamily}`;
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.8);
          ctx.fillText("ACTIVE ACCORDS        :", keyX, boxYPos + 205);
          ctx.font = `bold 20px ${monoFamily}`;
          ctx.fillStyle = brandIdentity.textColor;
          let currentTag = brandIdentity.theme === 'Office Day' ? 'BERGAMOT • SAGE • CEDAR' : brandIdentity.theme === 'Date Night' ? 'CARDAMOM • IRIS • LEATHER' : brandIdentity.theme === 'Social Club' ? 'SAFFRON • JASMINE • AMBER' : 'CITRUS • WOOD • AMBERGE';
          ctx.fillText(currentTag, valX, boxYPos + 205);

          ctx.font = `300 22px ${sansFamily}`;
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.8);
          ctx.fillText("ACTIVE LONGEVITY      :", keyX, boxYPos + 275);
          ctx.font = `bold italic 22px ${serifFamily}`;
          ctx.fillStyle = brandIdentity.accentColor;
          ctx.fillText("30% EXTRAIT (12+ HOURS ENDURANCE)", valX, boxYPos + 275);

           ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.65);
           ctx.font = `300 ${subheadingFontSize}px ${sansFamily}`;
           ctx.textAlign = 'center';
 
           const boxSubWords = slide.subheading.split(' ');
           const wrappedBoxSub: string[] = [];
           let currentBoxSubLine = '';
           const maxBoxSubWidth = 840; // Align with the box width beautifully
 
           for (let i = 0; i < boxSubWords.length; i++) {
             const testLine = currentBoxSubLine + (currentBoxSubLine ? ' ' : '') + boxSubWords[i];
             const metrics = ctx.measureText(testLine);
             if (metrics.width > maxBoxSubWidth && i > 0) {
               wrappedBoxSub.push(currentBoxSubLine);
               currentBoxSubLine = boxSubWords[i];
             } else {
               currentBoxSubLine = testLine;
             }
           }
           wrappedBoxSub.push(currentBoxSubLine);
 
           const boxSubStartY = boxYPos + boxH + 65;
           wrappedBoxSub.forEach((line, lineIdx) => {
             ctx.fillText(line, W / 2 + sTextXOffset, boxSubStartY + (lineIdx * Math.round(subheadingFontSize * 1.35)));
           });

          drawFooter();
          return;
        }

        // INTERCEPT SLIDE 8: END CTA OF NUMYST
        if (slide.layout === 'cta-final-8' || slide.id === 8) {
          ctx.fillStyle = brandIdentity.textColor;
          ctx.textAlign = 'center';
          
          ctx.font = `600 110px ${serifFamily}`;
          ctx.save();
          ctx.letterSpacing = '18px';
          ctx.fillText("NUMYST", W / 2 + sTextXOffset, H * 0.32 + sTextYOffset);
          ctx.restore();

          ctx.fillStyle = brandIdentity.accentColor;
          ctx.font = `500 24px ${monoFamily}`;
          ctx.save();
          ctx.letterSpacing = '10px';
          ctx.fillText("CRAFTED FOR IMPACT", W / 2 + sTextXOffset, H * 0.40 + sTextYOffset);
          ctx.restore();

          ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.3);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(W / 2 - 250 + sTextXOffset, H * 0.45 + sTextYOffset);
          ctx.lineTo(W / 2 + 250 + sTextXOffset, H * 0.45 + sTextYOffset);
          ctx.stroke();

          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.9);
          ctx.font = `italic 32px ${serifFamily}`;
          ctx.fillText(slide.title, W / 2 + sTextXOffset, H * 0.54 + sTextYOffset);

          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.65);
          ctx.font = `300 24px ${sansFamily}`;
          
          const lines = [
            "Explore the Complete Couture Vibe Collections",
            "Exclusively At: numyst.com / link in bio",
            "Available in Limited 50ml Master Flacons"
          ];
          lines.forEach((line, idx) => {
            ctx.fillText(line, W / 2 + sTextXOffset, H * 0.63 + (idx * 45) + sTextYOffset);
          });

          ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.15);
          ctx.lineWidth = 1.5;
          ctx.strokeRect(90, 90, W - 180, H - 180);

          drawFooter();
          return;
        }

        // Set default text fill style which is brand text color
        ctx.fillStyle = brandIdentity.textColor;

        // Custom logo Y from the page height margin
        const taglineY = logoMarginTop + sTextYOffset;

        // Compute Logo / Brand header text alignments
        let canvasLogoAlign: 'center' | 'left' | 'right' = 'center';
        if (logoAlignment && logoAlignment !== 'default') {
          canvasLogoAlign = logoAlignment as any;
        } else {
          canvasLogoAlign = slide.layout === 'split-photo' ? 'left' : 'center';
        }
        ctx.textAlign = canvasLogoAlign;

        let logoAnchorX = W / 2;
        if (canvasLogoAlign === 'left') {
          logoAnchorX = 120;
        } else if (canvasLogoAlign === 'right') {
          logoAnchorX = W - 120;
        }
        logoAnchorX += sTextXOffset;

        // Draw custom brand logo IMAGE on canvas if selected and pre-loaded
        if (logoType === 'image' && loadedLogoImg) {
          ctx.save();
          const lScale = logoScale;
          const maxLogoW = 320 * lScale;
          const maxLogoH = 80 * lScale;
          const aspect = loadedLogoImg.width / loadedLogoImg.height;
          
          let drawW = maxLogoW;
          let drawH = maxLogoW / aspect;
          if (drawH > maxLogoH) {
            drawH = maxLogoH;
            drawW = maxLogoH * aspect;
          }
          
          const targetY = taglineY - (drawH / 2);
          const targetX = (canvasLogoAlign === 'left') 
            ? logoAnchorX 
            : (canvasLogoAlign === 'right') 
              ? (logoAnchorX - drawW) 
              : (logoAnchorX - drawW / 2);
              
          ctx.drawImage(loadedLogoImg, targetX, targetY, drawW, drawH);
          ctx.restore();
        } else {
          // Fallback or text-mode brand logo text
          ctx.save();
          ctx.font = `600 ${logoFontSize}px ${monoFamily}`;
          ctx.fillStyle = brandIdentity.accentColor;
          ctx.letterSpacing = `${logoLetterSpacing}px`;
          ctx.fillText(slide.tagline.toUpperCase(), logoAnchorX, taglineY);
          ctx.restore();
        }

        // Compute Title / Heading text alignments
        let canvasHeadingAlign: 'center' | 'left' | 'right' = 'center';
        if (headingAlignment && headingAlignment !== 'default') {
          canvasHeadingAlign = headingAlignment as any;
        } else {
          canvasHeadingAlign = slide.layout === 'split-photo' ? 'left' : 'center';
        }
        ctx.textAlign = canvasHeadingAlign;

        let headingAnchorX = W / 2;
        if (canvasHeadingAlign === 'left') {
          headingAnchorX = 120;
        } else if (canvasHeadingAlign === 'right') {
          headingAnchorX = W - 120;
        }
        headingAnchorX += sTextXOffset;

        // Draw Main Header / Title with custom typography values
        ctx.fillStyle = brandIdentity.textColor;
        ctx.font = `bold ${headingFontSize}px ${serifFamily}`;
        
        let titleY = taglineY + 110;
        if (slide.layout === 'quote-editorial') {
          titleY = taglineY + 180;
        }

        // Wrap lines
        const titleWords = slide.title.split(' ');
        const wrappedTitleLines: string[] = [];
        let currentLine = '';
        const maxTitleWidth = (canvasHeadingAlign === 'left') ? W * 0.48 : W * 0.85;

        for (let i = 0; i < titleWords.length; i++) {
          const testLine = currentLine + (currentLine ? ' ' : '') + titleWords[i];
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxTitleWidth && i > 0) {
            wrappedTitleLines.push(currentLine);
            currentLine = titleWords[i];
          } else {
            currentLine = testLine;
          }
        }
        wrappedTitleLines.push(currentLine);

        // Draw title
        wrappedTitleLines.forEach((line, lineIdx) => {
          ctx.save();
          ctx.letterSpacing = `${sTitleLetterSpacing}px`;
          ctx.fillText(line, headingAnchorX, titleY + (lineIdx * headingLineHeight));
          ctx.restore();
        });

        // Supporting Subheading body block
        ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.72);
        
        const isQuote = slide.layout === 'quote-editorial';
        const finalSubFontSize = isQuote ? Math.round(subheadingFontSize * 1.15) : subheadingFontSize;
        ctx.font = isQuote ? `italic ${finalSubFontSize}px ${serifFamily}` : `300 ${finalSubFontSize}px ${sansFamily}`;
        
        let subY = titleY + ((wrappedTitleLines.length - 1) * headingLineHeight) + headingMarginBottom + 40;
        const maxSubWidth = (canvasHeadingAlign === 'left') ? W * 0.46 : W * 0.76;

        const subWords = slide.subheading.split(' ');
        const wrappedSubLines: string[] = [];
        let subLine = '';

        for (let i = 0; i < subWords.length; i++) {
          const testLine = subLine + (subLine ? ' ' : '') + subWords[i];
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxSubWidth && i > 0) {
            wrappedSubLines.push(subLine);
            subLine = subWords[i];
          } else {
            subLine = testLine;
          }
        }
        wrappedSubLines.push(subLine);

        wrappedSubLines.forEach((line, lineIdx) => {
          ctx.fillText(line, headingAnchorX, subY + (lineIdx * Math.round(finalSubFontSize * 1.35)));
        });

        drawFooter();
      };

      // Encapsulated footer drawing for 1to5 and 6to8 carousels
      const drawFooter = () => {
        if (slide.id <= 5) {
          // Bottom left: "NUMYST LABS"
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.65);
          ctx.font = `600 16px ${monoFamily}`;
          ctx.textAlign = 'left';
          ctx.letterSpacing = '4px';
          ctx.fillText("NUMYST LABS", 120, H - 110);
          ctx.letterSpacing = '0px';

          // Center-right progress bar showing till 5 carousels
          const barW = 200;
          const barX = W - 140 - barW - 120;
          const barY = H - 116;

          ctx.strokeStyle = hexToRGBA(brandIdentity.textColor, 0.15);
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(barX, barY);
          ctx.lineTo(barX + barW, barY);
          ctx.stroke();

          ctx.strokeStyle = brandIdentity.accentColor;
          ctx.beginPath();
          ctx.moveTo(barX, barY);
          ctx.lineTo(barX + (slide.id / 5) * barW, barY);
          ctx.stroke();

          // Slide indicator: "01 / 05"
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.6);
          ctx.font = `500 16px ${monoFamily}`;
          ctx.textAlign = 'right';
          ctx.fillText(`0${slide.id} / 05`, W - 120, H - 110);
        } else {
          // Custom slide indices 6, 7 and 8 (photo displays & end CTA)
          // Bottom left: "NUMYST LABS"
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.65);
          ctx.font = `600 16px ${monoFamily}`;
          ctx.textAlign = 'left';
          ctx.letterSpacing = '4px';
          ctx.fillText("NUMYST LABS", 120, H - 110);
          ctx.letterSpacing = '0px';

          // Slide indicator: "/ 08"
          ctx.fillStyle = hexToRGBA(brandIdentity.textColor, 0.6);
          ctx.font = `500 16px ${monoFamily}`;
          ctx.textAlign = 'right';
          ctx.fillText(`0${slide.id} / 08`, W - 120, H - 110);
        }

        // Subtle luxury emblem circle near base
        ctx.lineWidth = 1;
        ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.25);
        ctx.beginPath();
        ctx.arc(140, H - 115, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(140, H - 115, 6, 0, Math.PI * 2);
        ctx.fillStyle = hexToRGBA(brandIdentity.accentColor, 0.35);
        ctx.fill();

        // Resolve data URL for downloading
        resolve(canvas.toDataURL('image/png'));
      };

      // Trigger sequential element draws
      drawBottle();
    });
  };

  // Convert hex color string to clean canvas RGBA expression
  const hexToRGBA = (hex: string, alpha: number): string => {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      r = 212; g = 175; b = 55; // gold fallback
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // High-fidelity dynamic canvas vector drawing for the luxury perfume glass bottles
  const drawPresetBottle = (
    ctx: CanvasRenderingContext2D,
    presetId: string,
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    ctx.save();
    
    // Choose base color palettes corresponding to presets
    let fillGrad = ctx.createLinearGradient(x - w/2, y, x + w/2, y);
    let capGrad = ctx.createLinearGradient(x - w/3, y, x + w/3, y);
    let waterColor = '#D4AF37';
    
    if (presetId === 'office-day' || presetId === 'custom') {
      // Crisp silver-teal / platinum details
      fillGrad.addColorStop(0, '#09151e');
      fillGrad.addColorStop(0.3, '#142735');
      fillGrad.addColorStop(0.5, '#223c50');
      fillGrad.addColorStop(0.7, '#142735');
      fillGrad.addColorStop(1, '#050a0f');

      capGrad.addColorStop(0, '#8696a2');
      capGrad.addColorStop(0.5, '#cbd6de');
      capGrad.addColorStop(1, '#56646f');
      waterColor = '#bce2f2'; // Cool platinum crystal aura
    } else if (presetId === 'date-night') {
      // Deep mahogany translucent amber/honey glass with rich gradient
      fillGrad.addColorStop(0, '#210a08');
      fillGrad.addColorStop(0.3, '#4a1913');
      fillGrad.addColorStop(0.5, '#782d22');
      fillGrad.addColorStop(0.7, '#4a1913');
      fillGrad.addColorStop(1, '#120403');

      capGrad.addColorStop(0, '#5b4c3e');
      capGrad.addColorStop(0.5, '#cca785');
      capGrad.addColorStop(1, '#44372c');
      waterColor = '#e38b62'; // Warm attraction glow
    } else if (presetId === 'social-club') {
      // Emerald-gold radiant glass
      fillGrad.addColorStop(0, '#05120a');
      fillGrad.addColorStop(0.3, '#12331e');
      fillGrad.addColorStop(0.5, '#1e5432');
      fillGrad.addColorStop(0.7, '#12331e');
      fillGrad.addColorStop(1, '#020a05');

      capGrad.addColorStop(0, '#8e7136');
      capGrad.addColorStop(0.5, '#f5d48c');
      capGrad.addColorStop(1, '#664f21');
      waterColor = '#ffd066'; // Glowing gold saffron juice
    } else if (presetId === 'discovery-set') {
      // Sleek charcoal & warm brass details representing tri-vial gift box
      fillGrad.addColorStop(0, '#121214');
      fillGrad.addColorStop(0.3, '#222227');
      fillGrad.addColorStop(0.5, '#35353d');
      fillGrad.addColorStop(0.7, '#222227');
      fillGrad.addColorStop(1, '#0a0a0b');

      capGrad.addColorStop(0, '#9e813a');
      capGrad.addColorStop(0.5, '#ebd596');
      capGrad.addColorStop(1, '#6b5420');
      waterColor = '#f5dfa6'; // Dual warm-soft outline glow
    }

    // 1. Draw glowing liquid inside the flask base
    ctx.shadowColor = hexToRGBA(waterColor, 0.4);
    ctx.shadowBlur = 35;
    ctx.fillStyle = waterColor;
    
    // Core liquid fluid silhouette
    ctx.beginPath();
    ctx.roundRect(x - w * 0.32, y - h * 0.15, w * 0.64, h * 0.52, 10);
    ctx.fill();

    // Reset shadow blur
    ctx.shadowBlur = 0;

    // 2. Clear bottle structure overlay with premium refraction glass body
    ctx.fillStyle = fillGrad;
    ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 1.0);
    ctx.lineWidth = 1.5;

    // Outer thick heavy crystal outline
    ctx.beginPath();
    ctx.roundRect(x - w * 0.38, y - h * 0.25, w * 0.76, h * 0.65, [14, 14, 8, 8]);
    ctx.fill();
    ctx.stroke();

    // Glass walls highlights (draw internal border reflecting light lines)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x - w * 0.34, y - h * 0.21, w * 0.68, h * 0.57, 10);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.32, y - h * 0.2);
    ctx.lineTo(x - w * 0.32, y + h * 0.34);
    ctx.stroke();

    // 3. Draw heavy metallic collar atomizer
    ctx.fillStyle = capGrad;
    ctx.fillRect(x - w * 0.14, y - h * 0.31, w * 0.28, h * 0.07);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.strokeRect(x - w * 0.14, y - h * 0.31, w * 0.28, h * 0.07);

    // 4. Draw massive magnetic closure luxury cap
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(x - w * 0.22, y - h * 0.47, w * 0.44, h * 0.17, [10, 10, 2, 2]);
    ctx.fill();

    // Vertical design lines on cap
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 1.5;
    for (let step = -3; step <= 3; step++) {
      const lineX = x + (step * (w * 0.05));
      ctx.beginPath();
      ctx.moveTo(lineX, y - h * 0.45);
      ctx.lineTo(lineX, y - h * 0.32);
      ctx.stroke();
    }
    
    // Gloss overlay highlights on Cap
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.15, y - h * 0.45);
    ctx.lineTo(x - w * 0.15, y - h * 0.32);
    ctx.stroke();

    // 5. Elite embossed plaque panel
    const plaqueW = w * 0.54;
    const plaqueH = h * 0.24;
    ctx.fillStyle = '#0B0B0C';
    ctx.strokeStyle = brandIdentity.accentColor;
    ctx.lineWidth = 1.5;
    
    ctx.beginPath();
    ctx.roundRect(x - plaqueW/2, y - plaqueH/2, plaqueW, plaqueH, 4);
    ctx.fill();
    ctx.stroke();

    // Double hairline gold frame on label
    ctx.strokeStyle = hexToRGBA(brandIdentity.accentColor, 0.4);
    ctx.lineWidth = 0.5;
    ctx.strokeRect(x - plaqueW/2 + 4, y - plaqueH/2 + 4, plaqueW - 8, plaqueH - 8);

    // Embossed luxury title on plaque
    ctx.fillStyle = brandIdentity.accentColor;
    ctx.textAlign = 'center';

    // Premium brand text
    ctx.font = `600 13px JetBrains Mono, Courier, monospace`;
    ctx.letterSpacing = '5px';
    ctx.fillText("NUMYST", x, y - plaqueH/2 + 30);
    ctx.letterSpacing = '0px';

    // Premium line text
    ctx.fillStyle = '#f3f4f6';
    ctx.font = `italic bold 15px Playfair Display, serif`;
    let displayName = 'Office Day';
    if (presetId === 'date-night') displayName = 'Date Night';
    if (presetId === 'social-club') displayName = 'Social Club';
    if (presetId === 'discovery-set') displayName = 'Discovery Set';
    if (presetId === 'custom') displayName = brandIdentity.theme;

    ctx.fillText(displayName, x, y + 2);

    ctx.fillStyle = hexToRGBA(brandIdentity.accentColor, 0.7);
    ctx.font = `500 9px Inter, sans-serif`;
    ctx.fillText("PARFUM EXCLUSIF", x, y + plaqueH/2 - 25);

    ctx.fillStyle = hexToRGBA('#F3F4F6', 0.4);
    ctx.font = `300 8px JetBrains Mono, monospace`;
    ctx.fillText("PARIS", x, y + plaqueH/2 - 12);

    ctx.restore();
  };

  // Dedicated premium vector rendering function for travel roll-on vial
  const drawRollOnVial = (
    ctx: CanvasRenderingContext2D,
    bx: number,
    by: number,
    bw: number,
    bh: number,
    waterColor: string,
    vialName: string
  ) => {
    ctx.save();

    // Horizontal offset to the right so it stands proudly next to the main bottle
    const vx = bx + 95;
    const vy = by + (bh * 0.08); // sit slightly lower
    const vw = bw * 0.35; // sleek cylindrical vial
    const vh = bh * 0.84; // proportional height

    // Glass body boundary
    const rx = vx - vw / 2;
    const ry = vy - vh / 2;

    // 1. Sleek metallic cap (top 32%)
    const capH = vh * 0.32;
    const capY = ry;
    const capW = vw - 2;
    const capX = vx - capW / 2;

    // Sleek metallic cap gradient (shiny rich platinum or black gold)
    const capGrad = ctx.createLinearGradient(capX, capY, capX + capW, capY);
    capGrad.addColorStop(0, '#111111');
    capGrad.addColorStop(0.3, '#333333');
    capGrad.addColorStop(0.5, '#555555');
    capGrad.addColorStop(0.7, '#222222');
    capGrad.addColorStop(1, '#000000');

    ctx.fillStyle = capGrad;
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#222222';
    // Draw rounded cap rectangle
    ctx.beginPath();
    ctx.roundRect(capX, capY, capW, capH, [5, 5, 0, 0]);
    ctx.fill();
    ctx.stroke();

    // 2. Glass Base body (remaining 68%)
    const glassY = ry + capH;
    const glassH = vh - capH;
    const glassW = vw;
    const glassX = rx;

    // Glass body outer background gradient for depth
    const glassGrad = ctx.createLinearGradient(glassX, glassY, glassX + glassW, glassY);
    glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
    glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0.45)');

    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.roundRect(glassX, glassY, glassW, glassH, [0, 0, 8, 8]);
    ctx.fill();

    // Heavy glass container outline stroke
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.stroke();

    // Inner liquid tube (the core vial chamber)
    const iw = glassW * 0.68;
    const ih = glassH * 0.9;
    const ix = vx - iw / 2;
    const iy = glassY + 2;

    // Saffron liquid fill inside the thick glass reservoir
    const liqGrad = ctx.createLinearGradient(ix, iy, ix + iw, iy);
    liqGrad.addColorStop(0, hexToRGBA(waterColor, 0.1));
    liqGrad.addColorStop(0.3, hexToRGBA(waterColor, 0.55));
    liqGrad.addColorStop(0.7, hexToRGBA(waterColor, 0.45));
    liqGrad.addColorStop(1, hexToRGBA(waterColor, 0.15));

    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.roundRect(ix, iy, iw, ih, [0, 0, 4, 4]);
    ctx.fill();

    // Liquid surface meniscus
    ctx.fillStyle = hexToRGBA(waterColor, 0.7);
    ctx.beginPath();
    ctx.ellipse(vx, iy + 3, iw / 2, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sleek minimal couture label wrap around center
    const lblW = glassW - 4;
    const lblH = glassH * 0.45;
    const lblX = vx - lblW / 2;
    const lblY = glassY + (glassH * 0.22);

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(0,0,0,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(lblX, lblY, lblW, lblH);
    ctx.fill();
    ctx.stroke();

    // Tiny vertical label text: "mirAge X" or "shadow X"
    ctx.fillStyle = '#080808';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 10px Inter, sans-serif`;
    ctx.letterSpacing = '1px';
    
    // Squeeze the name onto the tiny label
    ctx.fillText(vialName.toUpperCase(), vx, lblY + lblH / 2 - 8);
    
    ctx.fillStyle = '#999999';
    ctx.font = `400 8px JetBrains Mono, monospace`;
    ctx.fillText("6ML COUTURE", vx, lblY + lblH / 2 + 8);
    ctx.letterSpacing = '0px';

    // 3. Luxurious crystal edge shine overlay
    const shineW = 3;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.rect(glassX + 2, glassY + 4, shineW, glassH - 12);
    ctx.fill();

    ctx.restore();
  };

  // Trigger individual slide preview png extract & trigger download
  const downloadSingleSlide = async (slideIndex: number) => {
    const tempCanvas = document.createElement('canvas');
    const slide = campaignData.slides[slideIndex];
    
    showNotification(`Preparing high-res Canvas render for slide 0${slide.id}...`);
    const dataUrl = await renderSlideToCanvasRef(slide, tempCanvas);

    if (dataUrl) {
      const link = document.createElement('a');
      link.download = `numyst_slide_${slide.id}_${brandIdentity.theme.toLowerCase().replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
      showNotification(`Slide 0${slide.id} downloaded successfully.`);
    }
  };

  // Dynamic script loader for JSZip to ensure Next.js bundler compiles cleanly without remote imports
  const loadJSZip = (): Promise<any> => {
    return new Promise((resolve, reject) => {
      if ((window as any).JSZip) {
        resolve((window as any).JSZip);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
      script.onload = () => {
        resolve((window as any).JSZip);
      };
      script.onerror = (err) => {
        reject(err);
      };
      document.body.appendChild(script);
    });
  };

  // ZIP packaging trigger using browser-loaded JSZip script
  const handleDownloadAllAsZip = async () => {
    setExportingZip(true);
    showNotification("Contacting dynamic compilation libraries...");
    
    try {
      const JSZip = await loadJSZip();
      const zip = new JSZip();

      showNotification("Compiling 1080x1350 uncompressed master renders...");
      const tempCanvas = document.createElement('canvas');

      for (let i = 0; i < campaignData.slides.length; i++) {
        const slide = campaignData.slides[i];
        setGeneratingStepText(`Drafting Slide 0${slide.id} pixels...`);
        const dataUrl = await renderSlideToCanvasRef(slide, tempCanvas);
        
        // Strip data header to isolate raw base64 data for payload loading
        const base64Content = dataUrl.replace(/^data:image\/png;base64,/, "");
        zip.file(`slide_${slide.id}.png`, base64Content, { base64: true });
      }

      // Append text summary brief inside zip for premium added value
      const briefMetadataText = `
=========================================================
NUMYST AI LUXURY CAROUSEL COMPILATION BRIEF
=========================================================
Brand Product Line: ${brandIdentity.theme}
Olfactive Scent Family: ${brandIdentity.scentFamily}
Product Description Accord: ${brandIdentity.mood}
Visual Identity Theme Color: Base background ${brandIdentity.primaryColor} with accent ${brandIdentity.accentColor}

SUGGESTED INSTAGRAM COPYWRITING CAPTION:
---------------------------------------------------------
${campaignData.caption}

---------------------------------------------------------
Thank you for creating content with Numyst AI.
      `;
      zip.file("campaign_copywriting_caption.txt", briefMetadataText);

      showNotification("Compressing package archive...");
      const contentBlob = await zip.generateAsync({ type: "blob" });

      const link = document.createElement('a');
      link.download = `numyst_luxury_carousel_${brandIdentity.theme.toLowerCase().replace(/\s+/g, '_')}.zip`;
      link.href = URL.createObjectURL(contentBlob);
      link.click();
      
      showNotification("Archive downloaded successfully! High-res IG slides packaged.");
    } catch (err) {
      console.error("ZIP Generation error:", err);
      showNotification("Fallen back: Downloading files individually due to environment bounds...");
      // Serial cascade fallback download
      for (let i = 0; i < campaignData.slides.length; i++) {
        await downloadSingleSlide(i);
      }
    } finally {
      setExportingZip(false);
      setGeneratingStepText('');
    }
  };

  // Multi-page helper style calculations
  const getLogoTextAlignment = () => {
    if (logoAlignment && logoAlignment !== 'default') {
       return logoAlignment;
    }
    return campaignData.slides[activeSlideIndex]?.layout === 'split-photo' ? 'left' : 'center';
  };

  const getHeadingTextAlignment = () => {
    if (headingAlignment && headingAlignment !== 'default') {
      return headingAlignment;
    }
    return campaignData.slides[activeSlideIndex]?.layout === 'split-photo' ? 'left' : 'center';
  };

  return (
    <div id="studio-app" className="min-h-screen flex flex-col relative overflow-x-hidden">
      
      {/* Toast notifications */}
      {successMessage && (
        <div id="notice-toast" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#121214] border border-[#d4af37]/40 px-6 py-3.5 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex items-center gap-3 animate-fade-in gold-glow-bg max-w-[90vw]">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <p className="text-sm font-medium text-amber-50 font-serif tracking-wide">{successMessage}</p>
        </div>
      )}

      {/* Main Premium Banner / Navigation Header */}
      <header id="main-header" className="h-20 px-6 lg:px-10 flex items-center justify-between border-b border-white/10 bg-[#050505] sticky top-0 z-40 animate-fade-in">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-serif tracking-[0.25em] text-[#D4AF37] font-bold uppercase select-none leading-none">NUMYST</h1>
            <span className="hidden sm:inline-block text-[9px] font-mono border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 px-2 py-0.5 rounded-sm uppercase tracking-widest font-semibold">STUDIO EXCLUSIF</span>
          </div>
          
          <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.15em] text-white/50">
            <span className="text-white border-b border-[#D4AF37] pb-1 cursor-pointer font-bold">Generator</span>
            <span className="hover:text-white cursor-pointer transition-colors">My Campaigns</span>
            <span className="hover:text-white cursor-pointer transition-colors">Brand Kit</span>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 font-mono text-[10px] text-white/40 pr-6 border-r border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Optic Core: Online</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#8B732A] flex items-center justify-center text-[10px] text-black font-bold font-mono shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            JA
          </div>
        </div>
      </header>

      {/* Primary Responsive Workspace */}
      <main id="workspace-container" className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-y-auto">
        
        {/* LEFT PANEL: Asset uploading & Brief (5 Columns) */}
        <section id="briefing-panel" className="lg:col-span-5 xl:col-span-4 border-r border-white/10 p-8 bg-[#080808] space-y-8 flex flex-col h-full overflow-y-auto">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#D4AF37] font-mono text-[9px] tracking-widest uppercase">
              <Sparkles className="w-3 h-3" />
              <span>Step 1 of 3</span>
            </div>
            <h2 className="font-serif text-2xl text-white tracking-wide">Fragrance Essence</h2>
            <p className="text-xs text-white/40 font-sans leading-relaxed">
              Upload custom perfume photographs to analyze sensory hues, or select luxury pre-composed presets to initialize dynamic typography guides.
            </p>
          </div>

          {/* Preset Perfumes Locker */}
          <div id="collections-container" className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">Available Luxury Collections</label>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  id={`preset-btn-${preset.id}`}
                  onClick={() => selectPresetCollection(preset.id)}
                  className={`p-3 text-left border rounded uppercase transition-all duration-300 relative group overflow-hidden ${
                    selectedPreset === preset.id
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                      : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-serif text-[11px] tracking-wider block truncate">{preset.name}</span>
                    {selectedPreset === preset.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
                    )}
                  </div>
                  <span className="text-[8px] font-mono opacity-60 tracking-widest block uppercase truncate">{preset.scentFamily}</span>
                  <div 
                    className="absolute bottom-0 right-0 w-8 h-8 rounded-tl-full opacity-5 transition-all duration-500 group-hover:scale-150"
                    style={{ backgroundColor: preset.accentColor }} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Drag & Drop Custom Uplink */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block font-bold">Visual Assets</label>
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              id="dropzone"
              className={`h-40 border border-dashed rounded flex flex-col items-center justify-center gap-3 bg-white/[0.01] transition-colors cursor-pointer group relative ${
                dragActive 
                  ? 'border-[#D4AF37] bg-white/[0.04]' 
                  : selectedPreset === 'custom' && customImage
                    ? 'border-[#D4AF37] bg-white/[0.04]'
                    : 'border-white/10 hover:border-[#D4AF37]/50'
              }`}
            >
              <input 
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileInput}
              />
              
              {selectedPreset === 'custom' && customImage ? (
                <div className="space-y-2 text-center z-10 p-4">
                  <div className="w-14 h-14 rounded-full bg-[#050505] border border-[#D4AF37] mx-auto flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img id="scanned-perfume-thumbnail" src={customImage} alt="Uploaded scent" className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[11px] uppercase tracking-wider text-white">Scent Profile Locked</p>
                  <p className="text-[9px] font-mono text-[#D4AF37]/70 uppercase tracking-wide">Click to alter capsule visual</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Upload className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <p className="text-[11px] text-white/40 uppercase tracking-wider font-sans text-center">Drop perfume bottle images</p>
                  <p className="text-[8px] text-white/20 font-mono tracking-widest uppercase">Or click to browse storage</p>
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Interactive Accent customizer */}
          <div className="space-y-4 border-t border-white/10 pt-6">
            <h3 className="font-serif text-sm tracking-wide text-[#F5F5F5] flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#D4AF37]" />
              <span>Olfactive Chromatics</span>
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block truncate">Canvas Base</label>
                <div className="flex items-center gap-1.5">
                  <div className="relative w-6 h-6 rounded border border-white/10 overflow-hidden shrink-0">
                    <input 
                      type="color" 
                      value={brandIdentity.primaryColor} 
                      onChange={(e) => setBrandIdentity({ ...brandIdentity, primaryColor: e.target.value })}
                      className="absolute inset-0 w-10 h-10 -translate-x-2 -translate-y-2 cursor-pointer bg-transparent border-0"
                    />
                  </div>
                  <span className="font-mono text-[8.5px] text-white/60 uppercase truncate">{brandIdentity.primaryColor}</span>
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block truncate">Olfactive Hue</label>
                <div className="flex items-center gap-1.5">
                  <div className="relative w-6 h-6 rounded border border-white/10 overflow-hidden shrink-0">
                    <input 
                      type="color" 
                      value={brandIdentity.accentColor} 
                      onChange={(e) => setBrandIdentity({ ...brandIdentity, accentColor: e.target.value })}
                      className="absolute inset-0 w-10 h-10 -translate-x-2 -translate-y-2 cursor-pointer bg-transparent border-0"
                    />
                  </div>
                  <span className="font-mono text-[8.5px] uppercase truncate" style={{ color: brandIdentity.accentColor }}>{brandIdentity.accentColor}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block truncate">Text Color</label>
                <div className="flex items-center gap-1.5">
                  <div className="relative w-6 h-6 rounded border border-white/10 overflow-hidden shrink-0">
                    <input 
                      type="color" 
                      value={brandIdentity.textColor || '#ffffff'} 
                      onChange={(e) => setBrandIdentity({ ...brandIdentity, textColor: e.target.value })}
                      className="absolute inset-0 w-10 h-10 -translate-x-2 -translate-y-2 cursor-pointer bg-transparent border-0"
                    />
                  </div>
                  <span className="font-mono text-[8.5px] uppercase text-white/60 truncate">{brandIdentity.textColor}</span>
                </div>
              </div>
            </div>

            {/* Premium Creative Palette Presets with 1-click Beige and other sand vibes */}
            <div className="space-y-1.5 border-t border-white/5 pt-3">
              <label className="text-[9.5px] font-mono text-white/40 uppercase tracking-widest block">Premium Palette Presets</label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { 
                    label: 'French Beige', 
                    bg: '#ebe5db', 
                    text: '#1a1714', 
                    accent: '#8c6d48',
                    desc: 'Classic warm sand sand dune, bronze copper details, elegant deep charcoal typography'
                  },
                  { 
                    label: 'Nocturnal Black', 
                    bg: '#080808', 
                    text: '#ffffff', 
                    accent: '#d4af37',
                    desc: 'Deep cosmic obsidian, bright gold-brass, and stark white contrast'
                  },
                  { 
                    label: 'Classic Ivory', 
                    bg: '#faf8f5', 
                    text: '#111111', 
                    accent: '#0d2538',
                    desc: 'Warm paper/ivory background, sapphire blue accent, and sharp noir type'
                  }
                ].map((presetTheme) => (
                  <button
                    key={presetTheme.label}
                    type="button"
                    onClick={() => {
                      setBrandIdentity({
                        ...brandIdentity,
                        primaryColor: presetTheme.bg,
                        textColor: presetTheme.text,
                        accentColor: presetTheme.accent,
                        mood: `${presetTheme.label} Palette selected: ${presetTheme.desc}`
                      });
                      setSuccessMessage(`Applied premium ${presetTheme.label} layout vibe.`);
                    }}
                    className="flex flex-col items-center justify-between p-2 rounded border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all cursor-pointer text-center group h-12"
                  >
                    <div className="flex gap-0.5 justify-center mt-0.5">
                      <div className="w-2.5 h-2.5 rounded-full border border-white/10" style={{ backgroundColor: presetTheme.bg }} />
                      <div className="w-2.5 h-2.5 rounded-full border border-white/10" style={{ backgroundColor: presetTheme.accent }} />
                      <div className="w-2.5 h-2.5 rounded-full border border-white/10" style={{ backgroundColor: presetTheme.text }} />
                    </div>
                    <span className="text-[8px] font-mono text-white/55 uppercase font-bold tracking-tight group-hover:text-white mt-1">{presetTheme.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded bg-white/[0.02] border border-white/5 text-xs space-y-1 font-sans leading-relaxed">
              <p className="font-mono text-[9px] text-[#D4AF37] uppercase tracking-widest font-bold">Identified Mood Accord</p>
              <p className="text-white/80 font-serif italic text-sm">{brandIdentity.mood}</p>
              <p className="text-white/40 text-[10.5px] leading-relaxed mt-1">{brandIdentity.styleDescription}</p>
            </div>
          </div>

          {/* STEP 2 of 3 Prompt briefly */}
          <div className="space-y-4 border-t border-[#1a1a1d] pt-6 flex-1 flex flex-col justify-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-500 font-mono text-xs tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Step 2 of 3</span>
              </div>
              <h3 className="font-serif text-lg text-white tracking-wide">Brand Campaign Prompt</h3>
            </div>

            <div className="space-y-3">
              <textarea
                value={campaignPrompt}
                onChange={(e) => setCampaignPrompt(e.target.value)}
                placeholder="E.g., Cinematic summer night sandalwood and ozone campaign for avant-garde urban luxury..."
                className="w-full bg-[#0a0a0c] border border-neutral-800 rounded-xl p-3 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500/60 font-sans min-h-[90px] leading-relaxed"
              />

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">Olfactive Design Accent</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Dior Editorial style',
                    'Tom Ford Bold',
                    'YSL Cinematic Dark',
                    'Chanel Minimalist'
                  ].map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setPromptStyle(style)}
                      className={`py-2 px-3 text-[11px] font-mono rounded-lg border text-left transition-all ${
                        promptStyle === style
                          ? 'border-amber-500/50 bg-amber-500/5 text-amber-400'
                          : 'border-neutral-800 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick suggestions helper */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="text-[10px] text-neutral-500 self-center font-mono uppercase tracking-wider mr-1">Trending brief keywords:</span>
                {[
                  'Midnight Smoke', 'Vibrant Youth', 'Silent Wealth', 'Velvet Gold'
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      const suffix = `${tag} fragrance for modern luxury audiences.`;
                      setCampaignPrompt(prev => prev ? `${prev} ${suffix}` : suffix);
                    }}
                    className="text-[10px] font-mono bg-neutral-900 border border-neutral-800/80 text-neutral-300 hover:border-neutral-700/80 hover:bg-neutral-800/60 px-2.5 py-1 rounded-md"
                  >
                    +{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Campaign Generator Action Button */}
            <button
              onClick={handleGenerateCampaign}
              disabled={isGenerating || isAnalyzing}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#b6942c] to-[#a07f20] text-black font-semibold tracking-wider text-xs uppercase transition-all duration-300 hover:shadow-[0_4px_30px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <Sparkles className="w-4 h-4 text-black group-hover:scale-125 transition-transform" />
              <span>{isGenerating ? 'Drafting Campaign Copy...' : 'Generate AI Campaign'}</span>
            </button>
          </div>

        </section>

        {/* RIGHT PANEL: Slide Sandbox & Creative Studio (7 Columns) */}
        <section id="renderer-sandbox" className="lg:col-span-7 xl:col-span-8 p-6 lg:p-10 flex flex-col justify-between bg-[#000000] space-y-10 select-none overflow-y-auto h-[calc(100vh-80px)] relative">
          
          {/* Decoration Ambient Blur Overlay */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none z-0 transition-colors duration-1000"
            style={{ backgroundColor: hexToRGBA(brandIdentity.accentColor, 0.06) }}
          />

          <div className="z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#D4AF37] font-mono text-[9px] tracking-widest uppercase">
                <Layers className="w-3.5 h-3.5" />
                <span>Step 3 of 3</span>
              </div>
              <h2 className="font-serif text-2xl text-white tracking-wide">Campaign Creative Sandbox</h2>
              <p className="text-xs text-white/40 font-sans max-w-xl leading-relaxed">
                Review the 8 beautiful campaign slides. Click a slide to modify copywriting texts or fine-tune layout.
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleDownloadAllAsZip}
                disabled={exportingZip || isGenerating}
                className="px-5 py-3 rounded-full bg-white text-black font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer hover:bg-neutral-100 disabled:opacity-40 shadow-xl"
              >
                <Download className="w-4 h-4" />
                <span>{exportingZip ? 'Compressing...' : 'Export Carousel (ZIP)'}</span>
              </button>
            </div>
          </div>

          {/* 4 REVOLUTIONARY DYNAMIC CONFIGURATION PAGES (TABS) */}
          <div className="w-full border-b border-white/10 flex flex-wrap gap-2 md:gap-4 mt-2 select-none z-10" id="studio-configuration-pages-bar">
            {[
              { id: 'campaign', label: '1. CAMPAIGN WRITER', desc: 'Copywriting & layout templates' },
              { id: 'logo', label: '2. LOGO & BACKDROP', desc: 'Custom branding & theme hues' },
              { id: 'heading', label: '3. TYPOGRAPHY ENGINE', desc: 'Alignments & luxury serifs' },
              { id: 'bottle', label: '4. BOTTLE STUDIO', desc: 'Manual zoom, offsets & FX' }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`studio-page-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSuccessMessage(`Navigated to ${tab.desc}.`);
                }}
                className={`flex-1 min-w-[140px] text-left pb-3 pt-2 px-1.5 relative transition-all group border-b-2 cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-white/40 hover:text-white/80'
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] block font-bold group-hover:translate-x-0.5 transition-transform">{tab.label}</span>
                <span className="text-[9px] text-white/30 block mt-1 font-sans leading-none">{tab.desc}</span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#D4AF37] blur-[4px] opacity-40 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Loader Overlay when drafting */}
          {(isGenerating || isAnalyzing) && (
            <div id="studio-loader" className="z-10 aspect-[4/3] rounded bg-[#080808] border border-white/10 flex flex-col items-center justify-center space-y-4 p-8 text-center animate-pulse">
              <div className="relative">
                <RefreshCw className="w-12 h-12 text-[#D4AF37] animate-spin" />
                <div className="absolute inset-0 bg-[#D4AF37]/20 blur-xl rounded-full" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-lg text-white">Generating Brand Poetry</h3>
                <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase animate-bounce">{generatingStepText}</p>
              </div>
              <p className="text-[11px] text-white/35 max-w-sm font-sans mx-auto leading-relaxed">
                Applying luxury marketing filters derived from Tom Ford Private and Dior Exclusif formulas.
              </p>
            </div>
          )}

          {/* SIDES PREVIEW GRID BAR */}
          {!isGenerating && !isAnalyzing && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-white/40 block">Carousel Slide Sequence</span>
                <span className="text-[11px] font-mono text-[#D4AF37]">Selected Segment: 0{activeSlideIndex + 1} of 0{campaignData.slides.length}</span>
              </div>
              
              {/* Swipeable Horizontal list bar */}
              <div id="carousel-scroll" className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x select-none">
                {campaignData.slides.map((slide, slideIdx) => (
                  <button
                    key={slide.id}
                    onClick={() => setActiveSlideIndex(slideIdx)}
                    className={`flex-none w-[140px] aspect-[4/5] rounded border relative overflow-hidden text-left transition-all snap-start group ${
                      activeSlideIndex === slideIdx
                        ? 'border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.15)] ring-1 ring-[#D4AF37]/20'
                        : 'border-white/10 bg-[#080808]/40 hover:border-white/30'
                    }`}
                  >
                    {/* Tiny representation of themes / gradients inside preview cards */}
                    <div className="absolute inset-0 p-3 flex flex-col justify-between shadow-inner" style={{ backgroundColor: brandIdentity.primaryColor }}>
                      <div className="space-y-1">
                        <span className="text-[7px] font-mono uppercase tracking-[2px] block" style={{ color: brandIdentity.accentColor }}>{slide.tagline.slice(0, 15)}...</span>
                        <h4 className="font-serif text-[11px] text-neutral-100 font-bold leading-tight group-hover:text-[#D4AF37] transition-colors line-clamp-3">{slide.title}</h4>
                      </div>
                      
                      {/* Stylized bottle representation */}
                      {bottlePosition !== 'none' && (
                        <div className="w-[45%] h-[35%] bg-white/5 border border-white/5 rounded mx-auto overflow-hidden flex items-center justify-center">
                          {selectedPreset === 'custom' && customImage ? (
                            <img src={customImage} alt="Bottle capsule mini" className="w-full h-full object-contain" />
                          ) : (
                            <ImageIcon className="w-3.5 h-3.5 opacity-25 animate-pulse" style={{ color: brandIdentity.accentColor }} />
                          )}
                        </div>
                      )}

                      <span className="text-[8px] font-mono text-white/30 block text-right">0{slide.id}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ACTIVE DETAILED WORKSPACE CANVAS PREVIEW & DIRECT RE-TEXT CODES */}
          {!isGenerating && !isAnalyzing && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-2">
              
              {/* Actual WYSIWYG luxury Slide Simulator */}
              <div className="md:col-span-12 xl:col-span-7 flex flex-col items-center">
                <div className="w-full max-w-[340px] aspect-[4/5] rounded border border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.85)] relative overflow-hidden select-none">
                  
                  {/* Master SVG CSS Render engine on screen for beautiful direct viewing with real fonts */}
                  <div 
                    id="slide-wysiwyg"
                    className="absolute inset-0 p-10 flex flex-col justify-between"
                    style={{ backgroundColor: brandIdentity.primaryColor, color: brandIdentity.textColor }}
                  >
                    {/* Background Radial overlay lights */}
                    <div 
                      className="absolute inset-0 pointer-events-none opacity-25"
                      style={{ 
                        background: `radial-gradient(circle at 50% 50%, ${brandIdentity.accentColor} 0%, rgba(0,0,0,0) 70%)` 
                      }}
                    />

                    {/* Perimeter Hairline bounds */}
                    <div className="absolute inset-6 border border-white/5 pointer-events-none" />
                    <div className="absolute top-6 left-6 right-6 h-[1px]" style={{ backgroundColor: hexToRGBA(brandIdentity.accentColor, 0.1) }} />
                    <div className="absolute bottom-6 left-6 right-6 h-[1px]" style={{ backgroundColor: hexToRGBA(brandIdentity.accentColor, 0.1) }} />

                    {/* Slide details details */}
                    <div className="z-10 h-full w-full flex flex-col justify-between relative">
                      
                      {/* Dynamic Header / Content block */}
                      <motion.div 
                        key={`slide-text-${activeSlideIndex}`}
                        initial={{ 
                          opacity: 0, 
                          y: sMotionType === 'fade-up' ? (sTextYOffset * 0.3) + sMotionOffset : (sTextYOffset * 0.3),
                          scale: sMotionType === 'scale' ? 0.93 : 1,
                          x: sMotionType === 'slide-side' ? (sTextXOffset * 0.3) + (getHeadingTextAlignment() === 'left' ? -sMotionOffset : sMotionOffset) : (sTextXOffset * 0.3)
                        }}
                        animate={{ 
                          opacity: 1, 
                          y: sTextYOffset * 0.3, 
                          scale: 1,
                          x: sTextXOffset * 0.3 
                        }}
                        transition={{ 
                          duration: sMotionType === 'none' ? 0 : sMotionDuration, 
                          ease: "easeOut" 
                        }}
                        className="space-y-3 pt-3 select-none flex flex-col w-full"
                        style={{
                          alignItems: getHeadingTextAlignment() === 'left' ? 'flex-start' : getHeadingTextAlignment() === 'right' ? 'flex-end' : 'center',
                          textAlign: getHeadingTextAlignment() as any,
                        }}
                      >
                        {/* Dynamic custom brand logo block */}
                        <div 
                          className="flex flex-col items-center w-full"
                          style={{
                            justifyContent: 'center',
                            marginTop: `${(logoMarginTop - 120) * 0.15}px`,
                          }}
                        >
                          {activeSlideIndex === 0 ? (
                            <div className="flex flex-col items-center text-center space-y-1">
                              {logoType === 'image' && customLogoImage ? (
                                <img 
                                  src={customLogoImage} 
                                  alt="Custom logo"
                                  style={{
                                    height: `${28 * logoScale}px`,
                                    maxHeight: '45px',
                                    objectFit: 'contain',
                                  }}
                                  className="placeholder-glow"
                                />
                              ) : (
                                <span 
                                  className="block lowercase tracking-widest font-normal"
                                  style={{ 
                                    fontSize: '22px',
                                    fontFamily: '"Comfortaa", "Montserrat", sans-serif',
                                    color: brandIdentity.textColor || '#ffffff',
                                    letterSpacing: '3px',
                                  }}
                                >
                                  numyst
                                </span>
                              )}
                              <span 
                                className="font-mono uppercase block text-center"
                                style={{ 
                                  color: brandIdentity.accentColor,
                                  fontSize: `${8 * (logoFontSize / 21)}px`,
                                  letterSpacing: `${logoLetterSpacing * 0.8}px`,
                                }}
                              >
                                {campaignData.slides[activeSlideIndex].tagline}
                              </span>
                            </div>
                          ) : logoType === 'image' && customLogoImage ? (
                            <img 
                              src={customLogoImage} 
                              alt="Custom logo"
                              style={{
                                height: `${16 * logoScale}px`,
                                objectFit: 'contain',
                              }}
                              className="animate-fade-in"
                            />
                          ) : (
                            <span 
                              className="font-mono uppercase block"
                              style={{ 
                                color: brandIdentity.accentColor,
                                fontSize: `${9 * (logoFontSize / 21)}px`,
                                letterSpacing: `${logoLetterSpacing}px`,
                              }}
                            >
                              {campaignData.slides[activeSlideIndex].tagline}
                            </span>
                          )}
                        </div>
                        
                        {/* Title text with custom luxury fonts & sizing */}
                        <h3 
                          className="font-serif leading-tight tracking-wide text-white"
                          style={{
                            fontFamily: getSerifFontFamily(selectedFontSerif),
                            fontSize: `${22 * (headingFontSize / 68)}px`,
                            lineHeight: `${1.15 * (headingLineHeight / 82)}em`,
                            letterSpacing: `${sTitleLetterSpacing * 0.315}px`,
                            textAlign: getHeadingTextAlignment() as any,
                            alignSelf: getHeadingTextAlignment() === 'left' ? 'flex-start' : getHeadingTextAlignment() === 'right' ? 'flex-end' : 'center',
                            maxWidth: getHeadingTextAlignment() === 'left' ? '65%' : '90%',
                          }}
                        >
                          {campaignData.slides[activeSlideIndex].title}
                        </h3>

                        {/* Elegant line divider with customized margin offsets */}
                        <div 
                          className="h-[1px] w-14" 
                          style={{ 
                            backgroundColor: hexToRGBA(brandIdentity.accentColor, 0.5),
                            marginBottom: `${(headingMarginBottom - 30) * 0.08}px`,
                            marginTop: `${(headingMarginBottom - 30) * 0.02}px`
                          }} 
                        />

                        {/* Description Supporting block */}
                        {campaignData.slides[activeSlideIndex].layout !== 'top-center-details' && (
                          <p 
                            className={`font-sans text-white/70 leading-relaxed font-light ${
                              getHeadingTextAlignment() === 'left' ? 'max-w-[60%]' : 'mx-auto max-w-[85%]'
                            } ${
                              campaignData.slides[activeSlideIndex].layout === 'quote-editorial'
                                ? 'italic font-serif text-white'
                                : ''
                            }`}
                            style={{
                              textAlign: getHeadingTextAlignment() as any,
                              fontFamily: campaignData.slides[activeSlideIndex].layout === 'quote-editorial' ? getSerifFontFamily(selectedFontSerif) : 'inherit',
                              fontSize: `${10 * (subheadingFontSize / 24)}px`,
                              lineHeight: '1.4em'
                            }}
                          >
                            {campaignData.slides[activeSlideIndex].subheading}
                          </p>
                        )}

                        {/* Slide 1 Info Box Replica */}
                        {campaignData.slides[activeSlideIndex].layout === 'top-center-details' && (
                          <>
                            <div 
                              className="w-full border rounded-lg p-3 bg-black/40 text-left space-y-1.5 mt-2 animate-fade-in"
                              style={{ borderColor: hexToRGBA(brandIdentity.accentColor, 0.4) }}
                            >
                              <span className="text-[7px] uppercase font-mono block text-center tracking-wider text-white/40 border-b border-white/5 pb-1 select-none">Fragrance Formulation Spectra</span>
                              <div className="grid grid-cols-2 text-[7px] gap-y-0.5">
                                <span className="text-white/40">SCENT CLASSIFICATION:</span>
                                <span className="text-white font-bold text-right" style={{ color: brandIdentity.accentColor }}>{(brandIdentity.scentFamily || "Aromatic").toUpperCase()}</span>
                                <span className="text-white/40">ACTIVE ACCORDS:</span>
                                <span className="text-white font-mono text-right truncate">
                                  {brandIdentity.theme === 'Office Day' ? 'BERGAMOT • SAGE • CEDAR' : brandIdentity.theme === 'Date Night' ? 'CARDAMOM • IRIS • LEATHER' : brandIdentity.theme === 'Social Club' ? 'SAFFRON • JASMINE • AMBER' : 'CITRUS • WOOD • AMBERGE'}
                                </span>
                                <span className="text-white/40">CONCENTRATION INDEX:</span>
                                <span className="text-white font-bold text-right italic" style={{ color: brandIdentity.accentColor }}>30% Extrait de Parfum</span>
                              </div>
                            </div>
                            {/* Centered and beautifully padded subheading under Slide 1 specs box */}
                            <p 
                              className="font-sans text-white/70 leading-relaxed font-light mx-auto max-w-[90%] mt-3 animate-fade-in text-center"
                              style={{
                                fontSize: `${9.5 * (subheadingFontSize / 24)}px`,
                                lineHeight: '1.45em'
                              }}
                            >
                              {campaignData.slides[activeSlideIndex].subheading}
                            </p>
                          </>
                        )}
                      </motion.div>

                      {/* CONDITIONAL BOTTLE LAYOUT EMBODIMENT WITH ABSOLUTE COORDINATES TO MATCH 1:1 WITH EXPORTER */}
                      {(() => {
                        const slide = campaignData.slides[activeSlideIndex];
                        const sPosition = slide?.bottlePosition !== undefined ? slide.bottlePosition : bottlePosition;
                        return sPosition !== 'none' && slide?.layout !== 'top-center-details' && slide?.layout !== 'cta-final-8';
                      })() && (
                        <>
                          {/* Radial Ambient Glow behind the bottle */}
                          {showAmbientGlow && (
                            <div 
                              className="absolute pointer-events-none blur-3xl rounded-full opacity-60 mix-blend-screen transition-all duration-300"
                              style={{
                                ...(() => {
                                  const slide = campaignData.slides[activeSlideIndex];
                                  const sSize = slide.bottleSize !== undefined ? slide.bottleSize : bottleSize;
                                  const sPosition = slide.bottlePosition !== undefined ? slide.bottlePosition : bottlePosition;
                                  const sXOffset = slide.bottleXOffset !== undefined ? slide.bottleXOffset : bottleXOffset;
                                  const sYOffset = slide.bottleYOffset !== undefined ? slide.bottleYOffset : bottleYOffset;

                                  let bx = 1080 / 2;
                                  let by = 1350 * 0.58;
                                  const layout = slide.layout;
                                  if (layout === 'split-photo') {
                                    bx = 1080 * 0.68;
                                    by = 1350 * 0.55;
                                  } else if (layout === 'monolithic-title') {
                                    bx = 1080 / 2;
                                    by = 1350 * 0.65;
                                  } else if (layout === 'quote-editorial') {
                                    bx = 1080 * 0.5;
                                    by = 1350 * 0.72;
                                  } else if (layout === 'cta-signature') {
                                    bx = 1080 * 0.78;
                                    by = 1350 * 0.7;
                                  } else if (layout === 'photo-feature-6' || layout === 'photo-feature-7') {
                                    bx = 1080 * 0.42;
                                    by = 1350 * 0.55;
                                  }
                                  if (sPosition === 'left' && layout !== 'split-photo' && layout !== 'photo-feature-6' && layout !== 'photo-feature-7') {
                                    bx = 1080 * 0.3;
                                  } else if (sPosition === 'right' && layout !== 'split-photo' && layout !== 'photo-feature-6' && layout !== 'photo-feature-7') {
                                    bx = 1080 * 0.7;
                                  }
                                  bx += sXOffset;
                                  by += sYOffset;
                                  const glowSize = 350 * sSize * 1.5;
                                  const leftPct = ((bx - glowSize / 2) / 1080) * 100;
                                  const topPct = ((by - glowSize / 2) / 1350) * 100;
                                  return {
                                    width: `${(350 * sSize * 1.5 / 1080) * 100}%`,
                                    height: `${(380 * sSize * 1.5 / 1350) * 100}%`,
                                    backgroundColor: brandIdentity.accentColor,
                                    left: `${leftPct}%`,
                                    top: `${topPct}%`
                                  };
                                })()
                              }}
                            />
                          )}

                          <div 
                            className="absolute pointer-events-none flex items-center justify-center transition-all duration-300"
                            style={{
                              ...getBottleStyle(campaignData.slides[activeSlideIndex].layout)
                            }}
                          >
                            {(() => {
                              const s = campaignData.slides[activeSlideIndex];
                              const sType = s.bottleType || (s.customBottleImage ? 'uploaded' : (selectedPreset === 'custom' ? 'uploaded' : 'preset'));
                              const sImg = s.customBottleImage || (selectedPreset === 'custom' ? customImage : null);
                              
                              if (sType === 'uploaded' && sImg) {
                                return (
                                  <img 
                                    src={sImg} 
                                    alt="Uploaded bottle perfume visual" 
                                    className={`w-full h-full object-contain transition-all duration-300 ${
                                      showDropShadow ? 'drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]' : ''
                                    }`} 
                                  />
                                );
                              } else {
                                return (
                                  <div className={`w-full h-full relative transition-all duration-300 ${
                                    showDropShadow ? 'drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]' : ''
                                  }`}>
                                    <div 
                                      className="w-full h-full rounded border text-[8px] font-mono flex flex-col justify-end p-2.5 text-center"
                                      style={{ 
                                        background: `linear-gradient(135deg, ${brandIdentity.secondaryColor || '#141416'} 0%, ${brandIdentity.primaryColor} 100%)`,
                                        borderColor: brandIdentity.accentColor,
                                        borderWidth: '1.5px'
                                      }}
                                    >
                                      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-white/5" />
                                      <div className="space-y-0.5 mb-1.5 z-10 text-white/50">
                                        <span className="text-[8px] uppercase block tracking-wider font-bold" style={{ color: brandIdentity.accentColor }}>NUMYST</span>
                                        <div className="bg-white/5 border border-white/10 rounded py-0.5 px-0.5">
                                          <span className="text-[7px] font-bold block scale-90 text-white truncate h-2">{campaignData.slides[activeSlideIndex].layout === 'photo-feature-6' ? 'mirAge Vibe' : campaignData.slides[activeSlideIndex].layout === 'photo-feature-7' ? 'shadow Vibe' : brandIdentity.theme}</span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-[30%] h-1.5 bg-neutral-700 rounded-t" />
                                    <div className="absolute -top-[18%] left-1/2 -translate-x-1/2 w-[48%] h-[18%] bg-neutral-800 rounded" />
                                  </div>
                                );
                              }
                            })()}
                          </div>

                          {/* Live render travel roll-on glass next to actual bottle (HTML replica matching canvas) */}
                          {(campaignData.slides[activeSlideIndex].layout === 'photo-feature-6' || campaignData.slides[activeSlideIndex].layout === 'photo-feature-7') && (
                            <div 
                              className="absolute w-[18%] h-[55%] rounded-md flex flex-col justify-end p-1 select-none animate-fade-in"
                              style={{
                                right: '16%',
                                top: '38%',
                                background: `linear-gradient(135deg, ${brandIdentity.secondaryColor || '#141416'} 0%, ${brandIdentity.primaryColor} 100%)`,
                                borderColor: brandIdentity.accentColor,
                                borderWidth: '1px',
                                boxShadow: '0 15px 30px rgba(0,0,0,0.5)'
                              }}
                            >
                              <div className="absolute top-0 inset-x-0 h-[28%] bg-neutral-900 rounded-t-md border-b border-white/5" />
                              <div className="text-[4px] text-center text-white/50 z-10 leading-none space-y-0.5 mb-1">
                                <span className="font-mono block scale-[0.8]" style={{ color: brandIdentity.accentColor }}>NU</span>
                                <span className="font-serif italic block scale-[0.7]" style={{ color: '#aaa' }}>Impact</span>
                                <span className="font-sans block scale-90 font-bold truncate text-white">{campaignData.slides[activeSlideIndex].layout === 'photo-feature-6' ? 'mirAge X' : 'shadow X'}</span>
                                <span className="font-mono block scale-[0.7] text-white/30 font-bold">6ML</span>
                              </div>
                            </div>
                          )}
                        </>
                      )}

                      {/* FOOTER */}
                      <div className="mt-auto pt-4 flex justify-between items-center text-[8px] font-mono tracking-widest text-[#D4AF37]/50">
                        {campaignData.slides[activeSlideIndex].id <= 5 ? (
                          <>
                            <span className="font-bold uppercase tracking-wider text-white/50">NUMYST LABS</span>
                            {/* Micro Progress Bar */}
                            <div className="w-[80px] h-[3px] bg-white/10 rounded-full relative overflow-hidden mx-1">
                              <div 
                                className="absolute left-0 top-0 h-full rounded-full"
                                style={{
                                  backgroundColor: brandIdentity.accentColor,
                                  width: `${(campaignData.slides[activeSlideIndex].id / 5) * 100}%`
                                }}
                              />
                            </div>
                            <span className="opacity-40 font-bold">0{campaignData.slides[activeSlideIndex].id} / 05</span>
                          </>
                        ) : (
                          <>
                            <span className="font-bold uppercase tracking-wider text-white/50">NUMYST LABS</span>
                            <span className="opacity-40 font-bold">0{campaignData.slides[activeSlideIndex].id} / 08</span>
                          </>
                        )}
                      </div>
                    </div>

                  </div>

                </div>
                
                {/* Specific slider download button */}
                <button
                  onClick={() => downloadSingleSlide(activeSlideIndex)}
                  className="mt-6 text-[10px] font-mono text-white/40 hover:text-white flex items-center gap-2 py-2.5 px-5 bg-white/5 border border-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Slide 0{campaignData.slides[activeSlideIndex].id} (PNG)</span>
                </button>

                {/* Always-visible Active Slide Content Quick-Editor */}
                <div className="mt-6 w-full max-w-[340px] p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-3.5 text-left select-none">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold">Quick Editor • Slide 0{campaignData.slides[activeSlideIndex].id}</span>
                    <span className="text-[8px] font-sans text-white/35 font-light">Direct live update</span>
                  </div>
                  
                  {/* Tagline input */}
                  <div className="space-y-1">
                    <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block font-bold">Tagline / Chapter</label>
                    <input 
                      type="text"
                      value={campaignData.slides[activeSlideIndex].tagline}
                      onChange={(e) => updateActiveSlideText('tagline', e.target.value)}
                      className="w-full bg-[#080808] border border-white/10 rounded py-1.5 px-2.5 text-[10.5px] text-white focus:outline-none focus:border-[#D4AF37]/50 font-sans"
                    />
                  </div>

                  {/* Heading input */}
                  <div className="space-y-1">
                    <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block font-bold">Slide Heading (Title)</label>
                    <input 
                      type="text"
                      value={campaignData.slides[activeSlideIndex].title}
                      onChange={(e) => updateActiveSlideText('title', e.target.value)}
                      className="w-full bg-[#080808] border border-white/10 rounded py-1.5 px-2.5 text-[11px] font-serif text-white focus:outline-none focus:border-[#D4AF37]/50"
                    />
                  </div>

                  {/* Description input */}
                  <div className="space-y-1">
                    <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block font-bold">Slide Description (Supporting Copy)</label>
                    <textarea 
                      value={campaignData.slides[activeSlideIndex].subheading}
                      onChange={(e) => updateActiveSlideText('subheading', e.target.value)}
                      className="w-full bg-[#080808] border border-white/10 rounded py-1.5 px-2.5 text-[10px] text-white/80 focus:outline-none focus:border-[#D4AF37]/50 min-h-[55px] leading-relaxed font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Direct properties WYSIWYG Content customizer Form */}
              <div className="md:col-span-12 xl:col-span-5 space-y-5 flex flex-col justify-between" id="studio-right-pages-container">
                
                {/* PAGE 1: CAMPAIGN WRITER */}
                {activeTab === 'campaign' && (
                  <div className="space-y-4 animate-fade-in" id="panel-page-campaign">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                      <Sliders className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">1. Copywriting & Templates</span>
                    </div>

                    {/* Tagline edit */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Tagline / Chapter</label>
                      <input 
                        type="text"
                        value={campaignData.slides[activeSlideIndex].tagline}
                        onChange={(e) => updateActiveSlideText('tagline', e.target.value)}
                        className="w-full bg-[#080808] border border-white/10 rounded py-2 px-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-sans"
                      />
                    </div>

                    {/* Title edit */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Headline Title</label>
                      <input 
                        type="text"
                        value={campaignData.slides[activeSlideIndex].title}
                        onChange={(e) => updateActiveSlideText('title', e.target.value)}
                        className="w-full bg-[#080808] border border-white/10 rounded py-2 px-3 text-xs font-serif text-white focus:outline-none focus:border-[#D4AF37]/50"
                      />
                    </div>

                    {/* Subheading edit */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Supporting Copy Body</label>
                      <textarea 
                        value={campaignData.slides[activeSlideIndex].subheading}
                        onChange={(e) => updateActiveSlideText('subheading', e.target.value)}
                        className="w-full bg-[#080808] border border-white/10 rounded py-2 px-3 text-xs text-white/80 focus:outline-none focus:border-[#D4AF37]/50 min-h-[75px] leading-relaxed font-sans"
                      />
                    </div>

                    {/* Top Center Logo Upload Box */}
                    <div className="space-y-2 pt-2 border-t border-white/10 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block font-bold">Top Center Logo (Slide 1)</label>
                        {customLogoImage && (
                          <span className="text-[8px] font-mono text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/10 px-1.5 py-0.5 rounded">Active Logo Image</span>
                        )}
                      </div>
                      
                      {customLogoImage ? (
                        <div className="flex items-center justify-between gap-3 bg-[#0c0c0c] p-2.5 rounded border border-[#d4af37]/20">
                          <div className="flex items-center gap-2 overflow-hidden">
                            <img src={customLogoImage} className="h-8 max-w-[120px] object-contain bg-neutral-900 px-1.5 py-1 rounded" alt="Logo preview" />
                            <span className="text-[8px] font-mono text-white/40 truncate">CustomLogo.png</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setCustomLogoImage(null);
                              setLogoType('text');
                              setSuccessMessage('Custom logo removed. Reverted to standard text wordmark.');
                            }}
                            className="text-red-400 hover:text-red-300 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 bg-red-950/20 border border-red-900/30 rounded transition-all cursor-pointer"
                          >
                            Remove Logo
                          </button>
                        </div>
                      ) : (
                        <div 
                          onClick={triggerLogoFileSelect}
                          className="h-16 border border-dashed border-white/15 hover:border-[#D4AF37]/30 bg-[#080808] hover:bg-neutral-900/40 rounded flex flex-col items-center justify-center space-y-0.5 cursor-pointer transition-all p-2 text-center"
                        >
                          <span className="text-[10px] font-semibold text-white/80">Upload Custom Logo (PNG / SVG)</span>
                          <span className="text-[8px] font-mono text-white/30 lowercase">Will display in the top center of Slide 1</span>
                        </div>
                      )}
                    </div>

                    {/* Layout selector suggestion overrides */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Slide Layout Preset</label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: 'top-center-details', name: 'Intro Info-Box' },
                          { id: 'split-photo', name: 'Editorial Split' },
                          { id: 'center-bottle', name: 'Center Spotlight' },
                          { id: 'monolithic-title', name: 'Typography Bold' },
                          { id: 'quote-editorial', name: 'Classic Quote' },
                          { id: 'cta-signature', name: 'Brand CTA' },
                          { id: 'photo-feature-6', name: 'mirAge Duo' },
                          { id: 'photo-feature-7', name: 'shadow Duo' },
                          { id: 'cta-final-8', name: 'Final End CTA' }
                        ].map((lay) => (
                          <button
                            key={lay.id}
                            id={`layout-btn-${lay.id}`}
                            onClick={() => updateActiveSlideLayout(lay.id)}
                            className={`py-1.5 px-3 text-[10px] font-mono text-left border rounded transition-all uppercase truncate cursor-pointer ${
                              campaignData.slides[activeSlideIndex].layout === lay.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                                : 'border-white/10 text-white/50 hover:border-white/30'
                            }`}
                          >
                            {lay.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* PAGE 2: BRAND LOGO STUDIO & CHROMATICS */}
                {activeTab === 'logo' && (
                  <div className="space-y-4 animate-fade-in" id="panel-page-logo">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                      <Palette className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">2. Logo & Backdrop Studio</span>
                    </div>

                    {/* Choose Logo Type */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Branding Header Type</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setLogoType('text')}
                          className={`py-2 px-3 text-[10px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                            logoType === 'text'
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                              : 'border-white/10 text-white/40 hover:border-white/30'
                          }`}
                        >
                          Text Tagline
                        </button>
                        <button
                          type="button"
                          onClick={() => setLogoType('image')}
                          className={`py-2 px-3 text-[10px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                            logoType === 'image'
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                              : 'border-white/10 text-white/40 hover:border-white/30'
                          }`}
                        >
                          Branded Logo Image
                        </button>
                      </div>
                    </div>

                    {logoType === 'image' && (
                      <div className="space-y-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                        <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Upload Brand Logo (PNG / SVG)</span>
                        
                        {customLogoImage ? (
                          <div className="flex items-center justify-between gap-3 bg-black/40 p-2 rounded border border-[#d4af37]/20 animate-fade-in">
                            <div className="flex items-center gap-2 overflow-hidden">
                              <img src={customLogoImage} className="h-8 max-w-[120px] object-contain bg-neutral-900 px-1.5 py-1 rounded" alt="Logo preview" />
                              <span className="text-[8px] font-mono text-white/40 truncate">BrandedLogo.png</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setCustomLogoImage(null);
                                setLogoType('text');
                                setSuccessMessage('Custom brand logo deleted.');
                              }}
                              className="text-red-400/80 hover:text-red-300 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 bg-red-950/25 border border-red-900/10 hover:bg-red-950/40 rounded transition-all cursor-pointer"
                            >
                              Reset
                            </button>
                          </div>
                        ) : (
                          <div 
                            onClick={triggerLogoFileSelect}
                            className="h-20 border border-dashed border-white/15 hover:border-[#D4AF37]/30 bg-neutral-950 hover:bg-neutral-900/50 rounded flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all p-3"
                          >
                            <ImageIcon className="w-5 h-5 text-[#D4AF37] opacity-65" />
                            <span className="text-[9px] font-mono uppercase tracking-wider text-white/40">Select Logo Image File</span>
                            <span className="text-[8px] font-sans text-neutral-500 text-center">Supports transparent PNG grids or SVG files</span>
                          </div>
                        )}
                        <input 
                          type="file"
                          ref={logoFileInputRef}
                          onChange={handleLogoFileInput}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>
                    )}

                    {/* Logo alignment selector */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Logo Horizontal Alignment</label>
                      <div className="grid grid-cols-4 gap-1">
                        {[
                          { id: 'default', label: 'Layout' },
                          { id: 'left', label: 'Left' },
                          { id: 'center', label: 'Center' },
                          { id: 'right', label: 'Right' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setLogoAlignment(item.id);
                              setSuccessMessage(`Logo placed: ${item.label}`);
                            }}
                            className={`py-1 text-[9px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                              logoAlignment === item.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                : 'border-white/5 text-white/35 hover:border-white/20'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Logo Margin Top vertically */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Logo Margin Top (Anchor Y)</span>
                        <span className="text-[#D4AF37] font-bold">{logoMarginTop}px</span>
                      </div>
                      <input 
                        type="range"
                        min="60"
                        max="220"
                        step="5"
                        value={logoMarginTop}
                        onChange={(e) => setLogoMarginTop(parseInt(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Logo letter spacing or Scale */}
                    {logoType === 'text' ? (
                      <>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                            <span>Tagline Letter Spacing</span>
                            <span className="text-[#D4AF37] font-bold">{logoLetterSpacing}px</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="24"
                            step="1"
                            value={logoLetterSpacing}
                            onChange={(e) => setLogoLetterSpacing(parseInt(e.target.value))}
                            className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                            <span>Font Sizing (Pixels)</span>
                            <span className="text-[#D4AF37] font-bold">{logoFontSize}px</span>
                          </div>
                          <input 
                            type="range"
                            min="12"
                            max="40"
                            step="1"
                            value={logoFontSize}
                            onChange={(e) => setLogoFontSize(parseInt(e.target.value))}
                            className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                          <span>Branded Logo Image Zoom Scale</span>
                          <span className="text-[#D4AF37] font-bold">{Math.round(logoScale * 100)}%</span>
                        </div>
                        <input 
                          type="range"
                          min="0.4"
                          max="2.2"
                          step="0.05"
                          value={logoScale}
                          onChange={(e) => setLogoScale(parseFloat(e.target.value))}
                          className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    )}

                    {/* Campaign olfactive backdrop context */}
                    <div className="p-3 rounded bg-[#D4AF37]/5 border border-[#D4AF37]/15 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider block font-bold leading-none">Vibe Profile Chromatism</span>
                        <p className="text-[9.5px] text-[#D4AF37]/80 font-sans leading-relaxed">
                          Theme is <span className="font-serif italic font-bold">{brandIdentity.theme}</span> capsule. Gradients and ambient photic filters are auto-calibrated using olfactive hex hues.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* PAGE 3: TYPOGRAPHY ENGINE */}
                {activeTab === 'heading' && (
                  <div className="space-y-4 animate-fade-in" id="panel-page-heading">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                      <FileText className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">3. Advanced Typography Studio</span>
                    </div>

                    {/* Headline Family Font Face Choice */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Headline Serif Family</label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: 'Playfair Display', label: 'Playfair Display' },
                          { id: 'Cinzel', label: 'Cinzel Roman' },
                          { id: 'Cormorant Garamond', label: 'Cormorant Gar.' },
                          { id: 'Bodoni Moda', label: 'Bodoni Moda' },
                          { id: 'Montserrat', label: 'Modern Sans' }
                        ].map((fontItem) => (
                          <button
                            key={fontItem.id}
                            type="button"
                            onClick={() => {
                              setSelectedFontSerif(fontItem.id);
                              setSuccessMessage(`Typography updated to ${fontItem.id}`);
                            }}
                            className={`py-2 px-2 text-left border rounded transition-all truncate cursor-pointer ${
                              selectedFontSerif === fontItem.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                                : 'border-white/5 text-white/40 hover:border-white/10'
                            }`}
                          >
                            <span 
                              style={{ 
                                fontFamily: fontItem.id === 'Playfair Display' ? 'Playfair Display' : 
                                             fontItem.id === 'Cinzel' ? 'Cinzel' : 
                                             fontItem.id === 'Cormorant Garamond' ? 'Cormorant Garamond' : 
                                             fontItem.id === 'Bodoni Moda' ? 'Bodoni Moda' : 'Montserrat'
                              }}
                              className="text-xs block"
                            >
                              {fontItem.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Heading Text Alignment Overrides */}
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Headline Text Alignment</label>
                      <div className="grid grid-cols-4 gap-1">
                        {[
                          { id: 'default', label: 'Layout' },
                          { id: 'left', label: 'Left' },
                          { id: 'center', label: 'Center' },
                          { id: 'right', label: 'Right' },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setHeadingAlignment(item.id);
                              setSuccessMessage(`Heading aligned ${item.label}`);
                            }}
                            className={`py-1 text-[9px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                              headingAlignment === item.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                : 'border-white/5 text-white/35 hover:border-white/20'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Headline Font Sizing slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Headline Font Size</span>
                        <span className="text-[#D4AF37] font-bold">{headingFontSize}px</span>
                      </div>
                      <input 
                        type="range"
                        min="32"
                        max="92"
                        step="1"
                        value={headingFontSize}
                        onChange={(e) => setHeadingFontSize(parseFloat(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Supporting Description/Subheading Font Sizing slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Description Font Size</span>
                        <span className="text-[#D4AF37] font-bold">{subheadingFontSize}px</span>
                      </div>
                      <input 
                        type="range"
                        min="16"
                        max="42"
                        step="1"
                        value={subheadingFontSize}
                        onChange={(e) => setSubheadingFontSize(parseInt(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Headline Leading (Line Height) slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Line Height / Leading</span>
                        <span className="text-[#D4AF37] font-bold">{headingLineHeight}px</span>
                      </div>
                      <input 
                        type="range"
                        min="40"
                        max="110"
                        step="1"
                        value={headingLineHeight}
                        onChange={(e) => setHeadingLineHeight(parseFloat(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Heading Margin Bottom spacing below title */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Supporting Space Margin Below</span>
                        <span className="text-[#D4AF37] font-bold">{headingMarginBottom}px</span>
                      </div>
                      <input 
                        type="range"
                        min="10"
                        max="125"
                        step="1"
                        value={headingMarginBottom}
                        onChange={(e) => setHeadingMarginBottom(parseInt(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* SPATIAL CUSTOMIZATION & POSITIONING offsets */}
                    <div className="space-y-3.5 pt-3 border-t border-white/5">
                      <span className="text-[10px] font-mono text-white tracking-widest uppercase block font-bold">
                        Vibe Layout Offsets & Space Optimization
                      </span>

                      {/* Title Tracking (Letter Spacing) */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                          <span>Title Letter Tracking</span>
                          <span className="text-[#D4AF37] font-bold">{sTitleLetterSpacing}px</span>
                        </div>
                        <input 
                          type="range"
                          min="-4"
                          max="24"
                          step="0.5"
                          value={sTitleLetterSpacing}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setTitleLetterSpacing(val);
                            updateActiveSlideField('titleLetterSpacing', val);
                          }}
                          className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Horizontal Offset Shift X */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                          <span>Horizontal Offset (Shift X)</span>
                          <span className="text-[#D4AF37] font-bold">{sTextXOffset > 0 ? `+${sTextXOffset}` : sTextXOffset}px</span>
                        </div>
                        <input 
                          type="range"
                          min="-160"
                          max="160"
                          step="1"
                          value={sTextXOffset}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setTextXOffset(val);
                            updateActiveSlideField('textXOffset', val);
                          }}
                          className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Vertical Offset Shift Y */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                          <span>Vertical Offset (Shift Y)</span>
                          <span className="text-[#D4AF37] font-bold">{sTextYOffset > 0 ? `+${sTextYOffset}` : sTextYOffset}px</span>
                        </div>
                        <input 
                          type="range"
                          min="-240"
                          max="240"
                          step="1"
                          value={sTextYOffset}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setTextYOffset(val);
                            updateActiveSlideField('textYOffset', val);
                          }}
                          className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* MOTION ENTRANCE CHOREOGRAPHY CONTROL PANEL */}
                    <div className="space-y-3.5 pt-3 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-white tracking-widest uppercase block font-bold">
                          Premium Entrance Motion
                        </span>
                        {sMotionType !== 'none' && (
                          <span className="text-[8px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-1.5 py-0.5 rounded uppercase">Active</span>
                        )}
                      </div>

                      <div className="grid grid-cols-4 gap-1">
                        {[
                          { id: 'fade-up', label: 'Fade Up' },
                          { id: 'scale', label: 'Scale In' },
                          { id: 'slide-side', label: 'Lateral' },
                          { id: 'none', label: 'Static' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setMotionType(m.id);
                              updateActiveSlideField('motionType', m.id);
                              setSuccessMessage(`Entrance motion set to ${m.label}`);
                            }}
                            className={`py-1.5 text-[8.5px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                              sMotionType === m.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold'
                                : 'border-white/5 text-white/35 hover:border-white/20'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>

                      {sMotionType !== 'none' && (
                        <div className="grid grid-cols-2 gap-3.5 pt-1">
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase tracking-widest">
                              <span>Duration</span>
                              <span className="text-white/60 font-bold">{sMotionDuration}s</span>
                            </div>
                            <input 
                              type="range"
                              min="0.2"
                              max="1.5"
                              step="0.05"
                              value={sMotionDuration}
                              onChange={(e) => {
                                const val = parseFloat(e.target.value);
                                setMotionDuration(val);
                                updateActiveSlideField('motionDuration', val);
                              }}
                              className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase tracking-widest">
                              <span>Path Depth</span>
                              <span className="text-white/60 font-bold">{sMotionOffset}px</span>
                            </div>
                            <input 
                              type="range"
                              min="0"
                              max="85"
                              step="5"
                              value={sMotionOffset}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                setMotionOffset(val);
                                updateActiveSlideField('motionOffset', val);
                              }}
                              className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* PAGE 4: BOTTLE STUDIO & DIRECT PHOTO FX */}
                {activeTab === 'bottle' && (
                  <div className="space-y-4 animate-fade-in" id="panel-page-bottle">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                      <Sliders className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">4. Scent Glass Calibration Lab</span>
                    </div>

                    {/* SLIDE-SPECIFIC CUSTOM BOTTLE OVERRIDE CONTAINER */}
                    <div className="border border-[#D4AF37]/35 bg-[#D4AF37]/5 rounded-lg p-3 space-y-3">
                      <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-2">
                        <div className="flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span className="text-[10px] font-mono text-white tracking-wider uppercase font-bold">
                            Slide 0{activeSlideIndex + 1} Override
                          </span>
                        </div>
                        {campaignData.slides[activeSlideIndex].customBottleImage && (
                          <button
                            type="button"
                            onClick={() => {
                              updateActiveSlideField('customBottleImage', null);
                              updateActiveSlideField('bottleType', undefined);
                              updateActiveSlideField('bottleSize', undefined);
                              updateActiveSlideField('bottlePosition', undefined);
                              updateActiveSlideField('bottleXOffset', undefined);
                              updateActiveSlideField('bottleYOffset', undefined);
                              setSuccessMessage(`Slide 0${activeSlideIndex + 1} custom bottle cleared.`);
                            }}
                            className="text-[8px] font-mono text-[#D4AF37] hover:underline cursor-pointer"
                          >
                            Reset Custom Override
                          </button>
                        )}
                      </div>

                      {/* Info & upload block */}
                      <div className="space-y-2">
                        <span className="text-[8px] font-sans text-white/50 block leading-normal">
                          {activeSlideIndex === 5 || activeSlideIndex === 6 
                            ? "✨ Slide 6 & 7 Focal Point: Perfect for uploading your own custom bottle image with transparent backgrounds from your computer."
                            : "Upload a custom bottle image to override this slide's default glass bottle visual."
                          }
                        </span>

                        {campaignData.slides[activeSlideIndex].customBottleImage ? (
                          <div className="space-y-3 bg-black/40 border border-white/5 rounded p-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-mono text-[#D4AF37] uppercase tracking-wider">Custom Bottle Loaded</span>
                              <button
                                type="button"
                                onClick={triggerSlideBottleFileSelect}
                                className="text-[8px] font-mono text-white/50 hover:text-white underline cursor-pointer"
                              >
                                Replace Image
                              </button>
                            </div>
                            <div className="h-16 flex items-center justify-center bg-zinc-950/80 rounded border border-white/5 p-1">
                              <img 
                                src={campaignData.slides[activeSlideIndex].customBottleImage || ""} 
                                alt="Override Preview" 
                                className="h-full object-contain pointer-events-none"
                              />
                            </div>
                          </div>
                        ) : (
                          <div 
                            onClick={triggerSlideBottleFileSelect}
                            className="border border-dashed border-white/10 hover:border-[#D4AF37]/50 rounded-md bg-black/30 hover:bg-neutral-900/50 p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-1"
                          >
                            <Upload className="w-5 h-5 text-[#D4AF37] opacity-75" />
                            <span className="text-[9px] font-mono uppercase tracking-wider text-white">Upload Custom Bottle</span>
                            <span className="text-[8px] text-white/40">Transparency supported PNG recommended</span>
                          </div>
                        )}
                        <input 
                          type="file"
                          ref={slideBottleFileInputRef}
                          onChange={handleSlideBottleFileInput}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>

                      {/* Customization controls for this active slide whether custom or default if overridden */}
                      <div className="space-y-3 pt-1 border-t border-[#D4AF37]/10">
                        {/* Alignment (Center, Left, Right, Hidden) */}
                        <div className="space-y-1">
                          <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block font-bold">Rescale & Horizontal Alignment</label>
                          <div className="grid grid-cols-4 gap-1">
                            {[
                              { id: 'left', label: 'Left' },
                              { id: 'center', label: 'Center' },
                              { id: 'right', label: 'Right' },
                              { id: 'none', label: 'Hidden/Hide' }
                            ].map((pos) => {
                              const activePos = campaignData.slides[activeSlideIndex].bottlePosition !== undefined 
                                ? campaignData.slides[activeSlideIndex].bottlePosition 
                                : bottlePosition;
                              return (
                                <button
                                  key={pos.id}
                                  type="button"
                                  onClick={() => {
                                    updateActiveSlideField('bottlePosition', pos.id);
                                    setSuccessMessage(`Slide 0${activeSlideIndex + 1} bottle alignment: ${pos.label}`);
                                  }}
                                  className={`py-1 px-1 text-[8px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                                    activePos === pos.id || (pos.id === 'center' && activePos !== 'left' && activePos !== 'right' && activePos !== 'none')
                                      ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-white font-bold'
                                      : 'border-white/5 text-white/40 hover:border-white/15'
                                  }`}
                                >
                                  {pos.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Slide specific resize (Size) control */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase tracking-widest">
                            <span>Resize (Scale)</span>
                            <span className="text-[#D4AF37] font-bold">
                              {Math.round((campaignData.slides[activeSlideIndex].bottleSize !== undefined ? campaignData.slides[activeSlideIndex].bottleSize : bottleSize) * 100)}%
                            </span>
                          </div>
                          <input 
                            type="range"
                            min="0.4"
                            max="1.8"
                            step="0.05"
                            value={campaignData.slides[activeSlideIndex].bottleSize !== undefined ? campaignData.slides[activeSlideIndex].bottleSize : bottleSize}
                            onChange={(e) => {
                              updateActiveSlideField('bottleSize', parseFloat(e.target.value));
                            }}
                            className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        {/* Slide specific Offset X & Y */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase tracking-widest">
                              <span>Shift X (H)</span>
                              <span className="text-[#D4AF37]">
                                {(campaignData.slides[activeSlideIndex].bottleXOffset !== undefined ? campaignData.slides[activeSlideIndex].bottleXOffset : bottleXOffset)}px
                              </span>
                            </div>
                            <input 
                              type="range"
                              min="-200"
                              max="200"
                              step="5"
                              value={campaignData.slides[activeSlideIndex].bottleXOffset !== undefined ? campaignData.slides[activeSlideIndex].bottleXOffset : bottleXOffset}
                              onChange={(e) => {
                                updateActiveSlideField('bottleXOffset', parseInt(e.target.value));
                              }}
                              className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase tracking-widest">
                              <span>Shift Y (V)</span>
                              <span className="text-[#D4AF37]">
                                {(campaignData.slides[activeSlideIndex].bottleYOffset !== undefined ? campaignData.slides[activeSlideIndex].bottleYOffset : bottleYOffset)}px
                              </span>
                            </div>
                            <input 
                              type="range"
                              min="-250"
                              max="250"
                              step="5"
                              value={campaignData.slides[activeSlideIndex].bottleYOffset !== undefined ? campaignData.slides[activeSlideIndex].bottleYOffset : bottleYOffset}
                              onChange={(e) => {
                                updateActiveSlideField('bottleYOffset', parseInt(e.target.value));
                              }}
                              className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-[8px] text-white/40 font-mono tracking-widest uppercase border-t border-white/5 pt-3">
                      Global Fallback Calibration
                    </div>

                    {/* Bottle Dimensions (Zoom) */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Manual Bottle Zoom Size</span>
                        <span className="text-[#D4AF37] font-bold">{Math.round(bottleSize * 100)}%</span>
                      </div>
                      <input 
                        type="range"
                        min="0.4"
                        max="1.8"
                        step="0.05"
                        value={bottleSize}
                        onChange={(e) => setBottleSize(parseFloat(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Bottle Shift Y offset (Up/Down) */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Vertical Position Shift (Y-Axis)</span>
                        <span className="text-[#D4AF37] font-bold">{bottleYOffset > 0 ? `+${bottleYOffset}` : bottleYOffset}px</span>
                      </div>
                      <input 
                        type="range"
                        min="-250"
                        max="250"
                        step="5"
                        value={bottleYOffset}
                        onChange={(e) => setBottleYOffset(parseInt(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Bottle Shift X offset (Left/Right) */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        <span>Horizontal Position Shift (X-Axis)</span>
                        <span className="text-[#D4AF37] font-bold">{bottleXOffset > 0 ? `+${bottleXOffset}` : bottleXOffset}px</span>
                      </div>
                      <input 
                        type="range"
                        min="-200"
                        max="200"
                        step="5"
                        value={bottleXOffset}
                        onChange={(e) => setBottleXOffset(parseInt(e.target.value))}
                        className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Aesthetic Effects toggle buttons */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Studio Photography FX</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowAmbientGlow(!showAmbientGlow);
                            setSuccessMessage(`Ambient Glow toggled: ${!showAmbientGlow ? 'ON' : 'OFF'}`);
                          }}
                          className={`py-2 px-3 text-[10px] font-mono rounded text-center border uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            showAmbientGlow
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                              : 'border-white/10 text-white/35 hover:border-white/30'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${showAmbientGlow ? 'bg-[#D4AF37]' : 'bg-transparent border border-white/40'}`} />
                          <span>Ambient Glow</span>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => {
                            setShowDropShadow(!showDropShadow);
                            setSuccessMessage(`Drop Shadow toggled: ${!showDropShadow ? 'ON' : 'OFF'}`);
                          }}
                          className={`py-2 px-3 text-[10px] font-mono rounded text-center border uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            showDropShadow
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                              : 'border-white/10 text-white/35 hover:border-white/30'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${showDropShadow ? 'bg-[#D4AF37]' : 'bg-transparent border border-white/40'}`} />
                          <span>Drop Shadow</span>
                        </button>
                      </div>
                    </div>

                    {/* Visibility & Reset Actions block */}
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Visibility & Calibration</label>
                      <div className="grid grid-cols-2 gap-2">
                        {/* Visibility toggler */}
                        {[
                          { id: 'center', name: 'Visible' },
                          { id: 'none', name: 'Hidden' }
                        ].map((pos) => (
                          <button
                            key={pos.id}
                            id={`silhouette-btn-${pos.id}`}
                            type="button"
                            onClick={() => {
                              setBottlePosition(pos.id);
                              setSuccessMessage(`Bottle state: ${pos.name}`);
                            }}
                            className={`py-2 px-3 text-[10px] font-mono rounded text-center border uppercase transition-all cursor-pointer ${
                              bottlePosition === pos.id || (pos.id === 'center' && bottlePosition !== 'none')
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold shadow-[0_0_10px_rgba(212,175,55,0.05)]'
                                : 'border-white/10 text-white/50 hover:border-white/30'
                            }`}
                          >
                            {pos.name}
                          </button>
                        ))}
                      </div>

                      {/* Calibration Reset button */}
                      <button
                        type="button"
                        onClick={() => {
                          setBottleSize(1.0);
                          setBottleXOffset(0);
                          setBottleYOffset(0);
                          setShowAmbientGlow(true);
                          setShowDropShadow(true);
                          setBottlePosition('center');
                          setSuccessMessage('Layout parameters calibrated back to Dior standards.');
                        }}
                        className="w-full mt-2 py-2.5 px-3 border border-white/5 hover:border-[#D4AF37]/30 text-white/50 hover:text-white bg-white/[0.01] hover:bg-white/[0.04] transition-all rounded text-[9px] font-mono uppercase tracking-widest text-center cursor-pointer"
                      >
                        Reset Layout Settings
                      </button>
                    </div>
                  </div>
                )}

              </div>
              
            </div>
          )}

          {/* INSTAGRAM ORGANIC CAPTION ARCHIVE BOX */}
          {!isGenerating && !isAnalyzing && (
            <div id="caption-locker" className="border border-white/10 rounded bg-[#080808] p-5 space-y-3 relative overflow-hidden">
              <div 
                className="absolute top-0 right-0 w-32 h-32 blur-2xl opacity-5 rounded-bl-full pointer-events-none" 
                style={{ backgroundColor: brandIdentity.accentColor }}
              />
              
              <div className="flex items-center justify-between z-10 relative">
                <h3 className="font-serif text-sm tracking-wide text-[#F5F5F5] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instagram Campaign Caption & Hashtags</span>
                </h3>
                <button
                  onClick={copyCaptionToClipboard}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 rounded text-[#D4AF37] hover:bg-white/10 transition-all text-[9px] font-mono uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                >
                  {copiedCaption ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCaption ? 'Copied' : 'Copy Text'}</span>
                </button>
              </div>

              <div className="max-h-[140px] overflow-y-auto pr-2 z-10 relative">
                <p className="text-xs text-white/50 font-sans leading-relaxed whitespace-pre-wrap select-text">
                  {campaignData.caption}
                </p>
              </div>
            </div>
          )}

        </section>

      </main>

      {/* FOOTER CREDIT LABELS */}
      <footer id="studio-footer" className="h-12 border-t border-white/10 bg-[#050505] px-8 flex items-center justify-between text-[9px] uppercase tracking-widest text-[#F5F5F5]/30">
        <div>
          <span>Numyst Perfume Campaign AI Generator Studio © 2026</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">Crafted with <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" /> for Numyst</span>
          <span className="text-white/10">|</span>
          <span className="text-[#D4AF37]">Premium Luxury Standards</span>
        </div>
      </footer>

    </div>
  );
}
