import React from "react"
import { YD } from "@/lib/brand"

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
const YD_CORAL = "#F47E56"

/* ───────── Bottom Navigation Icons (Consistent Custom Family: Logo Yellow Active / Muted Grey Inactive) ───────── */

export function NavHomeIcon({ active }: { active?: boolean }) {
  const stroke = active ? INK : YD.charcoalMuted
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 10.4L12 4.2L19.5 10.4V18.8C19.5 19.7 18.8 20.4 17.9 20.4H14.5V15C14.5 14.2 13.8 13.5 13 13.5H11C10.2 13.5 9.5 14.2 9.5 15V20.4H6.1C5.2 20.4 4.5 19.7 4.5 18.8V10.4Z"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function NavSupportIcon({ active }: { active?: boolean }) {
  const stroke = active ? INK : YD.charcoalMuted
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13V11.8C5 7.9 8.1 4.8 12 4.8C15.9 4.8 19 7.9 19 11.8V13"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect
        x="4"
        y="12.2"
        width="3.6"
        height="5.6"
        rx="1.8"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="16.4"
        y="12.2"
        width="3.6"
        height="5.6"
        rx="1.8"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
      />
      <path
        d="M18.6 17.8C18.6 19.5 17.3 20.5 15.2 20.5H13.4"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function NavSelfHelpIcon({ active }: { active?: boolean }) {
  const stroke = active ? INK : YD.charcoalMuted
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5C14.2 7.6 15 10.3 15 12.8C15 15.2 13.7 17.5 12 18.5C10.3 17.5 9 15.2 9 12.8C9 10.3 9.8 7.6 12 5Z"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 11.2C6.4 10.5 4.8 11.5 4.2 13.4C5.4 16.5 8.5 18.4 12 18.5"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 11.2C17.6 10.5 19.2 11.5 19.8 13.4C18.6 16.5 15.5 18.4 12 18.5"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function NavJourneyIcon({ active }: { active?: boolean }) {
  const stroke = active ? INK : YD.charcoalMuted
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="4.8"
        y="13"
        width="3.3"
        height="6.5"
        rx="1.1"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="10.3"
        y="9"
        width="3.3"
        height="10.5"
        rx="1.1"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
      />
      <rect
        x="15.8"
        y="5.5"
        width="3.3"
        height="14"
        rx="1.1"
        fill={active ? YD.primary : "none"}
        stroke={stroke}
        strokeWidth="1.9"
      />
    </svg>
  )
}

/* ───────── Support Bento Icon Family (Logo-Matched Ink + Offset Solid Fill) ───────── */

export function LiveChat3DIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      {/* Offset lavender/yellow bubble */}
      <path
        d="M8.5 23.5C8.5 17.5 13.6 12.8 19.8 12.8H22.8C29 12.8 34 17.5 34 23.5C34 29.5 29 34.2 22.8 34.2H17.5L12.5 38.2L13.3 33C10.4 31 8.5 27.5 8.5 23.5Z"
        fill={YD_LAVENDER}
      />
      <circle cx="33.5" cy="11.5" r="4.2" fill={YD_YELLOW} />
      {/* Bold black ink lines */}
      <path
        d="M6 21.5C6 15.5 11.1 10.8 17.3 10.8H20.3C26.5 10.8 31.5 15.5 31.5 21.5C31.5 27.5 26.5 32.2 20.3 32.2H15L10 36.2L10.8 31C7.9 29 6 25.5 6 21.5Z"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="14.2" cy="21.5" r="1.75" fill={INK} />
      <circle cx="19" cy="21.5" r="1.75" fill={INK} />
      <circle cx="23.8" cy="21.5" r="1.75" fill={INK} />
      <path d="M32 6.8L30.4 11.2M36.5 12L32.4 14.5" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

export function EmailUs3DIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      {/* Offset yellow envelope & badge */}
      <rect x="8.5" y="18.2" width="27" height="19" rx="4" fill={YD_YELLOW} />
      <circle cx="34.5" cy="12" r="6" fill={YD_CORAL} />
      {/* White peeking note */}
      <rect x="11" y="10.5" width="18" height="14" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M14.5 14.8H25.5M14.5 18.6H22" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Envelope outline */}
      <path
        d="M6.5 18.5C6.5 17 8.1 16.2 9.4 17L20 23.8L30.6 17C31.9 16.2 33.5 17 33.5 18.5V31.5C33.5 33.7 31.7 35.5 29.5 35.5H10.5C8.3 35.5 6.5 33.7 6.5 31.5V18.5Z"
        fill="#FFFFFF"
        fillOpacity="0.01"
        stroke={INK}
        strokeWidth="2.15"
        strokeLinejoin="round"
      />
      <circle cx="33.8" cy="12" r="5.6" stroke={INK} strokeWidth="2" />
      <path d="M34 9.3V14.7" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function CallSupport3DIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      {/* Offset mint receiver & yellow sound dot */}
      <path
        d="M13 11.4C14 10.4 15.8 10.5 16.8 11.7L19.6 15.3C20.4 16.3 20.2 17.8 19.2 18.6L17.2 20.4C16.8 20.8 16.7 21.5 17 22C18.2 24.4 20.2 26.4 22.6 27.6C23.1 27.9 23.8 27.8 24.2 27.4L26 25.4C26.8 24.4 28.3 24.2 29.3 25L32.9 27.8C34.1 28.8 34.2 30.6 33.2 31.6L31.2 33.8C29.8 35.2 27.8 35.8 25.9 35.3C18.5 33.4 12.8 27.7 10.9 20.3C10.4 18.4 11 16.4 12.4 15L13 11.4Z"
        fill={YD_MINT}
      />
      <circle cx="31.5" cy="14" r="5" fill={YD_YELLOW} />
      {/* Bold black ink receiver */}
      <path
        d="M11 9.6C12 8.6 13.8 8.7 14.8 9.9L17.6 13.5C18.4 14.5 18.2 16 17.2 16.8L15.2 18.6C14.8 19 14.7 19.7 15 20.2C16.2 22.6 18.2 24.6 20.6 25.8C21.1 26.1 21.8 26 22.2 25.6L24 23.6C24.8 22.6 26.3 22.4 27.3 23.2L30.9 26C32.1 27 32.2 28.8 31.2 29.8L29.2 32C27.8 33.4 25.8 34 23.9 33.5C16.5 31.6 10.8 25.9 8.9 18.5C8.4 16.6 9 14.6 10.4 13.2L11 9.6Z"
        stroke={INK}
        strokeWidth="2.15"
        strokeLinejoin="round"
      />
      <path d="M23.5 16.5C25.8 17 27.5 18.7 28 21" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
      <path d="M24.8 11.4C29.2 12.2 32.4 15.4 33.2 19.8" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

