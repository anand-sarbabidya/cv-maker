export type FontWeightOption = "normal" | "500" | "600" | "700";
export type FontStyleOption = "normal" | "italic";

export type CvTypography = {
  fontId: string;
  fontSizePt: number;
  fontWeight: FontWeightOption;
  fontStyle: FontStyleOption;
  headingWeight: FontWeightOption;
};

export type CvFontOption = {
  id: string;
  name: string;
  category: "sans" | "serif" | "display";
  /** CSS family stack after the loaded face */
  family: string;
  /** Google Fonts CSS2 family query segment */
  google: string;
  weights: number[];
};

/** Modern CV-friendly Google Fonts */
export const CV_FONTS: CvFontOption[] = [
  {
    id: "manrope",
    name: "Manrope",
    category: "sans",
    family: "'Manrope', 'Segoe UI', sans-serif",
    google: "Manrope:wght@400;500;600;700",
    weights: [400, 500, 600, 700],
  },
  {
    id: "source-sans-3",
    name: "Source Sans 3",
    category: "sans",
    family: "'Source Sans 3', 'Segoe UI', sans-serif",
    google: "Source+Sans+3:wght@400;500;600;700",
    weights: [400, 500, 600, 700],
  },
  {
    id: "ibm-plex-sans",
    name: "IBM Plex Sans",
    category: "sans",
    family: "'IBM Plex Sans', 'Segoe UI', sans-serif",
    google: "IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500",
    weights: [400, 500, 600, 700],
  },
  {
    id: "dm-sans",
    name: "DM Sans",
    category: "sans",
    family: "'DM Sans', 'Segoe UI', sans-serif",
    google: "DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500",
    weights: [400, 500, 600, 700],
  },
  {
    id: "space-grotesk",
    name: "Space Grotesk",
    category: "sans",
    family: "'Space Grotesk', 'Segoe UI', sans-serif",
    google: "Space+Grotesk:wght@400;500;600;700",
    weights: [400, 500, 600, 700],
  },
  {
    id: "lora",
    name: "Lora",
    category: "serif",
    family: "'Lora', Georgia, serif",
    google: "Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500",
    weights: [400, 500, 600, 700],
  },
  {
    id: "libre-baskerville",
    name: "Libre Baskerville",
    category: "serif",
    family: "'Libre Baskerville', Georgia, serif",
    google: "Libre+Baskerville:ital,wght@0,400;0,700;1,400",
    weights: [400, 700],
  },
  {
    id: "source-serif-4",
    name: "Source Serif 4",
    category: "serif",
    family: "'Source Serif 4', Georgia, serif",
    google: "Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400",
    weights: [400, 600, 700],
  },
  {
    id: "cormorant-garamond",
    name: "Cormorant Garamond",
    category: "display",
    family: "'Cormorant Garamond', Georgia, serif",
    google: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600",
    weights: [400, 500, 600, 700],
  },
  {
    id: "fraunces",
    name: "Fraunces",
    category: "display",
    family: "'Fraunces', Georgia, serif",
    google: "Fraunces:ital,wght@0,400;0,500;0,600;0,700;1,400",
    weights: [400, 500, 600, 700],
  },
];

export const DEFAULT_TYPOGRAPHY: CvTypography = {
  fontId: "manrope",
  fontSizePt: 10.5,
  fontWeight: "normal",
  fontStyle: "normal",
  headingWeight: "700",
};

export function getCvFont(id: string): CvFontOption {
  return CV_FONTS.find((f) => f.id === id) ?? CV_FONTS[0];
}

export function googleFontsHref(fonts: CvFontOption[] = CV_FONTS): string {
  const families = fonts.map((f) => `family=${f.google}`).join("&");
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export const FONT_SIZE_OPTIONS = [9, 9.5, 10, 10.5, 11, 12, 13, 14] as const;

export const WEIGHT_OPTIONS: { id: FontWeightOption; label: string }[] = [
  { id: "normal", label: "Normal" },
  { id: "500", label: "Medium" },
  { id: "600", label: "Semibold" },
  { id: "700", label: "Bold" },
];
