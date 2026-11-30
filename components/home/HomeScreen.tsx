"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, Bell, ChevronRight, Headphones, X } from "lucide-react"
import {
  PhoneViewport,
  FloatingBottomNav,
  SCROLL_BOTTOM_CLEARANCE,
  routeForNavTab,
  type AppNavTab,
} from "@/components/shared/MobileChrome"
import {
  useOptionalNavigationState,
  type MoodKey,
} from "@/components/shared/NavigationStateProvider"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { triggerHaptic } from "@/lib/motion"
import {
  YourDostLogo,
  DailyJournalIcon,
  GratitudeJournalIcon,
  SelfReflectionIcon,
  VentOutIcon,
  ArticlesVideosIcon,
  MindGymIcon,
  HabitTrackerIcon,
  StepathonIcon,
} from "./HomeIcons"

interface MoodOption {
  key: MoodKey
  label: string
  image: string
  tint: string
}

const MOOD_OPTIONS: MoodOption[] = [
  {
    key: "angry",
    label: "Angry",
    image: "/images/yourdost/mood-angry.png",
    tint: YD.orangePastel,
  },
  {
    key: "sad",
    label: "Sad",
    image: "/images/yourdost/mood-sad.png",
    tint: YD.blue,
  },
  {
    key: "okay",
    label: "Okay",
    image: "/images/yourdost/mood-okay.png",
    tint: YD.yellowPastel,
  },
  {
    key: "good",
    label: "Good",
    image: "/images/yourdost/mood-good.png",
    tint: YD.mint,
  },
  {
    key: "great",
    label: "Great",
    image: "/images/yourdost/mood-great.png",
    tint: YD.lavender,
  },
]

const JOURNEY_CARDS = [
  {
    id: "daily",
    title: "Daily Journal",
    subtitle: "Write your thoughts",
    bg: YD.orangePastel,
    icon: <DailyJournalIcon size={28} />,
  },
  {
    id: "gratitude",
    title: "Gratitude Journal",
    subtitle: "Note quiet moments",
    bg: YD.lavender,
    icon: <GratitudeJournalIcon size={28} />,
  },
  {
    id: "reflection",
    title: "Self Reflection",
    subtitle: "Check in daily",
    bg: YD.mint,
    icon: <SelfReflectionIcon size={28} />,
  },
  {
    id: "vent",
    title: "Vent It Out",
    subtitle: "Release stress",
    bg: YD.blue,
    icon: <VentOutIcon size={28} />,
  },
]

interface HomeScreenProps {
  onNavigateTab?: (tab: AppNavTab) => void
}

