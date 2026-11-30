"use client"

import React from "react"
import { ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react"
import {
  AssessmentsIcon,
  DailyJournalIcon,
  GratitudeJournalIcon,
  MindGymIcon,
  SelfReflectionIcon,
  StepathonIcon,
  VentOutIcon,
} from "@/components/home/HomeIcons"
import { BreathingWaveIcon, MeditationLotusIcon } from "@/components/selfhelp/SelfHelpIcons"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { SCROLL_BOTTOM_CLEARANCE } from "@/components/shared/MobileChrome"
import { SPRING_EASE, triggerHaptic, useAnimatedNumber } from "@/lib/motion"

export type ActivityDetailId =
  | "daily-journal"
  | "mind-gym"
  | "stepathon"
  | "assessments"
  | "all-activity"

interface JourneyDetailViewProps {
  activityId: ActivityDetailId
  onBack: () => void
  onSelectActivity: (id: ActivityDetailId) => void
  onNavigateRoute: (route: "/self-help" | "/experts") => void
}

const TITLES: Record<ActivityDetailId, string> = {
  "daily-journal": "Daily Journal",
  "mind-gym": "Mind Gym",
  stepathon: "Stepathon",
  assessments: "Assessments",
  "all-activity": "My Activity",
}

export function JourneyDetailView({
  activityId,
  onBack,
  onSelectActivity,
  onNavigateRoute,
}: JourneyDetailViewProps) {
  const animatedSteps = useAnimatedNumber(10513, activityId === "stepathon", 340)

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        animation: `ydSlideInRight 220ms ${SPRING_EASE} both`,
      }}
    >
      {/* Header */}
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
            onBack()
          }}
          aria-label="Back to My Journey"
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
          {TITLES[activityId]}
        </h1>

        <div style={{ width: 44, height: 44 }} aria-hidden="true" />
      </header>

      {/* Body */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          padding: `8px ${YD_SPACE.pageX}px ${SCROLL_BOTTOM_CLEARANCE}`,
          overflowY: "auto",
          scrollbarWidth: "none",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          alignContent: "start",
          gap: YD_SPACE.sectionGap,
        }}
      >
        {activityId === "daily-journal" && (
          <>
            <HeroSummaryCard
              icon={<DailyJournalIcon size={28} />}
              badge="Journaling Streak"
              title="Your journal history"
              description="Last entry: Today. Private entries across your daily reflections."
              bg={YD.lavender}
            />
            <SectionCard title="Recent entries">
              <DetailRow icon={<DailyJournalIcon size={22} />} title="Daily Journal" subtitle="Last entry: Today" status="Recorded" />
              <DetailRow icon={<GratitudeJournalIcon size={22} />} title="Gratitude Journal" subtitle="Moments of calm and gratitude" status="Available" />
              <DetailRow icon={<SelfReflectionIcon size={22} />} title="Self Reflection" subtitle="Guided prompts to gain clarity" status="Available" />
              <DetailRow icon={<VentOutIcon size={22} />} title="Vent It Out" subtitle="Private space to release stress" status="Available" />
            </SectionCard>
            <PrimaryActionButton
              label="Continue Journaling in Self Help"
              onClick={() => onNavigateRoute("/self-help")}
            />
          </>
        )}

        {activityId === "mind-gym" && (
          <>
            <HeroSummaryCard
              icon={<MindGymIcon size={28} />}
              badge="2 activities this week"
              title="Mind Gym progress"
              description="Guided exercises that help restore calm and focus."
              bg={YD.mint}
            />
            <SectionCard title="Your active tools">
              <DetailRow icon={<MeditationLotusIcon size={22} />} title="Meditation" subtitle="Relax, focus and feel calmer" status="Active" />
              <DetailRow icon={<BreathingWaveIcon size={22} />} title="Breathing Exercises" subtitle="Simple techniques to reduce stress" status="Active" />
            </SectionCard>
            <PrimaryActionButton
              label="Open Mind Gym in Self Help"
              onClick={() => onNavigateRoute("/self-help")}
            />
          </>
        )}

        {activityId === "stepathon" && (
          <>
            <div
              style={{
                borderRadius: YD_RADIUS.feature,
                background: YD.blue,
                padding: YD_SPACE.featurePad,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <StepathonIcon size={28} />
                <div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: YD.primaryText,
                    }}
                  >
                    This Week
                  </span>
                  <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: 0 }}>
                    Stepathon Tracking
                  </h2>
                </div>
              </div>

              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: YD.charcoal,
                  letterSpacing: "-0.6px",
                  lineHeight: 1.15,
                }}
              >
                {animatedSteps.toLocaleString()}
              </div>
              <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, margin: "4px 0 14px" }}>
                steps recorded this week
              </p>

              <div
                style={{
                  height: 8,
                  borderRadius: 9999,
                  background: YD.white,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 9999,
                    background: YD.mintAccent,
                    transition: `width 240ms ${SPRING_EASE}`,
                  }}
                />
              </div>
            </div>

            <SectionCard title="Movement & wellbeing">
              <DetailRow icon={<StepathonIcon size={22} />} title="Weekly Steps" subtitle="10,513 steps this week" status="Synced" />
            </SectionCard>
          </>
        )}

        {activityId === "assessments" && (
          <>
            <HeroSummaryCard
              icon={<AssessmentsIcon size={28} />}
              badge="Milestone Completed"
              title="Assessment history"
              description="Review your completed wellbeing check-in or take a new assessment anytime."
              bg={YD.yellowPastel}
            />
            <SectionCard title="Completed & available checks">
              <DetailRow icon={<AssessmentsIcon size={22} />} title="Initial Wellbeing Assessment" subtitle="Completed milestone in your journey" status="Completed" />
              <DetailRow icon={<MindGymIcon size={22} />} title="Follow-up Self Check" subtitle="Available whenever you’d like a check-in" status="Available" />
            </SectionCard>
            <PrimaryActionButton
              label="Discuss Results with an Expert"
              onClick={() => onNavigateRoute("/experts")}
            />
          </>
        )}

        {activityId === "all-activity" && (
          <SectionCard title="All YourDOST activity">
            <ActivityLinkRow icon={<DailyJournalIcon size={22} />} title="Daily Journal" subtitle="Last entry: Today" onClick={() => onSelectActivity("daily-journal")} />
            <ActivityLinkRow icon={<MindGymIcon size={22} />} title="Mind Gym" subtitle="2 activities this week" onClick={() => onSelectActivity("mind-gym")} />
            <ActivityLinkRow icon={<StepathonIcon size={22} />} title="Stepathon" subtitle="10,513 steps this week" onClick={() => onSelectActivity("stepathon")} />
            <ActivityLinkRow icon={<AssessmentsIcon size={22} />} title="Assessments" subtitle="Wellbeing assessment completed" onClick={() => onSelectActivity("assessments")} />
          </SectionCard>
        )}
      </div>
    </div>
  )
}

