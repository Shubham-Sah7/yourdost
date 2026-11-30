import React from "react"
import Image from "next/image"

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
const YD_PEACH = "#FCD6B5"

/* ───────── Official YourDOST Logo Mark + Wordmark ───────── */

export function YourDostLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <Image
        src="/images/yourdost/yd-logo-mark.png"
        width={159}
        height={180}
        alt=""
        priority
        style={{
          height: 30,
          width: "auto",
          display: "block",
          flexShrink: 0,
        }}
      />
      <Image
        src="/images/yourdost/yd-wordmark.png"
        width={260}
        height={49}
        alt="YourDOST"
        priority
        style={{
          height: 17.5,
          width: "auto",
          display: "block",
        }}
      />
    </div>
  )
}

/* ───────── Offset-Color + Bold-Ink Icon Family for Home & Journey ───────── */

export function DailyJournalIcon({ size = 30, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Offset yellow notebook fill */}
      <rect x="8.5" y="7.5" width="15.5" height="19.5" rx="2.5" fill={YD_YELLOW} />
      {/* Bold black ink outline */}
      <rect x="6" y="5.5" width="15.5" height="19.5" rx="2.5" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M9.8 5.5V25" stroke={INK} strokeWidth="1.8" />
      <path d="M12.5 11.5H18M12.5 15.5H16.5" stroke={INK} strokeWidth="1.75" strokeLinecap="round" />
      {/* Offset pen + ink stroke */}
      <path d="M19.8 18.8L26.5 12.1L28.5 14.1L21.8 20.8Z" fill={YD_PEACH} />
      <path
        d="M18.2 18.6L24.8 12C25.4 11.4 26.3 11.4 26.9 12C27.5 12.6 27.5 13.5 26.9 14.1L20.3 20.7L17.4 21.5L18.2 18.6Z"
        stroke={INK}
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GratitudeJournalIcon({ size = 30, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Offset lavender heart silhouette */}
      <path
        d="M17.5 25.6C17.5 25.6 9.2 20.3 9.2 14.6C9.2 11.8 11.3 9.7 13.9 9.7C15.5 9.7 16.8 10.6 17.5 11.8C18.2 10.6 19.5 9.7 21.1 9.7C23.7 9.7 25.8 11.8 25.8 14.6C25.8 20.3 17.5 25.6 17.5 25.6Z"
        fill={YD_LAVENDER}
      />
      {/* Bold black ink heart */}
      <path
        d="M15.4 24.4C15.4 24.4 7.1 19.1 7.1 13.4C7.1 10.6 9.2 8.5 11.8 8.5C13.4 8.5 14.7 9.4 15.4 10.6C16.1 9.4 17.4 8.5 19 8.5C21.6 8.5 23.7 10.6 23.7 13.4C23.7 19.1 15.4 24.4 15.4 24.4Z"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SelfReflectionIcon({ size = 30, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Offset mint & yellow botanical leaves */}
      <path d="M17.6 17.4C17.6 12.2 21.2 8.8 26.8 9.2C27.1 14.4 23.4 18 17.6 17.4Z" fill={YD_MINT} />
      <path d="M16.2 19.4C16.2 15 12.6 12 7.2 12.4C7 17 10.7 20.2 16.2 19.4Z" fill={YD_YELLOW} />
      {/* Bold black ink sprout */}
      <path d="M15.4 26.2V14.2" stroke={INK} strokeWidth="2.05" strokeLinecap="round" />
      <path
        d="M15.4 15.6C15.4 10.4 19 7 24.6 7.4C24.9 12.6 21.2 16.2 15.4 15.6Z"
        stroke={INK}
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 18C15.4 13.6 11.8 10.6 6.4 11C6.2 15.6 9.9 18.8 15.4 18Z"
        stroke={INK}
        strokeWidth="1.95"
        strokeLinejoin="round"
      />
      <path d="M11 26.2H19.8" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
    </svg>
  )
}

export function VentOutIcon({ size = 30, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Offset blue wind puddle + spiral dot */}
      <rect x="6.5" y="13.5" width="18" height="4.8" rx="2.4" fill={YD_BLUE} />
      <circle cx="24" cy="22" r="3.2" fill={YD_YELLOW} />
      {/* Expressive swirl-to-calm wind lines inspired by logo transition */}
      <path
        d="M6.5 12.6H19.4C21.5 12.6 23 11.1 23 9.3C23 7.5 21.5 6.2 19.8 6.2C18.3 6.2 17.2 7.1 16.8 8.4"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5.5 17H22.8C24.9 17 26.4 18.5 26.4 20.3C26.4 22.1 24.9 23.5 23.1 23.5C21.6 23.5 20.5 22.6 20.1 21.3"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M8 21.5H15.8" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
      <circle cx="16.2" cy="21.5" r="1.2" fill={INK} />
    </svg>
  )
}