export function HelpCenter3DIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 40" fill="none" aria-hidden="true">
      <rect x="6.5" y="11" width="32" height="21.5" rx="3.5" fill={YD_BLUE} />
      <rect x="24.5" y="7" width="5.5" height="12" fill={YD_YELLOW} />
      <path d="M5.5 9C11 7.5 16.5 8.4 20 10.8V30.5C16.5 28.6 11 27.8 5.5 29.3V9Z" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M34.5 9C29 7.5 23.5 8.4 20 10.8V30.5C23.5 28.6 29 27.8 34.5 29.3V9Z" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M9.5 14.5H15.8M9.5 18.8H15.8M9.5 23H14.5" stroke={INK} strokeWidth="1.85" strokeLinecap="round" />
      <path d="M24 6.8H29.5V19L26.75 16.5L24 19V6.8Z" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  )
}

export function VideoGuides3DIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 40" fill="none" aria-hidden="true">
      <rect x="7" y="8.5" width="31" height="20" rx="4.5" fill={YD_LAVENDER} />
      <rect x="4.5" y="6.5" width="31" height="20" rx="4.5" stroke={INK} strokeWidth="2.1" />
      <path d="M17.2 12.2L24.8 16.5L17.2 20.8V12.2Z" fill={YD_YELLOW} stroke={INK} strokeWidth="1.95" strokeLinejoin="round" />
      <path d="M6 31.8H35" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="15" cy="31.8" r="3" fill={YD_YELLOW} stroke={INK} strokeWidth="1.9" />
    </svg>
  )
}

export function SendFeedback3DIcon({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path
        d="M8.5 22C8.5 16.5 13 12 18.5 12H25.5C31 12 35.5 16.5 35.5 22V26.2C35.5 31.7 31 36.2 25.5 36.2H17L11.8 40L12.8 35.3C10.2 33.6 8.5 30.2 8.5 26.2V22Z"
        fill={YD_PINK}
      />
      <path
        d="M6 20C6 14.5 10.5 10 16 10H23C28.5 10 33 14.5 33 20V24.2C33 29.7 28.5 34.2 23 34.2H14.5L9.3 38L10.3 33.3C7.7 31.6 6 28.2 6 24.2V20Z"
        stroke={INK}
        strokeWidth="2.15"
        strokeLinejoin="round"
      />
      <path d="M12.5 18.5H23M12.5 23.2H24.5M12.5 27.8H19" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
      {/* Yellow offset star */}
      <path
        d="M34 6.5L36.3 11.2L41.5 12L37.8 15.6L38.6 20.8L34 18.4L29.4 20.8L30.2 15.6L26.5 12L31.7 11.2L34 6.5Z"
        fill={YD_YELLOW}
      />
      <path
        d="M32.5 5.2L34.8 9.9L40 10.7L36.3 14.3L37.1 19.5L32.5 17.1L27.9 19.5L28.7 14.3L25 10.7L30.2 9.9L32.5 5.2Z"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function OnlineCounsellingIcon({ size = 32 }: IconProps) {
  return <LiveChat3DIcon size={size} />
}

export function AppointmentCalendarIcon({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="6.5" y="8.5" width="21" height="18.5" rx="3.5" fill={YD_YELLOW} />
      <rect x="4.5" y="6.8" width="21" height="18.5" rx="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.95" />
      <path d="M4.5 12.2H25.5" stroke={INK} strokeWidth="1.95" />
      <path d="M10 4.5V8.5M20 4.5V8.5" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
      <circle cx="15" cy="18.8" r="3" fill={YD_MINT} stroke={INK} strokeWidth="1.7" />
    </svg>
  )
}

export function HelplinePhoneIcon({ size = 32 }: IconProps) {
  return <CallSupport3DIcon size={size} />
}

export function InPersonCounsellingIcon({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="11.5" cy="14" r="3.2" fill={YD_BLUE} />
      <circle cx="22.5" cy="14" r="3.2" fill={YD_YELLOW} />
      <circle cx="10" cy="13" r="3.2" stroke={INK} strokeWidth="1.9" />
      <circle cx="21" cy="13" r="3.2" stroke={INK} strokeWidth="1.9" />
      <path d="M4.5 24.5C4.5 21.4 7 19 10 19C12 19 13.8 20.1 14.7 21.8" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
      <path d="M16.3 21.8C17.2 20.1 19 19 21 19C24 19 26.5 21.4 26.5 24.5" stroke={INK} strokeWidth="1.95" strokeLinecap="round" />
    </svg>
  )
}
