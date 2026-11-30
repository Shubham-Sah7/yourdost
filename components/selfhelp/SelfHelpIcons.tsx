import React from "react"

interface IconProps {
  size?: number
  className?: string
}

const INK = "#14121C"
const YD_YELLOW = "#FBD243"
const YD_LAVENDER = "#D6C2F5"
const YD_MINT = "#B8E6CD"
const YD_BLUE = "#BED9FA"
const YD_PINK = "#F6C8DC"

/**
 * Logo-Matched Offset-Color + Bold Black-Ink Icon Family for YourDOST Self Help
 */

export function MeditationLotusIcon({ size = 34, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Offset yellow & lavender lotus fills */}
      <path
        d="M19.8 8.8C23.2 13 24.6 17.2 24.6 21C24.6 24.8 22.3 27.6 19.8 28.6C17.3 27.6 15 24.8 15 21C15 17.2 16.4 13 19.8 8.8Z"
        fill={YD_YELLOW}
      />
      <path
        d="M13.5 16C9.5 15.8 7.5 19.2 8.8 24C11 27.2 14.8 28.8 19.2 29"
        fill={YD_LAVENDER}
      />
      {/* Crisp black ink lotus strokes */}
      <path
        d="M18 7.2C21.4 11.4 22.8 15.6 22.8 19.4C22.8 23.2 20.5 26 18 27C15.5 26 13.2 23.2 13.2 19.4C13.2 15.6 14.6 11.4 18 7.2Z"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M13.2 14.5C9.2 14.3 7.2 17.6 8.5 22.4C10.6 25.5 14 27 18 27"
        stroke={INK}
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.8 14.5C26.8 14.3 28.8 17.6 27.5 22.4C25.4 25.5 22 27 18 27"
        stroke={INK}
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11 29.8H25" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BreathingWaveIcon({ size = 34, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Offset mint & yellow breath accents */}
      <circle cx="24" cy="11.5" r="4.5" fill={YD_MINT} />
      <rect x="6.5" y="16.5" width="21" height="5.5" rx="2.75" fill={YD_YELLOW} />
      {/* Bold black ink spiral-breath wave */}
      <path
        d="M6 13.8H21.8C24.4 13.8 26.4 12 26.4 9.6C26.4 7.3 24.6 5.6 22.2 5.6C20.2 5.6 18.7 6.8 18.2 8.6"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M5 18.5H24.6C27.2 18.5 29.2 20.4 29.2 22.8C29.2 25.2 27.3 27 24.9 27C23 27 21.5 25.8 21 24"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M7.5 23.6H16.5" stroke={INK} strokeWidth="2.15" strokeLinecap="round" />
      <circle cx="16.8" cy="23.6" r="1.4" fill={INK} />
    </svg>
  )
}

export function SleepMoonIcon({ size = 34, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Offset sky-blue moon */}
      <path
        d="M25.2 23.5C20.3 23.5 16.4 19.6 16.4 14.7C16.4 12.4 17.3 10.3 18.6 8.8C13.2 9.4 9 14 9 19.5C9 25.4 13.8 30.2 19.7 30.2C24.3 30.2 28.2 27.3 29.7 23.2C28.2 23.4 26.7 23.5 25.2 23.5Z"
        fill={YD_BLUE}
      />
      {/* Bold black ink moon */}
      <path
        d="M23 21.8C18.1 21.8 14.2 17.9 14.2 13C14.2 10.7 15.1 8.6 16.4 7.1C11 7.7 6.8 12.3 6.8 17.8C6.8 23.7 11.6 28.5 17.5 28.5C22.1 28.5 26 25.6 27.5 21.5C26 21.7 24.5 21.8 23 21.8Z"
        stroke={INK}
        strokeWidth="2.15"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function JournalingPadIcon({ size = 34, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Offset pink pad & yellow pencil */}
      <rect x="9" y="8" width="18" height="22.5" rx="3.5" fill={YD_PINK} />
      <path d="M21 24.5L28.8 14.8L32.2 17.5L24.4 27.2Z" fill={YD_YELLOW} />
      {/* Bold black ink outline */}
      <rect x="6.5" y="6" width="18" height="22.5" rx="3.5" stroke={INK} strokeWidth="2.1" />
      <path d="M10.8 12.2H19.8M10.8 16.8H18.5M10.8 21.4H16.2" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
      <path
        d="M19.8 23.8L27.4 14.3C28.2 13.3 29.6 13.1 30.6 13.9C31.6 14.7 31.7 16.1 30.9 17.1L23.3 26.6L19.1 27.8L19.8 23.8Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ResourceLibraryIcon({ size = 36, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 38" fill="none" className={className} aria-hidden="true">
      {/* Offset lavender & yellow book blocks */}
      <rect x="9.5" y="24.8" width="22.5" height="6.8" rx="2.2" fill={YD_LAVENDER} />
      <rect x="9.5" y="9" width="21.5" height="6.8" rx="2.2" fill={YD_YELLOW} />
      {/* Crisp stacked ink books */}
      <rect x="6.5" y="23" width="22.5" height="6.8" rx="2.2" stroke={INK} strokeWidth="2.05" />
      <rect x="8" y="15.2" width="22.5" height="6.8" rx="2.2" stroke={INK} strokeWidth="2.05" />
      <rect x="6.5" y="7.5" width="21.5" height="6.8" rx="2.2" stroke={INK} strokeWidth="2.05" />
      <path d="M21 7.5V13.8L23 12.1L25 13.8V7.5" fill={YD_YELLOW} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}
