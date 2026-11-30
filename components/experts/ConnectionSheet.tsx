"use client"

import React, { useCallback, useEffect, useState } from "react"
import { ArrowRight, CheckCircle2, ChevronRight, X } from "lucide-react"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import type { ExpertProfile } from "@/lib/experts-data"
import { SPRING_EASE, triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import {
  ConnectionBookIcon,
  ConnectionChatNowIcon,
  ConnectionMessageIcon,
} from "./ExpertIcons"

interface ConnectionSheetProps {
  expert: ExpertProfile
  open: boolean
  onClose: () => void
  onSelectBookAppointment: () => void
}

type InstantActionState = "choose" | "chat-started" | "message-compose" | "message-sent"

export function ConnectionSheet({
  expert,
  open,
  onClose,
  onSelectBookAppointment,
}: ConnectionSheetProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [step, setStep] = useState<InstantActionState>("choose")
  const [messageText, setMessageText] = useState("")
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = useCallback(() => {
    if (reducedMotion) {
      setStep("choose")
      setMessageText("")
      onClose()
      return
    }
    setIsClosing(true)
    setTimeout(() => {
      setIsClosing(false)
      setStep("choose")
      setMessageText("")
      onClose()
    }, 180)
  }, [onClose, reducedMotion])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, handleClose])

  if (!open) return null

  return (
    <div
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Connect with expert"
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(32, 30, 43, 0.36)",
        zIndex: 25,
        display: "flex",
        alignItems: "flex-end",
        padding: "16px 16px max(16px, env(safe-area-inset-bottom))",
        opacity: isClosing ? 0 : 1,
        transition: "opacity 180ms ease",
        animation: reducedMotion ? "none" : "ydFadeIn 180ms ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          borderRadius: YD_RADIUS.sheet,
          background: YD.white,
          boxShadow: "0 10px 28px rgba(32, 30, 43, 0.1)",
          padding: "20px 20px 22px",
          transform: isClosing ? "translateY(16px)" : "translateY(0)",
          opacity: isClosing ? 0 : 1,
          transition: `transform 180ms ${SPRING_EASE}, opacity 180ms ease`,
          animation: reducedMotion ? "none" : `ydFadeUp 200ms ${SPRING_EASE} both`,
        }}
      >
        {/* Top Handle & Close */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              padding: "4px 10px",
              borderRadius: 8,
              background: YD.primaryTint,
              color: YD.primaryText,
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            {expert.name}
          </span>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="yd-pressable"
            style={{
              width: 44,
              height: 44,
              margin: "-6px -6px -6px 0",
              borderRadius: YD_RADIUS.control,
              background: YD.surfaceSubtle,
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={18} color={YD.charcoal} />
          </button>
        </div>

        {step === "choose" && (
          <>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: YD.charcoal,
                letterSpacing: "-0.3px",
                margin: "0 0 14px",
              }}
            >
              How would you like to connect?
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: YD_SPACE.gridGap }}>
              {/* 1. Chat Now */}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setStep("chat-started")
                }}
                className="yd-pressable"
                style={{
                  width: "100%",
                  borderRadius: YD_RADIUS.card,
                  background: YD.lavender,
                  border: "none",
                  padding: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: YD_RADIUS.control,
                    background: YD.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ConnectionChatNowIcon size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal }}>
                    Chat Now
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.35 }}>
                    Start an immediate text conversation
                  </div>
                </div>
                <ChevronRight size={18} color={YD.charcoalMuted} className="yd-activity-arrow" />
              </button>

              {/* 2. Book an Appointment */}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setStep("choose")
                  onSelectBookAppointment()
                }}
                className="yd-pressable"
                style={{
                  width: "100%",
                  borderRadius: YD_RADIUS.card,
                  background: YD.yellowPastel,
                  border: "none",
                  padding: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: YD_RADIUS.control,
                    background: YD.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ConnectionBookIcon size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal }}>
                    Book an Appointment
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.35 }}>
                    Pick a format, date and time slot
                  </div>
                </div>
                <ChevronRight size={18} color={YD.charcoalMuted} className="yd-activity-arrow" />
              </button>

              {/* 3. Message */}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setStep("message-compose")
                }}
                className="yd-pressable"
                style={{
                  width: "100%",
                  borderRadius: YD_RADIUS.card,
                  background: YD.blue,
                  border: "none",
                  padding: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: YD_RADIUS.control,
                    background: YD.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ConnectionMessageIcon size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal }}>
                    Message
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.35 }}>
                    Send a private note to {expert.name.split(" ")[0]}
                  </div>
                </div>
                <ChevronRight size={18} color={YD.charcoalMuted} className="yd-activity-arrow" />
              </button>
            </div>
          </>
        )}

        {step === "chat-started" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: YD.mint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={22} color={YD.mintAccent} />
              </div>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                  Chat request ready (Prototype)
                </h2>
                <p style={{ fontSize: 13, fontWeight: 400, color: YD.charcoalMuted, margin: "2px 0 0" }}>
                  Confidential chat room prepared with {expert.name}.
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: YD_RADIUS.control,
                background: YD.lavender,
                padding: 14,
                fontSize: 14,
                color: YD.charcoal,
                lineHeight: 1.45,
              }}
            >
              “Hi, I’m {expert.name}. Whenever you’re ready, share what’s been on your mind today.”
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                onClick={() => setStep("choose")}
                className="yd-pressable"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: YD.surfaceSubtle,
                  border: `1px solid ${YD.border}`,
                  color: YD.charcoal,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setStep("choose")
                  onSelectBookAppointment()
                }}
                className="yd-pressable"
                style={{
                  flex: 1.4,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: YD.primary,
                  border: "none",
                  color: YD.primaryInk,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Book a Slot Instead
              </button>
            </div>
          </div>
        )}

        {step === "message-compose" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
              Send a private message
            </h2>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={3}
              placeholder={`Write a short note to ${expert.name}...`}
              style={{
                width: "100%",
                borderRadius: YD_RADIUS.control,
                border: `1px solid ${YD.border}`,
                background: YD.surfaceSubtle,
                padding: "12px 14px",
                fontSize: 14,
                color: YD.charcoal,
                outline: "none",
                resize: "none",
              }}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                onClick={() => setStep("choose")}
                className="yd-pressable"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: YD.surfaceSubtle,
                  border: `1px solid ${YD.border}`,
                  color: YD.charcoal,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Back
              </button>
              <button
                type="button"
                disabled={!messageText.trim()}
                onClick={() => {
                  triggerHaptic(8)
                  setStep("message-sent")
                }}
                className="yd-pressable"
                style={{
                  flex: 1.4,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: messageText.trim() ? YD.primary : YD.surfaceSubtle,
                  border: "none",
                  color: messageText.trim() ? YD.primaryInk : YD.charcoalSubtle,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: messageText.trim() ? "pointer" : "not-allowed",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                Send Message
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {step === "message-sent" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: YD_RADIUS.control,
                  background: YD.mint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={22} color={YD.mintAccent} />
              </div>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                  Message saved (Prototype)
                </h2>
                <p style={{ fontSize: 13.5, fontWeight: 400, color: YD.charcoalMuted, margin: "2px 0 0" }}>
                  Your note for {expert.name} has been prepared.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="yd-pressable"
              style={{
                width: "100%",
                height: 44,
                borderRadius: YD_RADIUS.control,
                background: YD.primary,
                border: "none",
                color: YD.primaryInk,
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
