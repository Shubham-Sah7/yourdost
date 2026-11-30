"use client"

import React, { useState } from "react"
import { Calendar, ChevronLeft, Clock, ShieldCheck } from "lucide-react"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { NAV_SAFE_BOTTOM_CLEARANCE } from "@/components/shared/MobileChrome"
import { useOptionalNavigationState } from "@/components/shared/NavigationStateProvider"
import type { ExpertProfile, SessionFormat } from "@/lib/experts-data"
import { SPRING_EASE, triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import { ExpertPortrait, SessionFormatIcon } from "./ExpertIcons"

export interface BookingSelection {
  expert: ExpertProfile
  format: SessionFormat
  dateLabel: string
  timeSlot: string
}

interface AppointmentBookingScreenProps {
  expert: ExpertProfile
  initialFormat?: SessionFormat
  onBack: () => void
  onConfirm: (booking: BookingSelection) => void
}

export function AppointmentBookingScreen({
  expert,
  initialFormat,
  onBack,
  onConfirm,
}: AppointmentBookingScreenProps) {
  const navState = useOptionalNavigationState()
  const reducedMotion = usePrefersReducedMotion()

  const firstAvailableDate =
    expert.scheduleDates.find((d) => d.available) ?? expert.scheduleDates[0]

  const defaultFormat =
    initialFormat && expert.formats.includes(initialFormat)
      ? initialFormat
      : expert.formats[0]

  const [localFormat, setLocalFormat] = useState<SessionFormat>(defaultFormat)
  const [localDateId, setLocalDateId] = useState<string>(firstAvailableDate.id)
  const [localSlot, setLocalSlot] = useState<string>(firstAvailableDate.slots[0] ?? "")

  const savedFormat = navState?.expertFlow.bookingFormat
  const selectedFormat =
    savedFormat && expert.formats.includes(savedFormat)
      ? savedFormat
      : navState
        ? defaultFormat
        : localFormat

  const savedDateId = navState?.expertFlow.bookingDateId
  const currentDate =
    expert.scheduleDates.find((d) => d.id === (savedDateId ?? localDateId) && d.available) ??
    firstAvailableDate
  const selectedDateId = currentDate.id

  const savedSlot = navState?.expertFlow.bookingSlot
  const selectedSlot =
    savedSlot && currentDate.slots.includes(savedSlot)
      ? savedSlot
      : navState
        ? currentDate.slots[0] ?? ""
        : localSlot

  function setSelectedFormat(nextFormat: SessionFormat) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, bookingFormat: nextFormat }))
    } else {
      setLocalFormat(nextFormat)
    }
  }

  function setSelectedSlot(nextSlot: string) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, bookingSlot: nextSlot }))
    } else {
      setLocalSlot(nextSlot)
    }
  }

  function handleSelectDate(dateId: string) {
    const nextDate = expert.scheduleDates.find((d) => d.id === dateId)
    if (!nextDate || !nextDate.available) return
    triggerHaptic(6)
    const nextSlot = nextDate.slots[0] ?? ""
    if (navState) {
      navState.setExpertFlow((prev) => ({
        ...prev,
        bookingDateId: dateId,
        bookingSlot: nextSlot,
      }))
    } else {
      setLocalDateId(dateId)
      setLocalSlot(nextSlot)
    }
  }

  const canConfirm = Boolean(selectedFormat && currentDate.available && selectedSlot)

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
          aria-label="Back to Expert Profile"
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
          Book Appointment
        </h1>

        <span
          style={{
            padding: "4px 10px",
            borderRadius: 8,
            background: YD.yellowPastel,
            fontSize: 12,
            fontWeight: 500,
            color: YD.yellowText,
          }}
        >
          Prototype
        </span>
      </header>

      {/* ── Scrollable Booking Form ── */}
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
        {/* Selected Expert Compact Card */}
        <div
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.lavender,
            padding: YD_SPACE.cardPad,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <ExpertPortrait expert={expert} size={48} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal }}>
              {expert.name}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, color: YD.primaryText }}>
              {expert.designation}
            </div>
          </div>
        </div>

        {/* Step 1: Select Session Format */}
        <section
          aria-label="Select session format"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            padding: YD_SPACE.cardPad,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: "0 0 12px" }}>
            Select session format
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {expert.formats.map((format) => {
              const active = selectedFormat === format
              return (
                <button
                  key={format}
                  type="button"
                  onClick={() => {
                    triggerHaptic(6)
                    setSelectedFormat(format)
                  }}
                  aria-pressed={active}
                  className="yd-pressable"
                  style={{
                    minHeight: 44,
                    borderRadius: YD_RADIUS.control,
                    padding: "10px 12px",
                    background: active ? YD.primaryTint : YD.surfaceSubtle,
                    border: active ? `1.5px solid ${YD.primary}` : "1.5px solid transparent",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                  }}
                >
                  <SessionFormatIcon format={format} size={18} />
                  <span
                    style={{
                      fontSize: 13.5,
                      fontWeight: active ? 600 : 500,
                      color: YD.charcoal,
                    }}
                  >
                    {format}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Step 2: Calendar Showing Available Dates */}
        <section
          aria-label="Select date"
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
              gap: 8,
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Calendar size={16} color={YD.primaryText} />
              <h2 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                Select a date · Nov–Dec 2026
              </h2>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalSubtle, whiteSpace: "nowrap" }}>
              Prototype
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 7 }}>
            {expert.scheduleDates.map((dateObj) => {
              const active = selectedDateId === dateObj.id
              return (
                <button
                  key={dateObj.id}
                  type="button"
                  disabled={!dateObj.available}
                  onClick={() => handleSelectDate(dateObj.id)}
                  className={dateObj.available ? "yd-pressable" : undefined}
                  style={{
                    minHeight: 68,
                    borderRadius: 10,
                    padding: "10px 4px",
                    background: !dateObj.available
                      ? YD.surfaceSubtle
                      : active
                      ? YD.primary
                      : YD.lavender,
                    border: "none",
                    cursor: dateObj.available ? "pointer" : "not-allowed",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 3,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: active ? YD.primaryInk : YD.charcoalMuted,
                    }}
                  >
                    {dateObj.dayName}
                  </span>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: YD.charcoal,
                    }}
                  >
                    {dateObj.dateNum}
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      fontSize: 12,
                      fontWeight: active ? 600 : 500,
                      color: active ? YD.primaryInk : YD.charcoalSubtle,
                    }}
                  >
                    {dateObj.available ? dateObj.monthLabel : "Full"}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Step 3: Available Time Slots */}
        <section
          aria-label="Available time slots"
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
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Clock size={16} color={YD.primaryText} />
              <h2 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                Available time slots
              </h2>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalSubtle }}>
              Prototype slots
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {currentDate.slots.map((slot) => {
              const active = selectedSlot === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    triggerHaptic(6)
                    setSelectedSlot(slot)
                  }}
                  aria-pressed={active}
                  className="yd-pressable"
                  style={{
                    height: 44,
                    borderRadius: 10,
                    background: active ? YD.primary : YD.surfaceSubtle,
                    border: active ? `1.5px solid ${YD.primary}` : "1.5px solid transparent",
                    color: active ? YD.primaryInk : YD.charcoal,
                    fontSize: 13,
                    fontWeight: active ? 600 : 500,
                    cursor: "pointer",
                  }}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </section>

        {/* Step 4: Session Details */}
        <section
          aria-label="Session details"
          style={{
            borderRadius: YD_RADIUS.card,
            background: YD.blue,
            padding: YD_SPACE.cardPad,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
              Session details
            </h2>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                fontWeight: 500,
                color: YD.mintText,
              }}
            >
              <ShieldCheck size={14} color={YD.mintAccent} />
              Confidential
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={{ color: YD.charcoalMuted }}>Expert</span>
              <span style={{ fontWeight: 600, color: YD.charcoal }}>{expert.name}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={{ color: YD.charcoalMuted }}>Format</span>
              <span style={{ fontWeight: 600, color: YD.primaryText }}>{selectedFormat}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={{ color: YD.charcoalMuted }}>Date & Time</span>
              <span style={{ fontWeight: 600, color: YD.charcoal }}>
                {currentDate.fullLabel} · {selectedSlot || "Select slot"}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* ── Pinned Confirm Appointment Button above Fixed Bottom Nav ── */}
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
          disabled={!canConfirm}
          onClick={() => {
            if (!canConfirm) return
            triggerHaptic(10)
            onConfirm({
              expert,
              format: selectedFormat,
              dateLabel: currentDate.fullLabel,
              timeSlot: selectedSlot,
            })
          }}
          className="yd-pressable"
          style={{
            width: "100%",
            height: 44,
            borderRadius: YD_RADIUS.control,
            background: canConfirm ? YD.primary : YD.surfaceSubtle,
            color: canConfirm ? YD.primaryInk : YD.charcoalSubtle,
            fontSize: 15,
            fontWeight: 600,
            border: "none",
            cursor: canConfirm ? "pointer" : "not-allowed",
          }}
        >
          Confirm Appointment
        </button>
      </div>
    </div>
  )
}
