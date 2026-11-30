"use client"

import React from "react"
import { Calendar, ChevronLeft, Clock, MessageSquare, Star } from "lucide-react"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { NAV_SAFE_BOTTOM_CLEARANCE } from "@/components/shared/MobileChrome"
import type { ExpertProfile } from "@/lib/experts-data"
import { SPRING_EASE, triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import { ExpertPortrait, SessionFormatIcon } from "./ExpertIcons"

interface ExpertProfileScreenProps {
  expert: ExpertProfile
  onBack: () => void
  onConnect: () => void
}

export function ExpertProfileScreen({
  expert,
  onBack,
  onConnect,
}: ExpertProfileScreenProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        position: "relative",
        animation: reducedMotion ? "none" : `ydSlideInRight 260ms ${SPRING_EASE} both`,
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "6px 16px 10px",
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={() => {
            triggerHaptic(6)
            onBack()
          }}
          aria-label="Back to Find Your Expert"
          className="yd-pressable"
          style={{
            width: 44,
            height: 44,
            borderRadius: YD_RADIUS.control,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ChevronLeft size={20} color={YD.charcoal} strokeWidth={2.2} />
        </button>

        <h1
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: YD.charcoal,
            letterSpacing: "-0.25px",
            margin: 0,
          }}
        >
          Expert Profile
        </h1>

        <div style={{ width: 44, height: 44 }} aria-hidden="true" />
      </header>

      {/* ── Scrollable Profile Details ── */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          scrollbarWidth: "none",
          padding: "4px 16px 20px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          alignContent: "start",
          gap: YD_SPACE.gridGap,
        }}
      >
        {/* Hero Identity Bento Card */}
        <section
          aria-label="Expert overview"
          style={{
            borderRadius: YD_RADIUS.feature,
            background: YD.lavender,
            padding: YD_SPACE.cardPad,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <ExpertPortrait expert={expert} size={68} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "3px 8px",
                  borderRadius: 8,
                  background: YD.yellowPastel,
                  fontSize: 12,
                  fontWeight: 500,
                  color: YD.yellowText,
                  marginBottom: 6,
                }}
              >
                Prototype Profile
              </span>
              <h2
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: YD.charcoal,
                  letterSpacing: "-0.3px",
                  lineHeight: 1.2,
                  margin: "0 0 3px",
                }}
              >
                {expert.name}
              </h2>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: YD.primaryText,
                  margin: "0 0 4px",
                }}
              >
                {expert.designation}
              </p>
              <p style={{ fontSize: 13, fontWeight: 400, color: YD.charcoalMuted, margin: 0 }}>
                {expert.experienceYears} yrs experience • {expert.languages.join(", ")}
              </p>
            </div>
          </div>

          {/* Rating & Conversations Metric Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            <div
              style={{
                borderRadius: YD_RADIUS.control,
                background: YD.white,
                padding: 12,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: YD.yellowPastel,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Star size={16} fill={YD.yellow} color={YD.yellow} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: YD.charcoal, lineHeight: 1.15 }}>
                  {expert.rating.toFixed(1)}
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted }}>
                  Client Rating
                </div>
              </div>
            </div>

            <div
              style={{
                borderRadius: YD_RADIUS.control,
                background: YD.white,
                padding: 12,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: YD.blue,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MessageSquare size={16} color={YD.primaryText} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: YD.charcoal, lineHeight: 1.15 }}>
                  {expert.conversationsCount.toLocaleString()}+
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted }}>
                  Conversations
                </div>
              </div>
            </div>
          </div>

          <p
            style={{
              fontSize: 14,
              fontWeight: 400,
              color: YD.charcoalMuted,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            {expert.bio}
          </p>
        </section>

        {/* Next Available Appointment Card */}
        <section
          aria-label="Next available appointment"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.mint,
            padding: YD_SPACE.cardPad,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: YD.white,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Clock size={18} color={YD.mintAccent} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: YD.mintText }}>
                Next available appointment
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: YD.charcoal }}>
                {expert.nextAvailableLabel}
              </div>
            </div>
          </div>

          <span
            style={{
              padding: "4px 8px",
              borderRadius: 8,
              background: YD.white,
              fontSize: 12,
              fontWeight: 500,
              color: YD.charcoalMuted,
              flexShrink: 0,
            }}
          >
            Prototype
          </span>
        </section>

        {/* Areas of Expertise */}
        <section
          aria-label="Areas of expertise"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            padding: YD_SPACE.cardPad,
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: "0 0 10px" }}>
            Areas of expertise
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {expert.expertise.map((area, idx) => {
              const chipBg = idx === 0 ? YD.lavender : idx === 1 ? YD.blue : YD.yellowPastel
              return (
                <span
                  key={area}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 10,
                    background: chipBg,
                    fontSize: 13,
                    fontWeight: 500,
                    color: YD.charcoal,
                  }}
                >
                  {area}
                </span>
              )
            })}
          </div>
        </section>

        {/* Available Communication Formats */}
        <section
          aria-label="Available communication formats"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            padding: YD_SPACE.cardPad,
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: "0 0 10px" }}>
            Available communication formats
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {expert.formats.map((format) => (
              <div
                key={format}
                style={{
                  borderRadius: 10,
                  background: YD.surfaceSubtle,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <SessionFormatIcon format={format} size={18} />
                <span style={{ fontSize: 13, fontWeight: 500, color: YD.charcoal }}>
                  {format}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule and Availability Preview */}
        <section
          aria-label="Schedule and availability"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            padding: YD_SPACE.cardPad,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Calendar size={16} color={YD.primaryText} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                Schedule & availability
              </h3>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalSubtle }}>
              Prototype schedule
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
            {expert.scheduleDates.map((d) => (
              <div
                key={d.id}
                style={{
                  borderRadius: 10,
                  padding: "10px 2px",
                  background: d.available ? YD.primaryTint : YD.surfaceSubtle,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted }}>
                  {d.dayName}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: YD.charcoal, margin: "2px 0" }}>
                  {d.dateNum}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: d.available ? YD.primaryText : YD.charcoalSubtle,
                  }}
                >
                  {d.available ? `${d.slots.length} slots` : "Full"}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ── Pinned Connect with Expert CTA above Fixed Bottom Nav ── */}
      <div
        style={{
          flexShrink: 0,
          padding: `10px 16px ${NAV_SAFE_BOTTOM_CLEARANCE}`,
          background: YD.offWhite,
          borderTop: `1px solid ${YD.border}`,
          zIndex: 8,
        }}
      >
        <button
          type="button"
          onClick={() => {
            triggerHaptic(10)
            onConnect()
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
          }}
        >
          Connect with Expert
        </button>
      </div>
    </div>
  )
}
