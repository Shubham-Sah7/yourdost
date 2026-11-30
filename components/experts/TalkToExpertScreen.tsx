"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import {
  BookSessionCardIcon,
  ChatSupportCardIcon,
  SupportSessionsMetricIcon,
  SupportTimeMetricIcon,
  SupportWellbeingMetricIcon,
} from "./ExpertIcons"
import {
  PhoneViewport,
  FloatingBottomNav,
  SCROLL_BOTTOM_CLEARANCE,
  routeForNavTab,
  type AppNavTab,
} from "@/components/shared/MobileChrome"
import { useOptionalNavigationState } from "@/components/shared/NavigationStateProvider"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import {
  SPRING_EASE,
  SPRING_POP,
  triggerHaptic,
  useAnimatedNumber,
  useInViewOnce,
  usePrefersReducedMotion,
} from "@/lib/motion"

type SupportTimeRange = "All Time" | "This Month" | "Last 30 Days"

const SUPPORT_STATS: Record<
  SupportTimeRange,
  { sessions: number; talkTime: string; wellbeingPct: number }
> = {
  "All Time": { sessions: 6, talkTime: "3h 20m", wellbeingPct: 82 },
  "This Month": { sessions: 2, talkTime: "1h 15m", wellbeingPct: 86 },
  "Last 30 Days": { sessions: 3, talkTime: "1h 45m", wellbeingPct: 84 },
}

const SUPPORT_RANGES: SupportTimeRange[] = ["All Time", "This Month", "Last 30 Days"]

type MilestoneId = "find-expert" | "book-session" | "attend-session" | "track-progress"

interface SupportMilestone {
  id: MilestoneId
  label: string
  done: boolean
  statusBadge: string
  summary: string
  ctaLabel: string
  targetRoute: "/experts" | "/my-journey"
}

const SUPPORT_MILESTONES: SupportMilestone[] = [
  {
    id: "find-expert",
    label: "Find Expert",
    done: true,
    statusBadge: "Completed",
    summary: "Matched with Dr. Riya Sharma, Clinical Psychologist, based on your focus areas.",
    ctaLabel: "Browse All Experts",
    targetRoute: "/experts",
  },
  {
    id: "book-session",
    label: "Book Session",
    done: true,
    statusBadge: "Completed",
    summary: "Your upcoming session is scheduled for Tue, 12 Dec at 5:00 PM.",
    ctaLabel: "Book Another Slot",
    targetRoute: "/experts",
  },
  {
    id: "attend-session",
    label: "Attend Session",
    done: true,
    statusBadge: "Completed · 6x",
    summary: "Completed 6 confidential sessions with 3h 20m total talk time logged.",
    ctaLabel: "View Specialists",
    targetRoute: "/experts",
  },
  {
    id: "track-progress",
    label: "Track Progress",
    done: false,
    statusBadge: "In Progress",
    summary: "Continue recording check-ins and session reflections in My Journey.",
    ctaLabel: "Open My Journey",
    targetRoute: "/my-journey",
  },
]

