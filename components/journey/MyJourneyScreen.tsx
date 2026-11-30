"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react"
import {
  PhoneViewport,
  FloatingBottomNav,
  SCROLL_BOTTOM_CLEARANCE,
  routeForNavTab,
  type AppNavTab,
} from "@/components/shared/MobileChrome"
import {
  useOptionalNavigationState,
  type MilestoneId,
  type TimeRange,
} from "@/components/shared/NavigationStateProvider"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import {
  SPRING_EASE,
  SPRING_POP,
  triggerHaptic,
  useAnimatedNumber,
  useInViewOnce,
  usePrefersReducedMotion,
} from "@/lib/motion"
import {
  FocusScoreIcon,
  JourneyDailyIcon,
  JourneyMindIcon,
  JourneySessionsIcon,
  JourneyStepIcon,
  JourneyToolsIcon,
} from "./JourneyIcons"
import { JourneyDetailView, type ActivityDetailId } from "./JourneyDetailView"

const PROGRESS_BY_RANGE: Record<
  TimeRange,
  {
    sessionsDone: number
    sessionsTotal: number
    tools: number
    focus: number
  }
> = {
  "This Month": { sessionsDone: 10, sessionsTotal: 30, tools: 6, focus: 88 },
  "This Week": { sessionsDone: 3, sessionsTotal: 7, tools: 4, focus: 91 },
  "All Time": { sessionsDone: 42, sessionsTotal: 60, tools: 9, focus: 85 },
}

const TIME_RANGES: TimeRange[] = ["This Month", "This Week", "All Time"]

interface Milestone {
  id: MilestoneId
  label: string
  done: boolean
  statusBadge: string
  summary: string
  ctaLabel: string
  targetActivity?: ActivityDetailId
  targetRoute?: "/experts" | "/self-help"
}

const MILESTONES: Milestone[] = [
  {
    id: "assessment",
    label: "Assessment",
    done: true,
    statusBadge: "Completed",
    summary: "Initial wellbeing assessment completed and logged in your profile.",
    ctaLabel: "View Assessment History",
    targetActivity: "assessments",
  },
  {
    id: "first-session",
    label: "First Session",
    done: true,
    statusBadge: "Completed",
    summary: "Completed your first confidential counselling session with a psychologist.",
    ctaLabel: "Explore Support",
    targetRoute: "/experts",
  },
  {
    id: "journaling-streak",
    label: "Journaling Streak",
    done: true,
    statusBadge: "Active · Today",
    summary: "Daily Journal last entry recorded today to build reflective consistency.",
    ctaLabel: "Open Journal History",
    targetActivity: "daily-journal",
  },
  {
    id: "next-goal",
    label: "Next Goal",
    done: false,
    statusBadge: "Up Next",
    summary: "Continue Mind Gym mindfulness or Stepathon movement to unlock your next milestone.",
    ctaLabel: "Explore Self Help",
    targetRoute: "/self-help",
  },
]

interface ActivityItem {
  id: Exclude<ActivityDetailId, "all-activity">
  title: string
  subtitle: string
  icon: React.ReactNode
}

const ACTIVITIES: ActivityItem[] = [
  {
    id: "daily-journal",
    title: "Daily Journal",
    subtitle: "Last entry: Today",
    icon: <JourneyDailyIcon size={19} />,
  },
  {
    id: "mind-gym",
    title: "Mind Gym",
    subtitle: "2 activities this week",
    icon: <JourneyMindIcon size={19} />,
  },
  {
    id: "stepathon",
    title: "Stepathon",
    subtitle: "10,513 steps this week",
    icon: <JourneyStepIcon size={19} />,
  },
]

interface StatInfoModal {
  badge: string
  title: string
  metric: string
  description: string
  actionLabel: string
  onAction: () => void
}

interface MyJourneyScreenProps {
  onNavigateTab?: (tab: AppNavTab) => void
}