function HeroSummaryCard({
  icon,
  badge,
  title,
  description,
  bg,
}: {
  icon: React.ReactNode
  badge: string
  title: string
  description: string
  bg: string
}) {
  return (
    <div
      style={{
        borderRadius: YD_RADIUS.feature,
        background: bg,
        padding: YD_SPACE.featurePad,
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
      }}
    >
      <div style={{ flexShrink: 0, marginTop: 2 }}>{icon}</div>
      <div>
        <span
          style={{
            display: "inline-block",
            padding: "4px 10px",
            borderRadius: 8,
            background: YD.white,
            fontSize: 12,
            fontWeight: 500,
            color: YD.primaryText,
            marginBottom: 8,
          }}
        >
          {badge}
        </span>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: "0 0 4px" }}>
          {title}
        </h2>
        <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, lineHeight: 1.45, margin: 0 }}>
          {description}
        </p>
      </div>
    </div>
  )
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        borderRadius: YD_RADIUS.card,
        background: YD.white,
        border: `1px solid ${YD.border}`,
        padding: YD_SPACE.cardPad,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <h3 style={{ fontSize: 16, fontWeight: 600, color: YD.charcoal, margin: 0 }}>{title}</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{children}</div>
    </div>
  )
}

function DetailRow({
  icon,
  title,
  subtitle,
  status,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  status: string
}) {
  const isPositive = status === "Completed" || status === "Recorded" || status === "Active" || status === "Synced"
  return (
    <div
      style={{
        borderRadius: YD_RADIUS.control,
        background: YD.surfaceSubtle,
        padding: "12px 12px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: YD.charcoal }}>{title}</div>
        <div style={{ fontSize: 13, fontWeight: 400, color: YD.charcoalMuted }}>{subtitle}</div>
      </div>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 8px",
          borderRadius: 8,
          background: isPositive ? YD.mint : YD.primaryTint,
          color: isPositive ? YD.mintText : YD.primaryText,
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        <CheckCircle2 size={12} />
        {status}
      </span>
    </div>
  )
}

function ActivityLinkRow({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic(8)
        onClick()
      }}
      className="yd-pressable"
      style={{
        borderRadius: YD_RADIUS.control,
        background: YD.surfaceSubtle,
        border: "none",
        padding: "12px 12px",
        minHeight: 56,
        display: "flex",
        alignItems: "center",
        gap: 12,
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <div style={{ flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: YD.charcoal }}>{title}</div>
        <div style={{ fontSize: 13, fontWeight: 400, color: YD.charcoalMuted }}>{subtitle}</div>
      </div>
      <ArrowRight size={16} color={YD.primaryText} className="yd-activity-arrow" />
    </button>
  )
}

function PrimaryActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic(8)
        onClick()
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
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      }}
    >
      {label}
      <ArrowRight size={15} />
    </button>
  )
}
