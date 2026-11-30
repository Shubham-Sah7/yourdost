import React from "react"

const INK = "#14121C"
const YD_YELLOW = "#FBD243"
const YD_LAVENDER = "#D6C2F5"
const YD_MINT = "#B8E6CD"

export function JourneySessionsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14.5" cy="16.2" r="8" fill={YD_LAVENDER} />
      <circle cx="12.5" cy="14.8" r="8" stroke={INK} strokeWidth="1.95" />
      <circle cx="12.5" cy="14.8" r="4.2" fill={YD_YELLOW} stroke={INK} strokeWidth="1.75" />
      <circle cx="12.5" cy="14.8" r="1.5" fill={INK} />
      <path d="M14.8 12.5L22.2 5.2M18.8 5.2H22.2V8.6" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function JourneyToolsIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M15.4 7.8C17.6 10.6 18.6 13.5 18.6 16.2C18.6 18.8 17.2 21 15.4 22C13.6 21 12.2 18.8 12.2 16.2C12.2 13.5 13.2 10.6 15.4 7.8Z"
        fill={YD_YELLOW}
      />
      <path
        d="M14 6.5C16.2 9.4 17.2 12.4 17.2 15.2C17.2 18 15.8 20.3 14 21.2C12.2 20.3 10.8 18 10.8 15.2C10.8 12.4 11.8 9.4 14 6.5Z"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M10.8 12.8C8.2 11.6 5.8 12.5 5 14.8C6.4 18.4 9.8 20.8 14 21.2"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 12.8C19.8 11.6 22.2 12.5 23 14.8C21.6 18.4 18.2 20.8 14 21.2"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FocusScoreIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="6.5" y="16.8" width="4" height="7" rx="1.2" fill={YD_MINT} />
      <rect x="13.5" y="12.2" width="4" height="11.6" rx="1.2" fill={YD_YELLOW} />
      <rect x="20.5" y="7.5" width="4" height="16.3" rx="1.2" fill={YD_MINT} />
      <rect x="5" y="15.4" width="4" height="7" rx="1.2" stroke={INK} strokeWidth="1.85" />
      <rect x="12" y="10.8" width="4" height="11.6" rx="1.2" stroke={INK} strokeWidth="1.85" />
      <rect x="19" y="6" width="4" height="16.4" rx="1.2" stroke={INK} strokeWidth="1.85" />
    </svg>
  )
}

export function JourneyDailyIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="7" y="5.8" width="14" height="16.8" rx="2.5" fill={YD_YELLOW} />
      <rect x="5" y="4.2" width="14" height="16.8" rx="2.5" stroke={INK} strokeWidth="1.85" />
      <path d="M8.5 4.2V21" stroke={INK} strokeWidth="1.7" />
      <path d="M11 9.5H16M11 13.2H14.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function JourneyMindIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path
        d="M14.4 7.5C16.3 10 17.2 12.5 17.2 15C17.2 17.4 16 19.4 14.4 20.2C12.8 19.4 11.6 17.4 11.6 15C11.6 12.5 12.5 10 14.4 7.5Z"
        fill={YD_YELLOW}
      />
      <path
        d="M13 6C15 8.6 16 11.2 16 13.8C16 16.4 14.7 18.5 13 19.3C11.3 18.5 10 16.4 10 13.8C10 11.2 11 8.6 13 6Z"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M10 11.8C7.6 10.6 5.5 11.4 4.8 13.5C6.1 16.8 9.2 19 13 19.3"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 11.8C18.4 10.6 20.5 11.4 21.2 13.5C19.9 16.8 16.8 19 13 19.3"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function JourneyStepIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path
        d="M6.8 20H21C21.9 20 22.6 19.3 22.6 18.3C22.6 17.2 21.7 16.3 20.4 16L17 15.1L14 10.8C13.5 10.1 12.6 10.1 12 10.6L10.7 11.9C10 12.7 9 12.8 8 12.4L7 12C6.4 11.7 5.8 12.2 5.8 12.9V19C5.8 19.6 6.2 20 6.8 20Z"
        fill={YD_LAVENDER}
      />
      <path
        d="M5 18.4H19.2C20.1 18.4 20.8 17.7 20.8 16.7C20.8 15.6 19.9 14.7 18.6 14.4L15.2 13.5L12.2 9.2C11.7 8.5 10.8 8.5 10.2 9L8.9 10.3C8.2 11.1 7.2 11.2 6.2 10.8L5.2 10.4C4.6 10.1 4 10.6 4 11.3V17.4C4 18 4.4 18.4 5 18.4Z"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}
