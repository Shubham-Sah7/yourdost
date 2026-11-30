"use client"

import React, { useEffect, useRef, useState } from "react"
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
import {
  useOptionalNavigationState,
  type SelfHelpSheetKey,
} from "@/components/shared/NavigationStateProvider"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { triggerHaptic } from "@/lib/motion"
import {
  MeditationLotusIcon,
  BreathingWaveIcon,
  SleepMoonIcon,
  JournalingPadIcon,
  ResourceLibraryIcon,
} from "./SelfHelpIcons"

interface SheetMeta {
  badge: string
  title: string
  metaLine: string
  description: string
  cta: string
  icon: React.ReactNode
  tint: string
}

const SHEET_CONTENT: Record<Exclude<SelfHelpSheetKey, null>, SheetMeta> = {
  explore: {
    badge: "Recommended Today",
    title: "Daily Mind Gym",
    metaLine: "5 min guided reset • Audio & interactive",
    description:
      "Start with a gentle check-in, calming breathwork, or a quick guided meditation tailored to how you feel.",
    cta: "Start 5-Min Reset",
    icon: <MeditationLotusIcon size={26} />,
    tint: YD.lavender,
  },
  meditation: {
    badge: "Mindfulness",
    title: "Meditation",
    metaLine: "8 guided sessions • 3 to 15 mins",
    description:
      "Quiet racing thoughts, ease overwhelm, and rebuild calm focus with beginner-friendly audio sessions.",
    cta: "Play Calm Focus",
    icon: <MeditationLotusIcon size={26} />,
    tint: YD.yellowPastel,
  },
  breathing: {
    badge: "Stress Relief",
    title: "Breathing Exercises",
    metaLine: "Box Breathing • 4-7-8 • Physiological Sigh",
    description:
      "Follow a gentle visual pacer to slow your heart rate and ground your nervous system in under two minutes.",
    cta: "Begin Breathing Pacer",
    icon: <BreathingWaveIcon size={26} />,
    tint: YD.mint,
  },
  sleep: {
    badge: "Wind Down",
    title: "Sleep Support",
    metaLine: "Nighttime body scan • Sleep soundscapes",
    description:
      "Release tension from the day with soothing wind-down audio and structured sleep hygiene exercises.",
    cta: "Start Wind-Down",
    icon: <SleepMoonIcon size={26} />,
    tint: YD.blue,
  },
  journaling: {
    badge: "Self Reflection",
    title: "Journaling",
    metaLine: "Daily Journal • Gratitude • Vent It Out",
    description:
      "Untangle complex emotions through private guided prompts or free-form reflective writing.",
    cta: "Open Journal",
    icon: <JournalingPadIcon size={26} />,
    tint: YD.pink,
  },
  library: {
    badge: "Curated by Experts",
    title: "Resource Library",
    metaLine: "Articles, guides & psychologist-authored videos",
    description:
      "Explore practical, evidence-informed reads on stress, burnout, relationships, sleep, and emotional resilience.",
    cta: "Browse Articles & Videos",
    icon: <ResourceLibraryIcon size={26} />,
    tint: YD.lavender,
  },
}

interface SelfHelpCardItem {
  id: Exclude<SelfHelpSheetKey, null | "explore" | "library">
  title: string
  subtitle: string
  bg: string
  icon: React.ReactNode
}

const SELF_HELP_CARDS: SelfHelpCardItem[] = [
  {
    id: "meditation",
    title: "Meditation",
    subtitle: "Relax, focus and feel calmer",
    bg: YD.yellowPastel,
    icon: <MeditationLotusIcon size={32} />,
  },
  {
    id: "breathing",
    title: "Breathing Exercises",
    subtitle: "Simple tools to reduce stress",
    bg: YD.mint,
    icon: <BreathingWaveIcon size={32} />,
  },
  {
    id: "sleep",
    title: "Sleep Support",
    subtitle: "Guided tools for better sleep",
    bg: YD.blue,
    icon: <SleepMoonIcon size={32} />,
  },
  {
    id: "journaling",
    title: "Journaling",
    subtitle: "Reflect, express and gain clarity",
    bg: YD.pink,
    icon: <JournalingPadIcon size={32} />,
  },
]

