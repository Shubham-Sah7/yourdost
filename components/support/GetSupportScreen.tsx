"use client"

import React, { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import {
  PhoneViewport,
  FloatingBottomNav,
  SCROLL_BOTTOM_CLEARANCE,
  routeForNavTab,
  type AppNavTab,
} from "@/components/shared/MobileChrome"
import { useOptionalNavigationState } from "@/components/shared/NavigationStateProvider"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { triggerHaptic } from "@/lib/motion"
import {
  LiveChat3DIcon,
  EmailUs3DIcon,
  CallSupport3DIcon,
  HelpCenter3DIcon,
  VideoGuides3DIcon,
  SendFeedback3DIcon,
} from "./SupportIcons"

export type SupportNavTab = AppNavTab

type SupportSheetKey =
  | "chat"
  | "email"
  | "call"
  | "help"
  | "video"
  | "feedback"
  | null

interface SheetDetail {
  badge: string
  badgeBg: string
  badgeColor: string
  title: string
  subtitle: string
  description: string
  primaryLabel: string
  onPrimary?: "experts" | "close"
  icon: React.ReactNode
  tint: string
}

const SHEET_DETAILS: Record<Exclude<SupportSheetKey, null>, SheetDetail> = {
  chat: {
    badge: "Available Now",
    badgeBg: YD.primaryTint,
    badgeColor: YD.primaryText,
    title: "Live Chat Support",
    subtitle: "Private • Typical wait under 2 minutes",
    description:
      "Connect with a YourDOST support guide right away or switch directly to find a licensed psychologist.",
    primaryLabel: "Browse Psychologists",
    onPrimary: "experts",
    icon: <LiveChat3DIcon size={30} />,
    tint: YD.lavender,
  },
  email: {
    badge: "24h Response",
    badgeBg: YD.yellowPastel,
    badgeColor: YD.yellowText,
    title: "Email Support",
    subtitle: "care@yourdost.com • Private inbox",
    description:
      "Write to our care team anytime about account support, matching with an expert, or session scheduling.",
    primaryLabel: "Compose Message",
    onPrimary: "close",
    icon: <EmailUs3DIcon size={30} />,
    tint: YD.yellowPastel,
  },
  call: {
    badge: "24/7 Helpline",
    badgeBg: YD.mint,
    badgeColor: YD.mintText,
    title: "Call Support",
    subtitle: "Free & confidential • Immediate phone line",
    description:
      "Speak directly with a trained YourDOST support specialist over a private voice call.",
    primaryLabel: "Call Support Line",
    onPrimary: "close",
    icon: <CallSupport3DIcon size={30} />,
    tint: YD.mint,
  },
  help: {
    badge: "Guides & FAQs",
    badgeBg: YD.blue,
    badgeColor: "#284A7E",
    title: "Help Center",
    subtitle: "Answers on confidentiality, sessions & billing",
    description:
      "Explore step-by-step guides on booking appointments, choosing formats, and managing your wellness plan.",
    primaryLabel: "Browse Articles",
    onPrimary: "close",
    icon: <HelpCenter3DIcon size={30} />,
    tint: YD.blue,
  },
  video: {
    badge: "Step-by-Step",
    badgeBg: YD.primaryTint,
    badgeColor: YD.primaryText,
    title: "Video Guides",
    subtitle: "Short walkthroughs on getting started",
    description:
      "Watch quick walkthrough clips showing how online sessions, chat therapy, and self-help tools work.",
    primaryLabel: "Watch Walkthrough",
    onPrimary: "close",
    icon: <VideoGuides3DIcon size={30} />,
    tint: YD.lavender,
  },
  feedback: {
    badge: "We’re Listening",
    badgeBg: YD.pink,
    badgeColor: "#8C335D",
    title: "Send Feedback",
    subtitle: "Help shape your wellness experience",
    description:
      "Share thoughts about your support sessions or suggest improvements directly with our product team.",
    primaryLabel: "Submit Feedback",
    onPrimary: "close",
    icon: <SendFeedback3DIcon size={30} />,
    tint: YD.pink,
  },
}

interface GetSupportScreenProps {
  onNavigateTab?: (tab: SupportNavTab) => void
}

export default function GetSupportScreen({ onNavigateTab }: GetSupportScreenProps) {
  const router = useRouter()
  const navState = useOptionalNavigationState()
  const [activeSheet, setActiveSheet] = useState<SupportSheetKey>(null)

  function handleTabClick(tab: SupportNavTab) {
    navState?.beginTabTransition("support", tab)
    if (onNavigateTab) {
      onNavigateTab(tab)
      return
    }
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  return (
    <PhoneViewport>
      {/* ── Clean Top Bar (44×44 Back Target + SemiBold Title) ── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `4px ${YD_SPACE.pageX}px 8px`,
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={() => {
            triggerHaptic(6)
            handleTabClick("home")
          }}
          aria-label="Go back"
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
          <ChevronLeft size={20} color={YD.charcoal} strokeWidth={2.1} />
        </button>

        <h1
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: YD.charcoal,
            letterSpacing: "-0.3px",
            margin: 0,
          }}
        >
          Get Support
        </h1>

        <div style={{ width: 44, height: 44 }} aria-hidden="true" />
      </header>

      {/* ── Main Scrollable Bento Content ── */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          scrollbarWidth: "none",
        }}
      >
        <div
          style={{
            padding: `8px ${YD_SPACE.pageX}px ${SCROLL_BOTTOM_CLEARANCE}`,
            display: "flex",
            flexDirection: "column",
            gap: YD_SPACE.sectionGap,
          }}
        >
        {/* ── Hero Feature Card (18px Radius, Flat Pastel Lavender) ── */}
        <section
          aria-label="We are here to help you"
          style={{
            position: "relative",
            borderRadius: YD_RADIUS.feature,
            background: YD.lavender,
            overflow: "hidden",
            padding: "24px 138px 24px 20px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <h2
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: YD.charcoal,
                lineHeight: 1.15,
                letterSpacing: "-0.55px",
                margin: 0,
              }}
            >
              We’re here to help you
            </h2>

            <p
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: YD.charcoalMuted,
                lineHeight: 1.45,
                marginTop: 8,
                marginBottom: 16,
              }}
            >
              Get the support you need, whenever you need it.
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                setActiveSheet("chat")
              }}
              className="yd-pressable"
              style={{
                height: 44,
                padding: "0 18px",
                borderRadius: YD_RADIUS.control,
                background: YD.primary,
                color: YD.primaryInk,
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
              }}
            >
              Chat Now
              <ArrowRight size={15} strokeWidth={2.2} />
            </button>
          </div>

          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            <Image
              src="/images/yourdost/get-support.png"
              width={310}
              height={276}
              alt=""
              priority
              style={{
                width: 132,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </section>

        {/* ── Purposeful Asymmetric Bento Channels ── */}
        <section
          aria-label="Direct support channels"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: YD_SPACE.gridGap,
          }}
        >
          {/* Featured Full-Width Card: Live Chat */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("chat")
            }}
            className="yd-pressable"
            style={{
              gridColumn: "span 2",
              borderRadius: YD_RADIUS.card,
              background: YD.lavender,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              alignItems: "center",
              gap: 14,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <div style={{ flexShrink: 0 }}>
              <LiveChat3DIcon size={36} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 2px",
                }}
              >
                Live Chat
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Chat with our support team
              </p>
            </div>
            <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2.1} />
          </button>

          {/* 2-Up Row: Email Us & Call Support */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("email")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.yellowPastel,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 12,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <EmailUs3DIcon size={34} />
            <div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 4px",
                }}
              >
                Email Us
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Get a response in 24 hours
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("call")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.mint,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 12,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <CallSupport3DIcon size={34} />
            <div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 4px",
                }}
              >
                Call Support
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Talk to a support specialist
              </p>
            </div>
          </button>

          {/* 2-Up Row: Help Center & Video Guides */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("help")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.blue,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 12,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <HelpCenter3DIcon size={32} />
            <div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 4px",
                }}
              >
                Help Center
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Browse guides and FAQs
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("video")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.lavender,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 12,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <VideoGuides3DIcon size={32} />
            <div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 4px",
                }}
              >
                Video Guides
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Step-by-step video walkthroughs
              </p>
            </div>
          </button>

          {/* Full-Width Bottom Row: Send Feedback */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              setActiveSheet("feedback")
            }}
            className="yd-pressable"
            style={{
              gridColumn: "span 2",
              borderRadius: YD_RADIUS.card,
              background: YD.pink,
              border: "none",
              padding: YD_SPACE.cardPad,
              display: "flex",
              alignItems: "center",
              gap: 14,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <div style={{ flexShrink: 0 }}>
              <SendFeedback3DIcon size={36} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  lineHeight: 1.25,
                  margin: "0 0 2px",
                }}
              >
                Send Feedback
              </h3>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Share suggestions and help us improve
              </p>
            </div>

            <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2.1} />
          </button>
        </section>
        </div>
      </div>

      {/* ── Bottom Navigation ── */}
      <FloatingBottomNav activeTab="support" onSelectTab={handleTabClick} />

      {/* ── Support Channel Action Sheet ── */}
      {activeSheet && (
        <div
          onClick={() => setActiveSheet(null)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(30, 28, 40, 0.36)",
            zIndex: 20,
            display: "flex",
            alignItems: "flex-end",
            padding: "16px 16px max(16px, env(safe-area-inset-bottom))",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              borderRadius: YD_RADIUS.sheet,
              background: YD.white,
              padding: YD_SPACE.featurePad,
              border: `1px solid ${YD.border}`,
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
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  background: SHEET_DETAILS[activeSheet].badgeBg,
                  color: SHEET_DETAILS[activeSheet].badgeColor,
                  fontSize: 12,
                  fontWeight: 500,
                }}
              >
                {SHEET_DETAILS[activeSheet].badge}
              </span>

              <button
                type="button"
                onClick={() => setActiveSheet(null)}
                aria-label="Close"
                className="yd-pressable"
                style={{
                  width: 44,
                  height: 44,
                  margin: "-8px -8px 0 0",
                  borderRadius: YD_RADIUS.control,
                  background: "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} color={YD.charcoalMuted} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: YD_RADIUS.control,
                  background: SHEET_DETAILS[activeSheet].tint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {SHEET_DETAILS[activeSheet].icon}
              </div>
              <div>
                <h4
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: YD.charcoal,
                    margin: 0,
                  }}
                >
                  {SHEET_DETAILS[activeSheet].title}
                </h4>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: YD.primaryText,
                    margin: "2px 0 0",
                  }}
                >
                  {SHEET_DETAILS[activeSheet].subtitle}
                </p>
              </div>
            </div>

            <p
              style={{
                fontSize: 15,
                fontWeight: 400,
                color: YD.charcoalMuted,
                lineHeight: 1.5,
                margin: "0 0 18px",
              }}
            >
              {SHEET_DETAILS[activeSheet].description}
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                const goExperts = SHEET_DETAILS[activeSheet].onPrimary === "experts"
                setActiveSheet(null)
                if (goExperts) {
                  navState?.resetExpertBookingStep()
                  router.push("/experts")
                }
              }}
              className="yd-pressable"
              style={{
                width: "100%",
                height: 44,
                borderRadius: YD_RADIUS.control,
                background: YD.primary,
                color: YD.primaryInk,
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
              }}
            >
              {SHEET_DETAILS[activeSheet].primaryLabel}
            </button>
          </div>
        </div>
      )}
    </PhoneViewport>
  )
}