/* ───────── Self-Help & Progress Duotone Icons ───────── */

export function AssessmentsIcon({ size = 28, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="8.8" y="8" width="17.5" height="20" rx="3" fill={YD_LAVENDER} />
      <rect x="13" y="5.5" width="7.5" height="3.8" rx="1.5" fill={YD_YELLOW} />
      <rect x="6.5" y="6.2" width="17.5" height="20" rx="3" stroke={INK} strokeWidth="2" />
      <rect x="11.2" y="4.2" width="8" height="3.8" rx="1.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.85" />
      <path d="M10.5 14.5L12.5 16.5L15.8 13" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.8 14.8H20.8M10.5 20.5H20.8" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
    </svg>
  )
}

export function MindGymIcon({ size = 28, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Offset yellow mental calm silhouette */}
      <circle cx="17.5" cy="17.5" r="8.2" fill={YD_YELLOW} />
      {/* Left/Right balanced brain outline + spiral motif */}
      <path
        d="M15.4 8.2C12.6 8.2 10.8 9.8 10.4 11.9C8.4 12.3 7 14.1 7 16.2C7 18.4 8.4 20.1 10.4 20.5C10.8 22.5 12.8 23.7 15.2 23.7V8.2H15.4Z"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 8.2C18.2 8.2 20 9.8 20.4 11.9C22.4 12.3 23.8 14.1 23.8 16.2C23.8 18.4 22.4 20.1 20.4 20.5C20 22.5 18 23.7 15.6 23.7V8.2H15.4Z"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M11.6 15.4C12.3 14.8 13 15.8 12.3 16.4" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M19.2 15.4C18.5 14.8 17.8 15.8 18.5 16.4" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function ArticlesVideosIcon({ size = 28, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="9" width="21.5" height="16.5" rx="3.5" fill={YD_LAVENDER} />
      <rect x="4.8" y="7" width="21.5" height="16.5" rx="3.5" stroke={INK} strokeWidth="2" />
      <path d="M13.6 12.2L19.4 15.3L13.6 18.4V12.2Z" fill={YD_YELLOW} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function HabitTrackerIcon({ size = 28, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16.8" cy="18.2" r="9.2" fill={YD_BLUE} />
      <circle cx="14.8" cy="16.8" r="9.2" stroke={INK} strokeWidth="2" />
      <circle cx="14.8" cy="16.8" r="5" fill={YD_YELLOW} stroke={INK} strokeWidth="1.8" />
      <circle cx="14.8" cy="16.8" r="1.8" fill={INK} />
      <path d="M17.2 14.4L25.2 6.4M21.4 6.4H25.2V10.2" stroke={INK} strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StepathonIcon({ size = 28, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 24H25.2C26.2 24 27 23.1 27 22.1C27 20.6 25.8 19.7 24.2 19.3L20 18.2L16.3 13.1C15.7 12.3 14.7 12.3 14 12.9L12.5 14.4C11.6 15.3 10.4 15.5 9.2 15L8.2 14.6C7.4 14.3 6.8 14.9 6.8 15.7V22.8C6.8 23.5 7.3 24 8 24Z"
        fill={YD_PINK}
      />
      <path
        d="M6 22.2H23.2C24.2 22.2 25 21.3 25 20.3C25 18.8 23.8 17.9 22.2 17.5L18 16.4L14.3 11.3C13.7 10.5 12.7 10.5 12 11.1L10.5 12.6C9.6 13.5 8.4 13.7 7.2 13.2L6.2 12.8C5.4 12.5 4.8 13.1 4.8 13.9V21C4.8 21.7 5.3 22.2 6 22.2Z"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M5.2 19.5H24.6" stroke={INK} strokeWidth="1.65" strokeLinecap="round" />
      <path d="M16 14L18.2 13M17.4 16L19.6 15" stroke={INK} strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  )
}