interface SelfHelpScreenProps {
  onNavigateTab?: (tab: AppNavTab) => void
}

export default function SelfHelpScreen({ onNavigateTab }: SelfHelpScreenProps) {
  const router = useRouter()
  const navState = useOptionalNavigationState()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [localSheet, setLocalSheet] = useState<SelfHelpSheetKey>(null)

  const activeSheet = navState ? navState.selfHelpSheet : localSheet

  function setActiveSheet(next: SelfHelpSheetKey) {
    if (navState) {
      navState.setSelfHelpSheet(next)
    } else {
      setLocalSheet(next)
    }
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el || !navState) return
    const saved = navState.getScrollTop("selfhelp")
    if (saved > 0) el.scrollTop = saved
  }, [navState])

  function handleTabClick(tab: AppNavTab) {
    navState?.beginTabTransition("selfhelp", tab)
    if (onNavigateTab) {
      onNavigateTab(tab)
      return
    }
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  return (
    <PhoneViewport>
      {/* ── Top Bar ── */}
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
          Self Help
        </h1>

        <div style={{ width: 44, height: 44 }} aria-hidden="true" />
      </header>

      {/* ── Main Content Area ── */}
      <div
        ref={scrollRef}
        onScroll={(e) => navState?.setScrollTop("selfhelp", e.currentTarget.scrollTop)}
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
        {/* ── Hero Feature Card (18px Radius, Flat Pastel, Zero Borders) ── */}
        <section
          aria-label="Self help introduction"
          style={{
            position: "relative",
            borderRadius: YD_RADIUS.feature,
            background: YD.lavender,
            overflow: "hidden",
            padding: "28px 134px 28px 20px",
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
                fontSize: 22,
                fontWeight: 700,
                color: YD.charcoal,
                lineHeight: 1.18,
                letterSpacing: "-0.45px",
                margin: 0,
              }}
            >
              Take care of your mind, at your own pace.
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
              Explore tools and resources to feel better, every day.
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                setActiveSheet("explore")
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
              Explore Now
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
              src="/images/yourdost/self-help.png"
              width={304}
              height={300}
              alt=""
              priority
              style={{
                width: 124,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </section>

        {/* ── 2×2 Flat Pastel Bento Cards (Zero Nested Icon Boxes) ── */}
        <section aria-label="Self-help tools">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: YD_SPACE.gridGap,
            }}
          >
            {SELF_HELP_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setActiveSheet(card.id)
                }}
                className="yd-pressable"
                style={{
                  borderRadius: YD_RADIUS.card,
                  background: card.bg,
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
                {card.icon}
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
                    {card.title}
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
                    {card.subtitle}
                  </p>
                </div>
              </button>
            ))}

            {/* ── Full-Width Resource Library Card ── */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                setActiveSheet("library")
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
                <ResourceLibraryIcon size={34} />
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
                  Resource Library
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
                  Articles, guides and expert tips
                </p>
              </div>

              <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2.1} />
            </button>
          </div>
        </section>
        </div>
      </div>

      {/* ── Bottom Navigation ── */}
      <FloatingBottomNav activeTab="selfhelp" onSelectTab={handleTabClick} />

      {/* ── Action Sheet ── */}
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
                  background: YD.primaryTint,
                  color: YD.primaryText,
                  fontSize: 12,
                  fontWeight: 500,
                }}
              >
                {SHEET_CONTENT[activeSheet].badge}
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
                  background: SHEET_CONTENT[activeSheet].tint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {SHEET_CONTENT[activeSheet].icon}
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
                  {SHEET_CONTENT[activeSheet].title}
                </h4>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: YD.primaryText,
                    margin: "2px 0 0",
                  }}
                >
                  {SHEET_CONTENT[activeSheet].metaLine}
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
              {SHEET_CONTENT[activeSheet].description}
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                setActiveSheet(null)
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
              {SHEET_CONTENT[activeSheet].cta}
            </button>
          </div>
        </div>
      )}
    </PhoneViewport>
  )
}
