import React from "react"
import Image from "next/image"
import type { ExpertProfile, SessionFormat } from "@/lib/experts-data"

const INK = "#14121C"
const YD_YELLOW = "#FBD243"
const YD_LAVENDER = "#D6C2F5"
const YD_MINT = "#B8E6CD"
const YD_BLUE = "#BED9FA"

/**
 * Logo-Matched Offset-Color + Bold Black-Ink Icons for Expert Discovery, Support & Booking.
 */

export function SessionFormatIcon({
  format,
  size = 16,
}: {
  format: SessionFormat
  size?: number
}) {
  switch (format) {
    case "Audio":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="10.2" y="5" width="5.8" height="9.8" rx="2.9" fill={YD_YELLOW} />
          <rect x="9" y="4" width="6" height="10" rx="3" stroke={INK} strokeWidth="1.9" />
          <path d="M6.5 11.5C6.5 14.5 9 17 12 17C15 17 17.5 14.5 17.5 11.5M12 17V20M9 20H15" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )
    case "Chat":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.5 8.8C6.5 7.4 7.6 6.3 9 6.3H17.8C19.2 6.3 20.3 7.4 20.3 8.8V15C20.3 16.4 19.2 17.5 17.8 17.5H11.6L8.5 19.8V17.5H9C7.6 17.5 6.5 16.4 6.5 15V8.8Z"
            fill={YD_LAVENDER}
          />
          <path
            d="M5 7.5C5 6.1 6.1 5 7.5 5H16.5C17.9 5 19 6.1 19 7.5V14C19 15.4 17.9 16.5 16.5 16.5H10.2L7 19V16.5H7.5C6.1 16.5 5 15.4 5 14V7.5Z"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="10.8" r="1.05" fill={INK} />
          <circle cx="12" cy="10.8" r="1.05" fill={INK} />
          <circle cx="14.5" cy="10.8" r="1.05" fill={INK} />
        </svg>
      )
    case "Video":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5.4" y="8.2" width="11.4" height="9.8" rx="2.5" fill={YD_BLUE} />
          <rect x="4" y="7" width="11.5" height="10" rx="2.6" stroke={INK} strokeWidth="1.9" />
          <path d="M15.5 10.4L19.8 8.2C20.2 8 20.7 8.3 20.7 8.8V15.2C20.7 15.7 20.2 16 19.8 15.8L15.5 13.6V10.4Z" fill={YD_YELLOW} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      )
    case "Face to Face":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.6" cy="10.4" r="2.4" fill={YD_MINT} />
          <circle cx="16.6" cy="10.4" r="2.4" fill={YD_YELLOW} />
          <circle cx="8.5" cy="9.5" r="2.5" stroke={INK} strokeWidth="1.8" />
          <path d="M4.5 18C4.5 15.8 6.3 14 8.5 14C10.7 14 12.5 15.8 12.5 18" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15.5" cy="9.5" r="2.5" stroke={INK} strokeWidth="1.8" />
          <path d="M11.5 18C11.5 15.8 13.3 14 15.5 14C17.7 14 19.5 15.8 19.5 18" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
  }
}

export function ConnectionChatNowIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M7.5 12.2C7.5 10.3 9 8.7 11 8.7H25C27 8.7 28.5 10.3 28.5 12.2V20.7C28.5 22.6 27 24.2 25 24.2H15.2L10.5 27.7V24.2H11C9 24.2 7.5 22.6 7.5 20.7V12.2Z"
        fill={YD_LAVENDER}
      />
      <path
        d="M5.5 10.5C5.5 8.6 7 7 9 7H23C25 7 26.5 8.6 26.5 10.5V19C26.5 20.9 25 22.5 23 22.5H13.2L8.5 26V22.5H9C7 22.5 5.5 20.9 5.5 19V10.5Z"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="14.8" r="1.45" fill={INK} />
      <circle cx="16" cy="14.8" r="1.45" fill={INK} />
      <circle cx="20" cy="14.8" r="1.45" fill={INK} />
    </svg>
  )
}

export function ConnectionBookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="7" y="9" width="21.5" height="19" rx="3.8" fill={YD_YELLOW} />
      <rect x="5" y="7" width="21.5" height="19" rx="3.8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M5 12.8H26.5" stroke={INK} strokeWidth="1.9" />
      <path d="M10.5 4.8V8.5M21 4.8V8.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="15.8" cy="19.5" r="3.4" fill={YD_MINT} stroke={INK} strokeWidth="1.75" />
      <path d="M14.5 19.6L15.4 20.5L17.2 18.6" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ConnectionMessageIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6.5" y="9.8" width="22.5" height="15.8" rx="3.5" fill={YD_BLUE} />
      <rect x="4.5" y="8" width="22.5" height="15.8" rx="3.5" stroke={INK} strokeWidth="2" />
      <path d="M6.5 10.2L15.8 17L25 10.2" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ───────── Talk to an Expert Card & Metric Icons ───────── */

export function SupportSessionsMetricIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="5.5" y="6.8" width="16.5" height="15.5" rx="2.8" fill={YD_LAVENDER} />
      <rect x="4" y="5" width="16.5" height="15.5" rx="2.8" stroke={INK} strokeWidth="1.9" />
      <path d="M4 10.2H20.5M8.5 3.2V6.4M16 3.2V6.4" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
      <rect x="8.5" y="13.2" width="4" height="3.5" rx="0.8" fill={YD_YELLOW} stroke={INK} strokeWidth="1.4" />
    </svg>
  )
}

export function SupportTimeMetricIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <circle cx="14.2" cy="14.2" r="8.5" fill={YD_YELLOW} />
      <circle cx="12.5" cy="12.8" r="8.5" stroke={INK} strokeWidth="1.9" />
      <path d="M12.5 8.2V13L15.8 14.8" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SupportWellbeingMetricIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M5 19.5L10.5 14L14.5 17L22 9" fill="none" />
      <circle cx="20.5" cy="9.5" r="3.6" fill={YD_MINT} />
      <path d="M4.2 18.8L10 13L14 16L21.5 8.5" stroke={INK} strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 8.5H21.5V13.5" stroke={INK} strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BookSessionCardIcon({ size = 24 }: { size?: number }) {
  return <ConnectionBookIcon size={size} />
}

export function ChatSupportCardIcon({ size = 24 }: { size?: number }) {
  return <ConnectionChatNowIcon size={size} />
}

/**
 * Real studio portrait photograph for each YourDOST expert.
 */
export function ExpertPortrait({
  expert,
  size = 56,
}: {
  expert: ExpertProfile
  size?: number
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        background: expert.avatarBg,
        border: `1.5px solid ${expert.avatarAccent}`,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <Image
        src={expert.photoUrl}
        width={280}
        height={280}
        alt={expert.name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          display: "block",
        }}
      />
    </div>
  )
}