export default function MyJourneyScreen({ onNavigateTab }: MyJourneyScreenProps) {
  const router = useRouter()
  const navState = useOptionalNavigationState()
  const reducedMotion = usePrefersReducedMotion()

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const dropdownRef = useRef<HTMLDivElement | null>(null)

  const [isScrolled, setIsScrolled] = useState(false)
  const [localTimeRange, setLocalTimeRange] = useState<TimeRange>("This Month")
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [localMilestoneId, setLocalMilestoneId] = useState<MilestoneId | null>(null)
  const [localActivity, setLocalActivity] = useState<ActivityDetailId | null>(null)
  const [statModal, setStatModal] = useState<StatInfoModal | null>(null)

  const timeRange = navState ? navState.journeyTimeRange : localTimeRange
  const activeMilestoneId = navState ? navState.journeyMilestoneId : localMilestoneId
  const selectedActivity = navState ? navState.journeySelectedActivity : localActivity

  function setTimeRange(next: TimeRange) {
    if (navState) {
      navState.setJourneyTimeRange(next)
    } else {
      setLocalTimeRange(next)
    }
  }

  function setActiveMilestoneId(
    next: MilestoneId | null | ((prev: MilestoneId | null) => MilestoneId | null)
  ) {
    if (navState) {
      navState.setJourneyMilestoneId(next)
    } else {
      setLocalMilestoneId(next)
    }
  }

  function setSelectedActivity(next: ActivityDetailId | null) {
    if (navState) {
      navState.setJourneySelectedActivity(next)
    } else {
      setLocalActivity(next)
    }
  }

  useEffect(() => {
    if (selectedActivity) return
    const el = scrollRef.current
    if (!el || !navState) return
    const saved = navState.getScrollTop("journey")
    if (saved > 0) el.scrollTop = saved
  }, [navState, selectedActivity])

  const [progressRef, progressVisible] = useInViewOnce<HTMLElement>(scrollRef, 0.12)
  const [timelineRef, timelineVisible] = useInViewOnce<HTMLElement>(scrollRef, 0.12)
  const [activityRef, activityVisible] = useInViewOnce<HTMLElement>(scrollRef, 0.05)

  const stats = PROGRESS_BY_RANGE[timeRange]
  const animatedSessions = useAnimatedNumber(stats.sessionsDone, progressVisible, 320)
  const animatedTools = useAnimatedNumber(stats.tools, progressVisible, 280)
  const animatedFocus = useAnimatedNumber(stats.focus, progressVisible, 340)

  const sessionPercent = Math.round((stats.sessionsDone / stats.sessionsTotal) * 100)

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
    if (tab === "journey" && selectedActivity) {
      setSelectedActivity(null)
      return
    }
    navState?.beginTabTransition("journey", tab)
    if (onNavigateTab) {
      onNavigateTab(tab)
      return
    }
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  function openActivity(id: ActivityDetailId) {
    triggerHaptic(8)
    setSelectedActivity(id)
  }

  const activeMilestone = activeMilestoneId
    ? MILESTONES.find((m) => m.id === activeMilestoneId) ?? null
    : null

  return (
    <PhoneViewport>
      {selectedActivity ? (
        <JourneyDetailView
          activityId={selectedActivity}
          onBack={() => setSelectedActivity(null)}
          onSelectActivity={(id) => setSelectedActivity(id)}
          onNavigateRoute={(route) => {
            navState?.beginTabTransition(
              "journey",
              route === "/self-help" ? "selfhelp" : "support"
            )
            router.push(route)
          }}
        />
      ) : (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            animation: reducedMotion ? "none" : `ydFadeIn 240ms ${SPRING_EASE} both`,
          }}
        >
          {/* ── Sticky Header ── */}
          <header
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "6px 16px 10px",
              flexShrink: 0,
              zIndex: 8,
              background: isScrolled ? YD.offWhite : "transparent",
              borderBottom: isScrolled
                ? `1px solid ${YD.border}`
                : "1px solid transparent",
              transition: "background 200ms ease, border-color 200ms ease",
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
              My Journey
            </h1>

            <div style={{ width: 44, height: 44 }} aria-hidden="true" />
          </header>

          {/* ── Scrollable Main Content ── */}
          <div
            ref={scrollRef}
            onScroll={(e) => {
              const top = e.currentTarget.scrollTop
              setIsScrolled(top > 6)
              navState?.setScrollTop("journey", top)
            }}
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
            {/* ── Hero Bento Card (Flat Light Lavender, Zero Gradient) ── */}
            <section
              aria-label="Your well-being journey"
              style={{
                position: "relative",
                borderRadius: YD_RADIUS.feature,
                background: YD.lavender,
                overflow: "hidden",
                padding: "24px 150px 24px 20px",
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
                  well-being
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
                    maxWidth: 186,
                  }}
                >
                  Track your progress, build healthy habits and see how far you’ve come.
                </p>
              </div>

              <div
                style={{
                  position: "absolute",
                  right: 2,
                  bottom: 0,
                  zIndex: 1,
                  pointerEvents: "none",
                  animation: reducedMotion ? "none" : `ydHeroScale 240ms ${SPRING_POP} 40ms both`,
                }}
              >
                <Image
                  src="/images/yourdost/my-journey.png"
                  width={326}
                  height={242}
                  alt=""
                  priority
                  style={{
                    width: 146,
                    height: "auto",
                    display: "block",
                  }}
                />
              </div>
            </section>

            {/* ── Your Progress (3-Card Bento Metric Strip) ── */}
            <section
              ref={progressRef}
              aria-label="Your progress"
              style={{
                position: "relative",
                zIndex: dropdownOpen ? 12 : 1,
                opacity: progressVisible ? 1 : 0,
                transform: progressVisible ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 220ms ${SPRING_EASE} 30ms, transform 220ms ${SPRING_EASE} 30ms`,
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

                {/* Time Range Dropdown */}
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
                      aria-label="Select progress time range"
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
                      {TIME_RANGES.map((range) => {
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
                              transition: "background 180ms ease",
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
                {/* Metric 1: Sessions (Light Lavender) */}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(8)
                    setStatModal({
                      badge: timeRange,
                      title: "Counselling & Wellness Sessions",
                      metric: `${stats.sessionsDone}/${stats.sessionsTotal}`,
                      description: `${stats.sessionsDone} of ${stats.sessionsTotal} sessions completed (${sessionPercent}%) during ${timeRange.toLowerCase()}.`,
                      actionLabel: "Open Get Support",
                      onAction: () => {
                        setStatModal(null)
                        navState?.beginTabTransition("journey", "support")
                        router.push("/experts")
                      },
                    })
                  }}
                  className="yd-pressable"
                  style={{
                    borderRadius: YD_RADIUS.card,
                    background: YD.lavender,
                    border: "none",
                    padding: "14px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    textAlign: "left",
                    cursor: "pointer",
                    opacity: progressVisible ? 1 : 0,
                    transform: progressVisible ? "translateY(0)" : "translateY(8px)",
                    transition: `opacity 220ms ${SPRING_EASE} 40ms, transform 220ms ${SPRING_EASE} 40ms`,
                  }}
                >
                  <JourneySessionsIcon size={24} />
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
                      {animatedSessions}/{stats.sessionsTotal}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted, marginTop: 4 }}>
                      Sessions
                    </div>
                  </div>
                </button>

                {/* Metric 2: Tools Used (Soft Pastel Yellow) */}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(8)
                    setStatModal({
                      badge: timeRange,
                      title: "Self-Help Tools Used",
                      metric: `${stats.tools} tools`,
                      description: `You engaged with ${stats.tools} YourDOST self-help tools in ${timeRange.toLowerCase()}.`,
                      actionLabel: "Explore Self Help",
                      onAction: () => {
                        setStatModal(null)
                        router.push("/self-help")
                      },
                    })
                  }}
                  className="yd-pressable"
                  style={{
                    borderRadius: YD_RADIUS.card,
                    background: YD.yellowPastel,
                    border: "none",
                    padding: "14px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    textAlign: "left",
                    cursor: "pointer",
                    opacity: progressVisible ? 1 : 0,
                    transform: progressVisible ? "translateY(0)" : "translateY(8px)",
                    transition: `opacity 220ms ${SPRING_EASE} 80ms, transform 220ms ${SPRING_EASE} 80ms`,
                  }}
                >
                  <JourneyToolsIcon size={24} />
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
                      {animatedTools}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted, marginTop: 4 }}>
                      Tools Used
                    </div>
                  </div>
                </button>

                {/* Metric 3: Focus Score (Mint Green) */}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(8)
                    setStatModal({
                      badge: timeRange,
                      title: "Mindfulness & Focus Score",
                      metric: `${stats.focus}%`,
                      description: `Your recorded focus score is ${stats.focus}% for ${timeRange.toLowerCase()}.`,
                      actionLabel: "View Mind Gym",
                      onAction: () => {
                        setStatModal(null)
                        setSelectedActivity("mind-gym")
                      },
                    })
                  }}
                  className="yd-pressable"
                  style={{
                    borderRadius: YD_RADIUS.card,
                    background: YD.mint,
                    border: "none",
                    padding: "14px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    textAlign: "left",
                    cursor: "pointer",
                    opacity: progressVisible ? 1 : 0,
                    transform: progressVisible ? "translateY(0)" : "translateY(8px)",
                    transition: `opacity 220ms ${SPRING_EASE} 120ms, transform 220ms ${SPRING_EASE} 120ms`,
                  }}
                >
                  <FocusScoreIcon size={24} />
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
                      {animatedFocus}%
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalMuted, marginTop: 4 }}>
                      Focus Score
                    </div>
                  </div>
                </button>
              </div>
            </section>

            {/* ── Journey Highlights (Interactive Milestone Stepper Bento Card) ── */}
            <section
              ref={timelineRef}
              aria-label="Journey highlights"
              style={{
                opacity: timelineVisible ? 1 : 0,
                transform: timelineVisible ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 220ms ${SPRING_EASE} 60ms, transform 220ms ${SPRING_EASE} 60ms`,
              }}
            >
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
                    Journey Highlights
                  </h3>

                  <button
                    type="button"
                    aria-label={
                      activeMilestone ? "Collapse milestone details" : "Inspect milestone highlights"
                    }
                    onClick={() => {
                      triggerHaptic(6)
                      setActiveMilestoneId((curr) => (curr ? null : MILESTONES[0].id))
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

                {/* 4-Step Interactive Horizontal Timeline */}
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

                  {MILESTONES.map((step, index) => {
                    const isSelected = activeMilestoneId === step.id
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => {
                          triggerHaptic(8)
                          setActiveMilestoneId((curr) => (curr === step.id ? null : step.id))
                        }}
                        aria-expanded={isSelected}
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
                            transform: !timelineVisible
                              ? "scale(0.88)"
                              : isSelected
                                ? "scale(1.06)"
                                : "scale(1)",
                            transition: `transform 200ms ${SPRING_POP} ${40 + index * 45}ms`,
                          }}
                        >
                          {step.done && (
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                              <path
                                d="M3 7.3L5.7 10L11 4.5"
                                stroke={YD.primaryInk}
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray={18}
                                strokeDashoffset={timelineVisible ? 0 : 18}
                                style={{
                                  transition: `stroke-dashoffset 220ms ${SPRING_EASE} ${80 + index * 50}ms`,
                                }}
                              />
                            </svg>
                          )}
                        </div>

                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: isSelected || step.done ? 600 : 500,
                            color: isSelected
                              ? YD.primaryText
                              : step.done
                                ? YD.charcoal
                                : YD.charcoalMuted,
                            textAlign: "center",
                            lineHeight: 1.25,
                            maxWidth: 82,
                            transition: "color 180ms ease",
                          }}
                        >
                          {step.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Expandable Related Milestone History Drawer */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: activeMilestone ? "1fr" : "0fr",
                    opacity: activeMilestone ? 1 : 0,
                    transition: `grid-template-rows 220ms ${SPRING_EASE}, opacity 180ms ease`,
                  }}
                >
                  <div style={{ overflow: "hidden" }}>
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
                            if (activeMilestone.targetActivity) {
                              openActivity(activeMilestone.targetActivity)
                            } else if (activeMilestone.targetRoute) {
                              navState?.beginTabTransition(
                                "journey",
                                activeMilestone.targetRoute === "/self-help"
                                  ? "selfhelp"
                                  : "support"
                              )
                              router.push(activeMilestone.targetRoute)
                            }
                          }}
                          className="yd-pressable"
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
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          {activeMilestone.ctaLabel}
                          <ArrowRight size={14} className="yd-activity-arrow" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* ── My Activity List ── */}
            <section
              ref={activityRef}
              aria-label="My activity"
              style={{
                opacity: activityVisible ? 1 : 0,
                transform: activityVisible ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 220ms ${SPRING_EASE} 80ms, transform 220ms ${SPRING_EASE} 80ms`,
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
                  My Activity
                </h2>

                <button
                  type="button"
                  onClick={() => openActivity("all-activity")}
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
                  <ArrowRight size={14} strokeWidth={2.2} className="yd-activity-arrow" />
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {ACTIVITIES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openActivity(item.id)}
                    className="yd-pressable"
                    style={{
                      width: "100%",
                      borderRadius: YD_RADIUS.card,
                      background: YD.white,
                      border: `1px solid ${YD.border}`,
                      padding: "14px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      textAlign: "left",
                      cursor: "pointer",
                      opacity: activityVisible ? 1 : 0,
                      transform: activityVisible ? "translateY(0)" : "translateY(8px)",
                      transition: `opacity 200ms ${SPRING_EASE} ${40 + idx * 35}ms, transform 200ms ${SPRING_EASE} ${40 + idx * 35}ms`,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: YD_RADIUS.control,
                        background: YD.lavender,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3
                        style={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: YD.charcoal,
                          letterSpacing: "-0.2px",
                          margin: "0 0 2px",
                        }}
                      >
                        {item.title}
                      </h3>
                      <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, margin: 0 }}>
                        {item.subtitle}
                      </p>
                    </div>

                    <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2} className="yd-activity-arrow" />
                  </button>
                ))}
              </div>
            </section>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Pill Bottom Navigation ── */}
      <FloatingBottomNav activeTab="journey" onSelectTab={handleTabClick} />

      {/* ── Subtle Stat Detail Modal ── */}
      {statModal && (
        <div
          onClick={() => setStatModal(null)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(32, 30, 43, 0.34)",
            zIndex: 20,
            display: "flex",
            alignItems: "flex-end",
            padding: "16px 16px max(16px, env(safe-area-inset-bottom))",
            animation: reducedMotion ? "none" : "ydFadeIn 180ms ease both",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              borderRadius: YD_RADIUS.sheet,
              background: YD.white,
              padding: "20px 20px 22px",
              boxShadow: "0 10px 28px rgba(32, 30, 43, 0.1)",
              animation: reducedMotion ? "none" : `ydFadeUp 200ms ${SPRING_EASE} both`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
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
                {statModal.badge}
              </span>

              <button
                type="button"
                onClick={() => setStatModal(null)}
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

            <div style={{ fontSize: 28, fontWeight: 700, color: YD.primaryText, letterSpacing: "-0.5px", marginBottom: 4 }}>
              {statModal.metric}
            </div>

            <h4 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: "0 0 6px", letterSpacing: "-0.2px" }}>
              {statModal.title}
            </h4>

            <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.5, margin: "0 0 18px" }}>
              {statModal.description}
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                statModal.onAction()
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
              {statModal.actionLabel}
            </button>
          </div>
        </div>
      )}
    </PhoneViewport>
  )
}
