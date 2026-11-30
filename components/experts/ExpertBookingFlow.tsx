"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import {
  PhoneViewport,
  FloatingBottomNav,
  routeForNavTab,
  type AppNavTab,
} from "@/components/shared/MobileChrome"
import {
  useOptionalNavigationState,
  type ExpertFlowStep,
} from "@/components/shared/NavigationStateProvider"
import type { ExpertProfile, SessionFormat } from "@/lib/experts-data"
import { ExpertDiscoveryScreen } from "./ExpertDiscoveryScreen"
import { ExpertProfileScreen } from "./ExpertProfileScreen"
import { ConnectionSheet } from "./ConnectionSheet"
import {
  AppointmentBookingScreen,
  type BookingSelection,
} from "./AppointmentBookingScreen"
import { BookingConfirmationScreen } from "./BookingConfirmationScreen"

interface ExpertBookingFlowProps {
  initialFormatFilter?: SessionFormat | "All"
}

export default function ExpertBookingFlow({
  initialFormatFilter = "All",
}: ExpertBookingFlowProps) {
  const router = useRouter()
  const navState = useOptionalNavigationState()

  const [localStep, setLocalStep] = useState<ExpertFlowStep>("discovery")
  const [localExpert, setLocalExpert] = useState<ExpertProfile | null>(null)
  const [localSheetOpen, setLocalSheetOpen] = useState(false)
  const [localConfirmed, setLocalConfirmed] = useState<BookingSelection | null>(null)

  const step = navState ? navState.expertFlow.step : localStep
  const selectedExpert = navState ? navState.expertFlow.selectedExpert : localExpert
  const connectSheetOpen = navState ? navState.expertFlow.connectSheetOpen : localSheetOpen
  const confirmedBooking = navState ? navState.expertFlow.confirmedBooking : localConfirmed

  function updateStep(nextStep: ExpertFlowStep) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, step: nextStep }))
    } else {
      setLocalStep(nextStep)
    }
  }

  function updateSheetOpen(open: boolean) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, connectSheetOpen: open }))
    } else {
      setLocalSheetOpen(open)
    }
  }

  function handleSelectExpert(expert: ExpertProfile) {
    if (navState) {
      navState.setExpertFlow((prev) => ({
        ...prev,
        selectedExpert: expert,
        step: "profile",
        connectSheetOpen: false,
        bookingFormat: null,
        bookingDateId: null,
        bookingSlot: null,
      }))
    } else {
      setLocalExpert(expert)
      setLocalStep("profile")
    }
  }

  function handleConfirmBooking(booking: BookingSelection) {
    if (navState) {
      navState.setExpertFlow((prev) => ({
        ...prev,
        confirmedBooking: booking,
        step: "confirmed",
        connectSheetOpen: false,
      }))
    } else {
      setLocalConfirmed(booking)
      setLocalStep("confirmed")
    }
  }

  function handleResetToDiscovery() {
    if (navState) {
      navState.resetExpertBookingStep()
    } else {
      setLocalSheetOpen(false)
      setLocalConfirmed(null)
      setLocalStep("discovery")
    }
  }

  function handleTabSelect(tab: AppNavTab) {
    if (tab === "support") {
      handleResetToDiscovery()
      return
    }
    const target = routeForNavTab(tab)
    if (target) router.push(target)
  }

  function handleDiscoveryBack() {
    const prevRoute = navState?.getLastNonFlowRoute()
    if (prevRoute === "/talk-to-expert" || prevRoute === "/get-support") {
      router.push(prevRoute)
      return
    }
    navState?.beginTabTransition("support", "home")
    router.push("/")
  }

  return (
    <PhoneViewport>
      {step === "discovery" && (
        <ExpertDiscoveryScreen
          initialFormatFilter={initialFormatFilter}
          onBack={handleDiscoveryBack}
          onSelectExpert={handleSelectExpert}
        />
      )}

      {step === "profile" && selectedExpert && (
        <>
          <ExpertProfileScreen
            expert={selectedExpert}
            onBack={() => {
              updateSheetOpen(false)
              updateStep("discovery")
            }}
            onConnect={() => updateSheetOpen(true)}
          />
          <ConnectionSheet
            expert={selectedExpert}
            open={connectSheetOpen}
            onClose={() => updateSheetOpen(false)}
            onSelectBookAppointment={() => {
              updateSheetOpen(false)
              updateStep("booking")
            }}
          />
        </>
      )}

      {step === "booking" && selectedExpert && (
        <AppointmentBookingScreen
          expert={selectedExpert}
          initialFormat={initialFormatFilter === "All" ? undefined : initialFormatFilter}
          onBack={() => updateStep("profile")}
          onConfirm={handleConfirmBooking}
        />
      )}

      {step === "confirmed" && confirmedBooking && (
        <BookingConfirmationScreen
          booking={confirmedBooking}
          onGoToJourney={() => {
            handleResetToDiscovery()
            navState?.beginTabTransition("support", "journey")
            router.push("/my-journey")
          }}
          onDone={handleResetToDiscovery}
        />
      )}

      {/* Keep Get Support active in bottom navigation throughout the entire therapy journey */}
      <FloatingBottomNav activeTab="support" onSelectTab={handleTabSelect} />
    </PhoneViewport>
  )
}
