"use client"

import React from "react"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { SCROLL_BOTTOM_CLEARANCE } from "@/components/shared/MobileChrome"
import { SPRING_EASE, SPRING_POP, triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import type { BookingSelection } from "./AppointmentBookingScreen"
import { ExpertPortrait, SessionFormatIcon } from "./ExpertIcons"

interface BookingConfirmationScreenProps {
  booking: BookingSelection
  onGoToJourney: () => void
  onDone: () => void
}

export function BookingConfirmationScreen({
  booking,
  onGoToJourney,
  onDone,
}: BookingConfirmationScreenProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        scrollbarWidth: "none",
        padding: `18px 16px ${SCROLL_BOTTOM_CLEARANCE}`,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        alignContent: "start",
        gap: 14,
        animation: reducedMotion ? "none" : `ydFadeUp 280ms ${SPRING_EASE} both`,
      }}
    >
      {/* Top Animated Confirmation Emblem */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          paddingTop: 8,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: YD.mint,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 14,
            animation: reducedMotion ? "none" : `ydHeroScale 240ms ${SPRING_POP} both`,
          }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M6.5 14.5L11.5 19.5L21.5 9"
              stroke={YD.mintAccent}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={26}
              style={{
                animation: reducedMotion ? "none" : `ydCheckDraw 240ms ${SPRING_EASE} 80ms both`,
              }}
            />
          </svg>
        </div>

        <span
          style={{
            padding: "4px 10px",
            borderRadius: 8,
            background: YD.yellowPastel,
            fontSize: 12,
            fontWeight: 500,
            color: YD.yellowText,
            marginBottom: 10,
          }}
        >
          Prototype Confirmation
        </span>

        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: YD.charcoal,
            letterSpacing: "-0.45px",
            margin: "0 0 6px",
          }}
        >
          Appointment confirmed.
        </h1>
        <p
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: YD.charcoalMuted,
            lineHeight: 1.45,
            margin: 0,
            maxWidth: 280,
          }}
        >
          Your session preview with {booking.expert.name} is ready.
        </p>
      </div>

      {/* Confirmed Appointment Summary Card */}
      <section
        aria-label="Appointment summary"
        style={{
          borderRadius: YD_RADIUS.feature,
          background: YD.lavender,
          padding: YD_SPACE.cardPad,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ExpertPortrait expert={booking.expert} size={52} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal }}>
              {booking.expert.name}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: YD.primaryText }}>
              {booking.expert.designation}
            </div>
          </div>
        </div>

        <div
          style={{
            borderRadius: YD_RADIUS.control,
            background: YD.white,
            padding: 14,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 500,
                color: YD.charcoalMuted,
              }}
            >
              <Calendar size={14} color={YD.primaryText} />
              Date
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: YD.charcoal }}>
              {booking.dateLabel}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 500,
                color: YD.charcoalMuted,
              }}
            >
              <Clock size={14} color={YD.primaryText} />
              Time
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: YD.charcoal }}>
              {booking.timeSlot}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 500,
                color: YD.charcoalMuted,
              }}
            >
              <SessionFormatIcon format={booking.format} size={14} />
              Session Format
            </span>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                background: YD.primaryTint,
                fontSize: 12,
                fontWeight: 600,
                color: YD.primaryText,
              }}
            >
              {booking.format}
            </span>
          </div>
        </div>
      </section>

      {/* Relevant Next Steps Card */}
      <section
        aria-label="Next steps"
        style={{
          borderRadius: YD_RADIUS.card,
          background: YD.blue,
          padding: YD_SPACE.cardPad,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <h2 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
          Relevant next steps
        </h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: 18,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontSize: 14,
            fontWeight: 400,
            color: YD.charcoalMuted,
            lineHeight: 1.45,
          }}
        >
          <li>Join 5 minutes before your {booking.timeSlot} session from Get Support or My Journey.</li>
          <li>Jot down key thoughts in your Daily Journal beforehand if helpful.</li>
        </ul>
      </section>

      {/* Action CTAs */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
        <button
          type="button"
          onClick={() => {
            triggerHaptic(8)
            onGoToJourney()
          }}
          className="yd-pressable"
          style={{
            width: "100%",
            height: 44,
            borderRadius: YD_RADIUS.control,
            background: YD.primary,
            color: YD.primaryInk,
            fontSize: 15,
            fontWeight: 600,
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          View in My Journey
          <ArrowRight size={15} className="yd-activity-arrow" />
        </button>

        <button
          type="button"
          onClick={() => {
            triggerHaptic(6)
            onDone()
          }}
          className="yd-pressable"
          style={{
            width: "100%",
            height: 44,
            borderRadius: YD_RADIUS.control,
            background: YD.white,
            color: YD.charcoal,
            fontSize: 14,
            fontWeight: 600,
            border: `1px solid ${YD.border}`,
            cursor: "pointer",
          }}
        >
          Back to Get Support
        </button>
      </div>
    </div>
  )
}