export default function HomeScreen({ onNavigateTab }: HomeScreenProps) {
  const router = useRouter()
  const navState = useOptionalNavigationState()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [localMood, setLocalMood] = useState<MoodKey | null>(null)
  const [previewTitle, setPreviewTitle] = useState<string | null>(null)

  const selectedMood = navState ? navState.homeMood : localMood

  function setSelectedMood(
    next: MoodKey | null | ((prev: MoodKey | null) => MoodKey | null)
  ) {
    if (navState) {
      navState.setHomeMood(next)
    } else {
      setLocalMood(next)
    }
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el || !navState) return
    const saved = navState.getScrollTop("home")
    if (saved > 0) el.scrollTop = saved
  }, [navState])

  function navigateToTab(tab: AppNavTab) {
    navState?.beginTabTransition("home", tab)
    if (onNavigateTab) {
      onNavigateTab(tab)
      return
    }
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  const activeMood = selectedMood
    ? MOOD_OPTIONS.find((m) => m.key === selectedMood) ?? null
    : null

  return (
    <PhoneViewport>
      {/* ── Top App Bar (Aligned to 8pt Grid & 44px Hit Targets) ── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `4px ${YD_SPACE.pageX}px 8px`,
          flexShrink: 0,
        }}
      >
        <YourDostLogo />

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              triggerHaptic(6)
              setPreviewTitle("Notifications")
            }}
            className="yd-pressable"
            style={{
              width: 44,
              height: 44,
              borderRadius: YD_RADIUS.control,
              background: "transparent",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              cursor: "pointer",
            }}
          >
            <Bell size={21} color={YD.charcoal} strokeWidth={2} />
            <span
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: YD.orange,
                border: `1.5px solid ${YD.offWhite}`,
              }}
            />
          </button>

          <button
            type="button"
            aria-label="Profile"
            onClick={() => {
              triggerHaptic(6)
              setPreviewTitle("Shubham’s Profile")
            }}
            className="yd-pressable"
            style={{
              width: 44,
              height: 44,
              borderRadius: YD_RADIUS.control,
              background: "transparent",
              border: "none",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: YD_RADIUS.control,
                overflow: "hidden",
                border: `1.5px solid ${YD.lavenderBorder}`,
                background: YD.lavender,
              }}
            >
              <Image
                src="/images/yourdost/profile-shubham.jpg"
                width={192}
                height={192}
                alt="Shubham"
                priority
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
            </div>
          </button>
        </div>
      </header>

      {/* ── Scrollable Home Content ── */}
      <div
        ref={scrollRef}
        onScroll={(e) => navState?.setScrollTop("home", e.currentTarget.scrollTop)}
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
        {/* ── Welcome + Mood Check-in Stack (Illustration Seated on Card Top) ── */}
        <div style={{ display: "flex", flexDirection: "column", flexShrink: 0 }}>
          <section
            aria-label="Welcome"
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ minWidth: 0, flex: 1, paddingBottom: 16 }}>
              <h1
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: YD.charcoal,
                  letterSpacing: "-0.55px",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                Good morning,
                <br />
                Shubham
              </h1>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: YD.charcoalMuted,
                  lineHeight: 1.45,
                  margin: "6px 0 0",
                }}
              >
                How are you feeling today?
              </p>
            </div>

            <Image
              src="/images/yourdost/home-welcome.png"
              width={218}
              height={117}
              alt=""
              priority
              style={{
                width: 112,
                height: "auto",
                flexShrink: 0,
                display: "block",
                alignSelf: "flex-end",
                pointerEvents: "none",
              }}
            />
          </section>

          {/* ── Mood Check-in Surface (14px Card, >=44px Tap Targets) ── */}
          <section
            aria-label="Daily mood check-in"
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.white,
              border: `1px solid ${YD.border}`,
              padding: 12,
              position: "relative",
              zIndex: 1,
            }}
          >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 6,
            }}
          >
            {MOOD_OPTIONS.map((option) => {
              const isSelected = selectedMood === option.key
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    triggerHaptic(6)
                    setSelectedMood((curr) => (curr === option.key ? null : option.key))
                  }}
                  aria-pressed={isSelected}
                  className="yd-pressable"
                  style={{
                    minHeight: 68,
                    borderRadius: YD_RADIUS.control,
                    padding: "6px 2px",
                    background: isSelected ? option.tint : "transparent",
                    border: isSelected ? `1.5px solid ${YD.primary}` : "1.5px solid transparent",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    cursor: "pointer",
                  }}
                >
                  <Image
                    src={option.image}
                    width={96}
                    height={96}
                    alt=""
                    style={{
                      width: 36,
                      height: 36,
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: isSelected ? 600 : 500,
                      color: YD.charcoal,
                      lineHeight: 1.2,
                    }}
                  >
                    {option.label}
                  </span>
                </button>
              )
            })}
          </div>

          {activeMood && (
            <div
              style={{
                marginTop: 10,
                padding: "8px 12px",
                borderRadius: YD_RADIUS.control,
                background: activeMood.tint,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 13,
                fontWeight: 500,
                color: YD.charcoal,
              }}
            >
              <span>Check-in saved: Feeling {activeMood.label}</span>
              <button
                type="button"
                onClick={() => setSelectedMood(null)}
                style={{
                  background: YD.white,
                  border: `1px solid ${YD.border}`,
                  borderRadius: 8,
                  padding: "4px 10px",
                  fontSize: 12,
                  fontWeight: 600,
                  color: YD.primaryText,
                  cursor: "pointer",
                }}
              >
                Clear
              </button>
            </div>
          )}
          </section>
        </div>

        {/* ── Get Support Feature Card (18px Feature Radius, Generous Top/Bottom Padding) ── */}
        <section
          aria-label="Talk to a qualified psychologist"
          style={{
            position: "relative",
            borderRadius: YD_RADIUS.feature,
            background: YD.lavender,
            overflow: "hidden",
            padding: "24px 136px 24px 20px",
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
                fontSize: 21,
                fontWeight: 700,
                color: YD.charcoal,
                lineHeight: 1.2,
                letterSpacing: "-0.45px",
                margin: 0,
              }}
            >
              You don’t have to figure it out alone.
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
              Talk to a qualified psychologist who can support you.
            </p>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                router.push("/talk-to-expert")
              }}
              className="yd-pressable"
              style={{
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
                gap: 8,
                whiteSpace: "nowrap",
              }}
            >
              <Headphones size={16} strokeWidth={2.1} />
              Talk to an Expert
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
              src="/images/yourdost/home-support.png"
              width={306}
              height={258}
              alt=""
              priority
              style={{
                width: 126,
                height: "auto",
                display: "block",
              }}
            />
          </div>
        </section>

        {/* ── Continue Your Journey (Clean 2×2 Grid, Readable 16px Headings) ── */}
        <section aria-label="Continue your journey">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <h2
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: YD.charcoal,
                letterSpacing: "-0.35px",
                margin: 0,
              }}
            >
              Continue Your Journey
            </h2>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(6)
                navigateToTab("journey")
              }}
              className="yd-pressable"
              style={{
                minHeight: 44,
                padding: "0 4px",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "none",
                border: "none",
                fontSize: 13,
                fontWeight: 600,
                color: YD.primaryText,
                cursor: "pointer",
              }}
            >
              View All
              <ArrowRight size={14} strokeWidth={2.1} />
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: YD_SPACE.gridGap,
            }}
          >
            {JOURNEY_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  triggerHaptic(8)
                  setPreviewTitle(item.title)
                }}
                className="yd-pressable"
                style={{
                  borderRadius: YD_RADIUS.card,
                  background: item.bg,
                  border: "none",
                  padding: YD_SPACE.cardPad,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 10,
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                {item.icon}
                <div>
                  <h3
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: YD.charcoal,
                      letterSpacing: "-0.2px",
                      lineHeight: 1.25,
                      margin: "0 0 2px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: YD.charcoalMuted,
                      lineHeight: 1.35,
                      margin: 0,
                    }}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Explore Self-Help (Purposeful Asymmetric Bento Layout) ── */}
        <section aria-label="Explore self-help">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <h2
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: YD.charcoal,
                letterSpacing: "-0.35px",
                margin: 0,
              }}
            >
              Explore Self-Help
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: YD_SPACE.gridGap,
            }}
          >
            {/* Full-Width Featured Tile 1: Articles & Videos */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                navigateToTab("selfhelp")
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
                <ArticlesVideosIcon size={32} />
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
                  Articles & Videos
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
                  Curated guides on stress, sleep, and focus
                </p>
              </div>
              <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2.1} />
            </button>

            {/* Compact 2-Up Middle Row */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                navigateToTab("selfhelp")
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
                gap: 10,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <MindGymIcon size={30} />
              <div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: YD.charcoal,
                    lineHeight: 1.25,
                    margin: "0 0 2px",
                  }}
                >
                  Mind Gym
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: YD.charcoalMuted,
                    margin: 0,
                  }}
                >
                  Daily exercises
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                navigateToTab("selfhelp")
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
                gap: 10,
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <HabitTrackerIcon size={30} />
              <div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: YD.charcoal,
                    lineHeight: 1.25,
                    margin: "0 0 2px",
                  }}
                >
                  Habit Tracker
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: YD.charcoalMuted,
                    margin: 0,
                  }}
                >
                  Build routines
                </p>
              </div>
            </button>

            {/* Full-Width Bottom Bento Row: Stepathon */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                navigateToTab("journey")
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
                <StepathonIcon size={32} />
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
                  Stepathon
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
                  10,513 steps recorded this week
                </p>
              </div>
              <ChevronRight size={18} color={YD.charcoalMuted} strokeWidth={2.1} />
            </button>
          </div>
        </section>
        </div>
      </div>

      {/* ── Bottom Navigation ── */}
      <FloatingBottomNav activeTab="home" onSelectTab={navigateToTab} />

      {/* ── Quick Activity Action Sheet ── */}
      {previewTitle && (
        <div
          onClick={() => setPreviewTitle(null)}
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
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: YD.primaryText,
                  background: YD.primaryTint,
                  padding: "4px 10px",
                  borderRadius: 8,
                }}
              >
                YourDOST
              </span>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setPreviewTitle(null)}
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
            <h3
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: YD.charcoal,
                margin: "0 0 6px",
              }}
            >
              {previewTitle}
            </h3>
            <p
              style={{
                fontSize: 15,
                fontWeight: 400,
                color: YD.charcoalMuted,
                lineHeight: 1.5,
                margin: "0 0 18px",
              }}
            >
              Ready to open {previewTitle} in your private wellness space.
            </p>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(8)
                setPreviewTitle(null)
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
              Continue
            </button>
          </div>
        </div>
      )}
    </PhoneViewport>
  )
}
