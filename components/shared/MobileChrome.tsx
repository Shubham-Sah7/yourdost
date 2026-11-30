"use client"

import React, { useEffect, useRef, useState } from "react"
import {
  NavHomeIcon,
  NavSupportIcon,
  NavSelfHelpIcon,
  NavJourneyIcon,
} from "@/components/support/SupportIcons"
import { YD, YD_RADIUS } from "@/lib/brand"
import { triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import {
  useOptionalNavigationState,
  type AppNavTab,
} from "@/components/shared/NavigationStateProvider"

export type { AppNavTab }

/**
 * Shared safe-area aware bottom clearance for fixed bottom bar & pinned CTAs.
 * Nav bar = 71px + max(10px, env(safe-area-inset-bottom)).
 */
export const NAV_SAFE_BOTTOM_CLEARANCE = "calc(84px + max(10px, env(safe-area-inset-bottom)))"
export const SCROLL_BOTTOM_CLEARANCE = "calc(98px + max(10px, env(safe-area-inset-bottom)))"

export function routeForNavTab(tab: AppNavTab): string | null {
  switch (tab) {
    case "home":
      return "/"
    case "support":
      return "/experts"
    case "selfhelp":
      return "/self-help"
    case "journey":
      return "/my-journey"
  }
}

interface PhoneViewportProps {
  children: React.ReactNode
}

/**
 * Shared 393 × 852 iPhone viewport with Dynamic Island, status bar,
 * Poppins typography, and warm YourDOST off-white surface.
 */
export function PhoneViewport({ children }: PhoneViewportProps) {
  return (
    <div
      style={{
        width: 393,
        height: 852,
        position: "relative",
        overflow: "hidden",
        borderRadius: 36,
        fontFamily: "var(--font-sans), 'Poppins', system-ui, sans-serif",
        background: YD.offWhite,
        boxShadow: "0 20px 60px rgba(30, 28, 40, 0.14)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top iOS Dynamic Island & Status Bar */}
      <div style={{ position: "relative", height: 48, flexShrink: 0, zIndex: 15 }}>
        <div
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            transform: "translateX(-50%)",
            width: 118,
            height: 32,
            background: "#14121D",
            borderRadius: 16,
            zIndex: 2,
          }}
        />
        <StatusBar />
      </div>

      {children}
    </div>
  )
}

interface FloatingBottomNavProps {
  activeTab: AppNavTab
  onSelectTab: (tab: AppNavTab) => void
}

const NAV_ORDER: AppNavTab[] = ["home", "support", "selfhelp", "journey"]

export function FloatingBottomNav({ activeTab, onSelectTab }: FloatingBottomNavProps) {
  const navState = useOptionalNavigationState()
  const reducedMotion = usePrefersReducedMotion()
  const indicatorRef = useRef<HTMLDivElement | null>(null)
  const lastAnimatedTransitionIdRef = useRef<number>(0)

  const [pendingTab, setPendingTab] = useState<AppNavTab | null>(null)
  const effectiveTab = pendingTab ?? activeTab
  const activeIndex = Math.max(0, NAV_ORDER.indexOf(effectiveTab))
  const isSupportActive = effectiveTab === "support"

  useEffect(() => {
    const el = indicatorRef.current
    if (!el || reducedMotion || !navState) return
    const { tabTransition } = navState
    if (
      tabTransition.id === 0 ||
      tabTransition.id === lastAnimatedTransitionIdRef.current ||
      tabTransition.to !== activeTab ||
      tabTransition.from === activeTab
    ) {
      return
    }
    lastAnimatedTransitionIdRef.current = tabTransition.id
    const fromIndex = Math.max(0, NAV_ORDER.indexOf(tabTransition.from))
    const toIndex = Math.max(0, NAV_ORDER.indexOf(activeTab))

    el.animate(
      [
        { transform: `translateX(${fromIndex * 100}%)` },
        { transform: `translateX(${toIndex * 100}%)` },
      ],
      {
        duration: 220,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    )
  }, [activeTab, navState, reducedMotion])

  function handleSelect(tab: AppNavTab) {
    triggerHaptic(8)
    navState?.beginTabTransition(effectiveTab, tab)
    setPendingTab(tab)
    onSelectTab(tab)
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "0 14px max(10px, env(safe-area-inset-bottom))",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      <nav
        aria-label="Primary navigation"
        style={{
          width: "100%",
          borderRadius: 22,
          background: YD.white,
          border: `1px solid ${YD.border}`,
          boxShadow: "0 8px 24px rgba(30, 28, 40, 0.08)",
          padding: 4,
          pointerEvents: "auto",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            alignItems: "center",
          }}
        >
          {/* Animated active tab selection pill (clean fill, no extra border) */}
          <div
            ref={indicatorRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: "25%",
              padding: "0 2px",
              transform: `translateX(${activeIndex * 100}%)`,
              transition: reducedMotion
                ? "none"
                : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 18,
                background: isSupportActive ? YD.primaryTintActive : YD.primaryTint,
                transition: "background 180ms ease",
              }}
            />
          </div>

          <NavTabButton
            label="Home"
            active={effectiveTab === "home"}
            onClick={() => handleSelect("home")}
            icon={<NavHomeIcon active={effectiveTab === "home"} />}
          />
          <NavTabButton
            label="Get Support"
            active={effectiveTab === "support"}
            onClick={() => handleSelect("support")}
            icon={<NavSupportIcon active={effectiveTab === "support"} />}
          />
          <NavTabButton
            label="Self Help"
            active={effectiveTab === "selfhelp"}
            onClick={() => handleSelect("selfhelp")}
            icon={<NavSelfHelpIcon active={effectiveTab === "selfhelp"} />}
          />
          <NavTabButton
            label="My Journey"
            active={effectiveTab === "journey"}
            onClick={() => handleSelect("journey")}
            icon={<NavJourneyIcon active={effectiveTab === "journey"} />}
          />
        </div>
      </nav>

      {/* iPhone safe-area home indicator */}
      <div
        style={{
          width: 132,
          height: 4,
          borderRadius: 9999,
          background: YD.charcoal,
        }}
        aria-hidden="true"
      />
    </div>
  )
}

function NavTabButton({
  label,
  active,
  icon,
  onClick,
}: {
  label: string
  active: boolean
  icon: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className="yd-pressable"
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: 50,
        borderRadius: YD_RADIUS.control,
        background: "transparent",
        padding: "6px 6px",
        border: "none",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          height: 22,
          transform: active ? "scale(1.04)" : "scale(1)",
          transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontFamily: "var(--font-sans), 'Poppins', system-ui, sans-serif",
          fontSize: 12,
          fontWeight: active ? 600 : 500,
          color: active ? YD.primaryInk : YD.charcoalMuted,
          letterSpacing: "-0.1px",
          whiteSpace: "nowrap",
          textAlign: "center",
          lineHeight: "15px",
          transition: "color 180ms ease",
        }}
      >
        {label}
      </span>
    </button>
  )
}