export default function TalkToExpertScreen() {
  const router = useRouter()
  const navState = useOptionalNavigationState()
  const reducedMotion = usePrefersReducedMotion()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const [timeRange, setTimeRange] = useState<SupportTimeRange>("All Time")
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [activeMilestoneId, setActiveMilestoneId] = useState<MilestoneId | null>(null)

  const [progressRef, progressVisible] = useInViewOnce<HTMLElement>(scrollRef, 0.1)
  const [timelineRef, timelineVisible] = useInViewOnce<HTMLElement>(scrollRef, 0.1)

  const stats = SUPPORT_STATS[timeRange]
  const animatedSessions = useAnimatedNumber(stats.sessions, progressVisible, 300)
  const animatedWellbeing = useAnimatedNumber(stats.wellbeingPct, progressVisible, 320)

  useEffect(() => {
    if (!dropdownOpen) return
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDropdownOpen(false)
    }
    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [dropdownOpen])

  function handleTabClick(tab: AppNavTab) {
    navState?.beginTabTransition("support", tab)
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  const activeMilestone = activeMilestoneId
    ? SUPPORT_MILESTONES.find((m) => m.id === activeMilestoneId) ?? null
    : null

  return (
    <PhoneViewport>
      {/* ── Minimal Screen Header ── */}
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
            router.push("/")
          }}
          aria-label="Back to Home"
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
          Talk to an Expert
        </h1>

        <div style={{ width: 44, height: 44 }} aria-hidden="true" />
      </header>

      {/* ── Scrollable Content ── */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          scrollbarWidth: "none",
        }}
      >
        <div
          style={{
            padding: `2px 16px ${SCROLL_BOTTOM_CLEARANCE}`,
            display: "flex",
            flexDirection: "column",
            gap: YD_SPACE.sectionGap,
          }}
        >
        {/* ── Hero Card ("Your support journey") ── */}
        <section
          aria-label="Your support journey"
          style={{
            position: "relative",
            borderRadius: YD_RADIUS.feature,
            background: YD.lavender,
            overflow: "hidden",
            padding: "28px 148px 28px 20px",
            flexShrink: 0,
            animation: reducedMotion ? "none" : `ydFadeUp 220ms ${SPRING_EASE} both`,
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
                fontSize: 24,
                fontWeight: 700,
                color: YD.charcoal,
                lineHeight: 1.12,
                letterSpacing: "-0.4px",
                margin: 0,
              }}
            >
              Your
              <br />
              support
              <br />
              journey
            </h2>

            <p
              style={{
                fontSize: 14,
                fontWeight: 400,
                color: YD.charcoalMuted,
                lineHeight: 1.45,
                margin: "8px 0 0",
                maxWidth: 190,
              }}
            >
              From finding the right expert to feeling better — track your progress here.
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              zIndex: 1,
              pointerEvents: "none",
              animation: reducedMotion ? "none" : `ydHeroScale 240ms ${SPRING_POP} 40ms both`,
            }}
          >
            <Image
              src="/images/yourdost/get-support.png"
              width={310}
              height={276}
              alt=""
              priority
              style={{
                width: 144,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </section>

        {/* ── Your Progress (3-Card Metric Strip + All Time Dropdown) ── */}
        <section
          ref={progressRef}
          aria-label="Your support progress"
          style={{
            position: "relative",
            zIndex: dropdownOpen ? 12 : 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: YD_SPACE.gridGap,
            }}
          >
            <h2
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: YD.charcoal,
                letterSpacing: "-0.3px",
                margin: 0,
              }}
            >
              Your Progress
            </h2>

            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                onClick={() => {
                  triggerHaptic(6)
                  setDropdownOpen((o) => !o)
                }}
                className="yd-pressable"
                style={{
                  minHeight: 36,
                  padding: "6px 12px",
                  borderRadius: YD_RADIUS.control,
                  background: YD.white,
                  border: `1px solid ${YD.border}`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: YD.charcoal,
                  cursor: "pointer",
                }}
              >
                {timeRange}
                <ChevronDown
                  size={14}
                  strokeWidth={2.2}
                  color={YD.charcoal}
                  style={{
                    transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: `transform 200ms ${SPRING_EASE}`,
                  }}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Select time range"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    right: 0,
                    minWidth: 140,
                    borderRadius: YD_RADIUS.card,
                    background: YD.white,
                    border: `1px solid ${YD.border}`,
                    boxShadow: "0 8px 20px rgba(32, 30, 43, 0.08)",
                    padding: 6,
                    zIndex: 25,
                    transformOrigin: "top right",
                    animation: reducedMotion ? "none" : `ydDropdownIn 180ms ${SPRING_POP} both`,
                  }}
                >
                  {SUPPORT_RANGES.map((range) => {
                    const selected = range === timeRange
                    return (
                      <button
                        key={range}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          triggerHaptic(8)
                          setTimeRange(range)
                          setDropdownOpen(false)
                        }}
                        style={{
                          width: "100%",
                          minHeight: 36,
                          padding: "8px 10px",
                          borderRadius: 8,
                          background: selected ? YD.primaryTint : "transparent",
                          border: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 13,
                          fontWeight: selected ? 600 : 500,
                          color: selected ? YD.charcoal : YD.charcoalMuted,
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        {range}
                        {selected && <Check size={14} color={YD.primaryText} strokeWidth={2.4} />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
            }}
          >
            {/* Card 1: Sessions Completed */}
            <div
              style={{
                borderRadius: YD_RADIUS.card,
                background: YD.lavender,
                padding: "14px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <SupportSessionsMetricIcon size={24} />
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: YD.charcoal,
                    letterSpacing: "-0.3px",
                    lineHeight: 1.15,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {animatedSessions}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: YD.charcoalMuted,
                    lineHeight: 1.3,
                    marginTop: 4,
                  }}
                >
                  Sessions
                  <br />
                  Completed
                </div>
              </div>
            </div>

            {/* Card 2: Total Talk Time */}
            <div
              style={{
                borderRadius: YD_RADIUS.card,
                background: YD.yellowPastel,
                padding: "14px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <SupportTimeMetricIcon size={24} />
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: YD.charcoal,
                    letterSpacing: "-0.3px",
                    lineHeight: 1.15,
                    whiteSpace: "nowrap",
                  }}
                >
                  {stats.talkTime}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: YD.charcoalMuted,
                    lineHeight: 1.3,
                    marginTop: 4,
                  }}
                >
                  Total Talk Time
                </div>
              </div>
            </div>

            {/* Card 3: Well-being Improvement */}
            <div
              style={{
                borderRadius: YD_RADIUS.card,
                background: YD.mint,
                padding: "14px 10px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <SupportWellbeingMetricIcon size={24} />
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: YD.charcoal,
                    letterSpacing: "-0.3px",
                    lineHeight: 1.15,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {animatedWellbeing}%
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: YD.charcoalMuted,
                    lineHeight: 1.3,
                    marginTop: 4,
                  }}
                >
                  Well-being
                  <br />
                  Improvement
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Your Support Journey Stepper Card ── */}
        <section ref={timelineRef} aria-label="Your support journey milestones">
          <div
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.lavender,
              padding: "16px 14px",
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
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  letterSpacing: "-0.2px",
                  margin: 0,
                }}
              >
                Your Support Journey
              </h3>

              <button
                type="button"
                aria-label="Toggle support milestone details"
                onClick={() => {
                  triggerHaptic(6)
                  setActiveMilestoneId((curr) => (curr ? null : SUPPORT_MILESTONES[0].id))
                }}
                className="yd-pressable"
                style={{
                  width: 44,
                  height: 44,
                  margin: "-8px -8px -8px 0",
                  background: "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 10,
                    background: YD.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ChevronRight
                    size={15}
                    color={YD.charcoal}
                    strokeWidth={2.2}
                    style={{
                      transform: activeMilestone ? "rotate(90deg)" : "rotate(0deg)",
                      transition: `transform 200ms ${SPRING_EASE}`,
                    }}
                  />
                </span>
              </button>
            </div>

            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 11,
                  left: "12.5%",
                  right: "12.5%",
                  height: 2,
                  background: YD.lavenderBorder,
                  zIndex: 0,
                }}
              >
                <div
                  style={{
                    width: timelineVisible ? "66.6%" : "0%",
                    height: "100%",
                    background: YD.primary,
                    borderRadius: 2,
                    transition: `width 240ms ${SPRING_EASE} 80ms`,
                  }}
                />
              </div>

              {SUPPORT_MILESTONES.map((step, index) => {
                const isSelected = activeMilestoneId === step.id
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(8)
                      setActiveMilestoneId((curr) => (curr === step.id ? null : step.id))
                    }}
                    className="yd-pressable"
                    style={{
                      position: "relative",
                      zIndex: 1,
                      minHeight: 44,
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: step.done ? YD.primary : YD.white,
                        border: isSelected
                          ? `2px solid ${YD.charcoal}`
                          : step.done
                            ? `1.5px solid ${YD.primaryBorder}`
                            : `2px solid ${YD.lavenderFill}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: `transform 200ms ${SPRING_POP} ${index * 45}ms`,
                      }}
                    >
                      {step.done && <Check size={12} color={YD.primaryInk} strokeWidth={2.6} />}
                    </div>

                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: isSelected || step.done ? 600 : 500,
                        color: isSelected ? YD.primaryText : YD.charcoal,
                        textAlign: "center",
                        lineHeight: 1.25,
                      }}
                    >
                      {step.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {activeMilestone && (
              <div
                style={{
                  marginTop: 12,
                  padding: 14,
                  borderRadius: YD_RADIUS.control,
                  background: YD.white,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: YD.charcoal }}>
                    {activeMilestone.label}
                  </span>
                  <span
                    style={{
                      padding: "3px 8px",
                      borderRadius: 8,
                      background: activeMilestone.done ? YD.mint : YD.yellowPastel,
                      color: activeMilestone.done ? YD.mintText : YD.yellowText,
                      fontSize: 12,
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {activeMilestone.statusBadge}
                  </span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.45, margin: 0 }}>
                  {activeMilestone.summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(8)
                    router.push(activeMilestone.targetRoute)
                  }}
                  style={{
                    alignSelf: "flex-start",
                    height: 44,
                    padding: "0 16px",
                    borderRadius: YD_RADIUS.control,
                    background: YD.primary,
                    color: YD.primaryInk,
                    fontSize: 14,
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {activeMilestone.ctaLabel}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── Your Sessions ── */}
        <section aria-label="Your sessions">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: YD_SPACE.gridGap,
            }}
          >
            <h2
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: YD.charcoal,
                letterSpacing: "-0.3px",
                margin: 0,
              }}
            >
              Your Sessions
            </h2>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(6)
                navState?.resetExpertBookingStep()
                router.push("/experts")
              }}
              className="yd-pressable"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                minHeight: 44,
                background: "none",
                border: "none",
                fontSize: 13,
                fontWeight: 600,
                color: YD.primaryText,
                cursor: "pointer",
                padding: "0 2px",
              }}
            >
              View All
              <ArrowRight size={14} strokeWidth={2.2} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              navState?.resetExpertBookingStep()
              router.push("/experts")
            }}
            className="yd-pressable"
            style={{
              width: "100%",
              borderRadius: YD_RADIUS.card,
              background: YD.white,
              border: `1px solid ${YD.border}`,
              padding: "14px 12px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <Image
              src="/images/yourdost/expert-riya-sharma.png"
              width={128}
              height={128}
              alt="Dr. Riya Sharma"
              style={{
                width: 44,
                height: 44,
                borderRadius: YD_RADIUS.control,
                objectFit: "cover",
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: YD.charcoal,
                  letterSpacing: "-0.2px",
                  lineHeight: 1.25,
                }}
              >
                Dr. Riya Sharma
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  marginTop: 2,
                }}
              >
                Clinical Psychologist
              </div>
            </div>

            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: YD.charcoalMuted,
                }}
              >
                Next Session
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: YD.charcoal,
                  marginTop: 2,
                  whiteSpace: "nowrap",
                }}
              >
                Tue, 12 Dec • 5:00 PM
              </div>
            </div>

            <ChevronRight size={16} color={YD.charcoalMuted} strokeWidth={2} style={{ flexShrink: 0 }} />
          </button>
        </section>

        {/* ── Bottom 2-Column Action Bento Strip ── */}
        <section
          aria-label="Quick expert actions"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: YD_SPACE.gridGap,
          }}
        >
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              navState?.resetExpertBookingStep()
              router.push("/experts")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.yellowPastel,
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              textAlign: "left",
              border: "none",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <BookSessionCardIcon size={28} />
              <ChevronRight size={16} color={YD.charcoalMuted} strokeWidth={2.2} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  letterSpacing: "-0.2px",
                  lineHeight: 1.25,
                }}
              >
                Book a Session
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  marginTop: 4,
                }}
              >
                Find a convenient time with your expert
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerHaptic(8)
              navState?.setExpertFlow((prev) => ({
                ...prev,
                step: "discovery",
                connectSheetOpen: false,
                selectedFormat: "Chat",
                showFilters: true,
              }))
              router.push("/experts?format=Chat")
            }}
            className="yd-pressable"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.mint,
              padding: YD_SPACE.cardPad,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              textAlign: "left",
              border: "none",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <ChatSupportCardIcon size={28} />
              <ChevronRight size={16} color={YD.charcoalMuted} strokeWidth={2.2} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: YD.charcoal,
                  letterSpacing: "-0.2px",
                  lineHeight: 1.25,
                }}
              >
                Chat with Support
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.4,
                  marginTop: 4,
                }}
              >
                Need help with your session or expert?
              </div>
            </div>
          </button>
        </section>
        </div>
      </div>

      {/* ── Floating Pill Bottom Navigation ── */}
      <FloatingBottomNav activeTab="support" onSelectTab={handleTabClick} />
    </PhoneViewport>
  )
}
