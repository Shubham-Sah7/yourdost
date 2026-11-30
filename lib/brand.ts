/**
 * Official YourDOST Design System Tokens
 * Primary color matched to the YourDOST brand logo mark (#FBD243) paired with dark charcoal ink (#1E1C28).
 */
export const YD = {
  // Primary Logo Yellow & Accessible Ink Pairings
  primary: "#FBD243",
  primaryHover: "#F4C522",
  primaryInk: "#1E1C28",
  primaryTint: "#FEF6D8",
  primaryTintActive: "#FCEBA4",
  primaryBorder: "#EED06B",
  primaryText: "#7C5600",

  // Supporting Brand Purple & Secondary Accents
  purple: "#52286F",
  purpleDark: "#2E1542",
  purpleMid: "#6D448E",
  yellow: "#FBD243",
  orange: "#EE8226",

  // Warm Off-White & Clean Card Surfaces
  white: "#FFFFFF",
  offWhite: "#FAF9F6",
  stageBg: "#F1EEF6",

  // Solid Pastel Supporting Surfaces (Tonal Separation, Zero Gradients)
  lavender: "#F1E9FA",
  lavenderActive: "#E7DAF8",
  lavenderBorder: "#DDD0F0",
  lavenderFill: "#DDD0EE",

  blue: "#EAF2FC",
  blueBorder: "#D7E5F8",
  blueFill: "#D4E4FA",

  mint: "#E8F6EE",
  mintBorder: "#CFEAD9",
  mintFill: "#CBEAD9",
  mintAccent: "#25855A",
  mintText: "#1C6B48",

  yellowPastel: "#FDF4DD",
  yellowBorder: "#F3E1B2",
  yellowFill: "#FCEBA4",
  yellowText: "#7C5600",

  orangePastel: "#FDF0E4",
  orangeBorder: "#F4DBBF",
  orangeFill: "#FADAC0",
  orangeText: "#94450C",

  pink: "#FBEBF2",
  pinkBorder: "#F1D4E1",
  pinkFill: "#F6CFE0",

  // Accessible Charcoal Typography & Subtle Warm Borders
  charcoal: "#1E1C28",
  charcoalMuted: "#524F61",
  charcoalSubtle: "#686478",
  border: "#E8E5EE",
  surfaceSubtle: "#F4F2F8",
} as const

export const YD_RADIUS = {
  feature: 18,
  sheet: 20,
  card: 14,
  control: 12,
} as const

export const YD_SPACE = {
  pageX: 16,
  sectionGap: 20,
  gridGap: 12,
  cardPad: 16,
  featurePad: 20,
} as const
