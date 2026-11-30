"use client"

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import type { ActivityDetailId } from "@/components/journey/JourneyDetailView"
import type {
  ExpertCategory,
  ExpertProfile,
  SessionFormat,
  SortOption,
} from "@/lib/experts-data"
import type { BookingSelection } from "@/components/experts/AppointmentBookingScreen"

export type AppNavTab = "home" | "support" | "selfhelp" | "journey"

export type MoodKey = "angry" | "sad" | "okay" | "good" | "great"

export type SelfHelpSheetKey =
  | "explore"
  | "meditation"
  | "breathing"
  | "sleep"
  | "journaling"
  | "library"
  | null

export type TimeRange = "This Month" | "This Week" | "All Time"

export type MilestoneId = "assessment" | "first-session" | "journaling-streak" | "next-goal"

export type ExpertFlowStep = "discovery" | "profile" | "booking" | "confirmed"

export interface PersistedExpertFlowState {
  step: ExpertFlowStep
  selectedExpert: ExpertProfile | null
  connectSheetOpen: boolean
  confirmedBooking: BookingSelection | null
  query: string
  selectedCategory: ExpertCategory
  selectedFormat: SessionFormat | "All"
  sortBy: SortOption
  showFilters: boolean
  bookingFormat: SessionFormat | null
  bookingDateId: string | null
  bookingSlot: string | null
}

const DEFAULT_EXPERT_FLOW: PersistedExpertFlowState = {
  step: "discovery",
  selectedExpert: null,
  connectSheetOpen: false,
  confirmedBooking: null,
  query: "",
  selectedCategory: "All",
  selectedFormat: "All",
  sortBy: "Recommended",
  showFilters: false,
  bookingFormat: null,
  bookingDateId: null,
  bookingSlot: null,
}

export interface TabTransitionState {
  id: number
  from: AppNavTab
  to: AppNavTab
}

interface NavigationStateContextValue {
  tabTransition: TabTransitionState
  beginTabTransition: (from: AppNavTab, to: AppNavTab) => void
  getLastNonFlowRoute: () => string | null
  getScrollTop: (key: string) => number
  setScrollTop: (key: string, top: number) => void
  homeMood: MoodKey | null
  setHomeMood: React.Dispatch<React.SetStateAction<MoodKey | null>>
  selfHelpSheet: SelfHelpSheetKey
  setSelfHelpSheet: React.Dispatch<React.SetStateAction<SelfHelpSheetKey>>
  journeyTimeRange: TimeRange
  setJourneyTimeRange: React.Dispatch<React.SetStateAction<TimeRange>>
  journeyMilestoneId: MilestoneId | null
  setJourneyMilestoneId: React.Dispatch<React.SetStateAction<MilestoneId | null>>
  journeySelectedActivity: ActivityDetailId | null
  setJourneySelectedActivity: React.Dispatch<React.SetStateAction<ActivityDetailId | null>>
  expertFlow: PersistedExpertFlowState
  setExpertFlow: React.Dispatch<React.SetStateAction<PersistedExpertFlowState>>
  resetExpertBookingStep: () => void
}

const NavigationStateContext = createContext<NavigationStateContextValue | null>(null)

export function NavigationStateProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const lastNonFlowRouteRef = useRef<string | null>(null)
  const previousPathRef = useRef<string | null>(null)
  const scrollPositionsRef = useRef<Record<string, number>>({})
  const transitionIdRef = useRef(0)

  const [tabTransition, setTabTransition] = useState<TabTransitionState>({
    id: 0,
    from: "home",
    to: "home",
  })
  const [homeMood, setHomeMood] = useState<MoodKey | null>(null)
  const [selfHelpSheet, setSelfHelpSheet] = useState<SelfHelpSheetKey>(null)
  const [journeyTimeRange, setJourneyTimeRange] = useState<TimeRange>("This Month")
  const [journeyMilestoneId, setJourneyMilestoneId] = useState<MilestoneId | null>(null)
  const [journeySelectedActivity, setJourneySelectedActivity] =
    useState<ActivityDetailId | null>(null)
  const [expertFlow, setExpertFlow] = useState<PersistedExpertFlowState>(DEFAULT_EXPERT_FLOW)

  useEffect(() => {
    const prev = previousPathRef.current
    if (prev && prev !== pathname && !prev.startsWith("/experts")) {
      lastNonFlowRouteRef.current = prev
    }
    previousPathRef.current = pathname
  }, [pathname])

  const beginTabTransition = useCallback((from: AppNavTab, to: AppNavTab) => {
    if (from === to) return
    transitionIdRef.current += 1
    setTabTransition({
      id: transitionIdRef.current,
      from,
      to,
    })
  }, [])

  const getLastNonFlowRoute = useCallback(() => lastNonFlowRouteRef.current, [])

  const getScrollTop = useCallback(
    (key: string) => scrollPositionsRef.current[key] ?? 0,
    []
  )

  const setScrollTop = useCallback((key: string, top: number) => {
    scrollPositionsRef.current[key] = top
  }, [])

  const resetExpertBookingStep = useCallback(() => {
    setExpertFlow((prev) => ({
      ...prev,
      step: "discovery",
      connectSheetOpen: false,
      confirmedBooking: null,
    }))
  }, [])

  return (
    <NavigationStateContext.Provider
      value={{
        tabTransition,
        beginTabTransition,
        getLastNonFlowRoute,
        getScrollTop,
        setScrollTop,
        homeMood,
        setHomeMood,
        selfHelpSheet,
        setSelfHelpSheet,
        journeyTimeRange,
        setJourneyTimeRange,
        journeyMilestoneId,
        setJourneyMilestoneId,
        journeySelectedActivity,
        setJourneySelectedActivity,
        expertFlow,
        setExpertFlow,
        resetExpertBookingStep,
      }}
    >
      {children}
    </NavigationStateContext.Provider>
  )
}

export function useOptionalNavigationState(): NavigationStateContextValue | null {
  return useContext(NavigationStateContext)
}