function StatusBar() {
  const color = YD.charcoal
  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        left: 0,
        right: 0,
        height: 32,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 26px",
        fontSize: 13,
        fontWeight: 600,
        color,
      }}
    >
      <span style={{ letterSpacing: "-0.2px" }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <svg width="17" height="11" viewBox="0 0 17 11" fill="none" aria-hidden="true">
          <rect x="0" y="7" width="2.8" height="4" rx="1" fill={color} />
          <rect x="4.5" y="5" width="2.8" height="6" rx="1" fill={color} />
          <rect x="9" y="2.5" width="2.8" height="8.5" rx="1" fill={color} />
          <rect x="13.5" y="0" width="2.8" height="11" rx="1" fill={color} />
        </svg>
        <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
          <path d="M8 9.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z" fill={color} />
          <path d="M4.6 7.4a4.8 4.8 0 0 1 6.8 0" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M1.8 4.6a8.8 8.8 0 0 1 12.4 0" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg width="24" height="11.5" viewBox="0 0 25 12" fill="none" aria-hidden="true">
          <rect
            x="0.75"
            y="0.75"
            width="20.5"
            height="10.5"
            rx="3.2"
            stroke={color}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect x="2.2" y="2.2" width="16" height="7.6" rx="1.8" fill={color} />
          <path
            d="M22.8 4.2v3.6c.75-.3 1.2-.95 1.2-1.8s-.45-1.5-1.2-1.8Z"
            fill={color}
            opacity="0.45"
          />
        </svg>
      </div>
    </div>
  )
}
