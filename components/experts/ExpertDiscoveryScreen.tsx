"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  ChevronLeft,
  Clock,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react"
import { YD, YD_RADIUS, YD_SPACE } from "@/lib/brand"
import { SCROLL_BOTTOM_CLEARANCE } from "@/components/shared/MobileChrome"
import { useOptionalNavigationState } from "@/components/shared/NavigationStateProvider"
import {
  ALL_SESSION_FORMATS,
  EXPERT_CATEGORIES,
  SAMPLE_EXPERTS,
  SORT_OPTIONS,
  type ExpertCategory,
  type ExpertProfile,
  type SessionFormat,
  type SortOption,
} from "@/lib/experts-data"
import { SPRING_EASE, SPRING_POP, triggerHaptic, usePrefersReducedMotion } from "@/lib/motion"
import { ExpertPortrait, SessionFormatIcon } from "./ExpertIcons"

interface ExpertDiscoveryScreenProps {
  initialFormatFilter?: SessionFormat | "All"
  onBack: () => void
  onSelectExpert: (expert: ExpertProfile) => void
}

export function ExpertDiscoveryScreen({
  initialFormatFilter = "All",
  onBack,
  onSelectExpert,
}: ExpertDiscoveryScreenProps) {
  const navState = useOptionalNavigationState()
  const reducedMotion = usePrefersReducedMotion()
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const sortRef = useRef<HTMLDivElement | null>(null)

  const [localQuery, setLocalQuery] = useState("")
  const [localCategory, setLocalCategory] = useState<ExpertCategory>("All")
  const [localFormat, setLocalFormat] = useState<SessionFormat | "All">(
    initialFormatFilter
  )
  const [localSortBy, setLocalSortBy] = useState<SortOption>("Recommended")
  const [localShowFilters, setLocalShowFilters] = useState(
    initialFormatFilter !== "All"
  )
  const [formatOverridden, setFormatOverridden] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const query = navState ? navState.expertFlow.query : localQuery
  const selectedCategory = navState ? navState.expertFlow.selectedCategory : localCategory
  const selectedFormat =
    !formatOverridden && initialFormatFilter !== "All"
      ? initialFormatFilter
      : navState
        ? navState.expertFlow.selectedFormat
        : localFormat
  const sortBy = navState ? navState.expertFlow.sortBy : localSortBy
  const showFilters =
    !formatOverridden && initialFormatFilter !== "All"
      ? true
      : navState
        ? navState.expertFlow.showFilters
        : localShowFilters

  function setQuery(val: string) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, query: val }))
    } else {
      setLocalQuery(val)
    }
  }

  function setSelectedCategory(category: ExpertCategory) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, selectedCategory: category }))
    } else {
      setLocalCategory(category)
    }
  }

  function setSelectedFormat(fmt: SessionFormat | "All") {
    setFormatOverridden(true)
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, selectedFormat: fmt }))
    } else {
      setLocalFormat(fmt)
    }
  }

  function setSortBy(option: SortOption) {
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, sortBy: option }))
    } else {
      setLocalSortBy(option)
    }
  }

  function setShowFilters(next: boolean | ((prev: boolean) => boolean)) {
    const resolved = typeof next === "function" ? next(showFilters) : next
    if (navState) {
      navState.setExpertFlow((prev) => ({ ...prev, showFilters: resolved }))
    } else {
      setLocalShowFilters(resolved)
    }
  }

  useEffect(() => {
    const el = scrollRef.current
    if (!el || !navState) return
    const saved = navState.getScrollTop("experts:discovery")
    if (saved > 0) el.scrollTop = saved
  }, [navState])

  useEffect(() => {
    if (!sortOpen) return
    function handleOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false)
      }
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [sortOpen])

  const filteredExperts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = SAMPLE_EXPERTS.filter((expert) => {
      const matchesQuery =
        !q ||
        expert.name.toLowerCase().includes(q) ||
        expert.designation.toLowerCase().includes(q) ||
        expert.expertise.some((area) => area.toLowerCase().includes(q))

      const matchesCategory =
        selectedCategory === "All" ||
        expert.expertise.includes(selectedCategory)

      const matchesFormat =
        selectedFormat === "All" || expert.formats.includes(selectedFormat)

      return matchesQuery && matchesCategory && matchesFormat
    })

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case "Highest Rated":
          return b.rating - a.rating || b.conversationsCount - a.conversationsCount
        case "Most Conversations":
          return b.conversationsCount - a.conversationsCount
        case "Earliest Available":
          return a.earliestOrder - b.earliestOrder
        case "Recommended":
        default:
          return 0
      }
    })
  }, [query, selectedCategory, selectedFormat, sortBy])

  function resetAll() {
    triggerHaptic(6)
    setQuery("")
    setSelectedCategory("All")
    setSelectedFormat("All")
    setSortBy("Recommended")
  }

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        animation: reducedMotion ? "none" : `ydFadeIn 220ms ${SPRING_EASE} both`,
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          padding: "4px 16px 8px",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <button
            type="button"
            onClick={() => {
              triggerHaptic(6)
              onBack()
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

          <span
            style={{
              padding: "4px 10px",
              borderRadius: 8,
              background: YD.yellowPastel,
              fontSize: 12,
              fontWeight: 500,
              color: YD.yellowText,
            }}
          >
            Prototype Profiles
          </span>
        </div>

        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: YD.charcoal,
            letterSpacing: "-0.45px",
            lineHeight: 1.15,
            margin: "0 0 4px",
          }}
        >
          Find Your Expert
        </h1>
        <p
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: YD.charcoalMuted,
            lineHeight: 1.45,
            margin: "0 0 12px",
          }}
        >
          The right support starts with the right conversation.
        </p>

        {/* Search Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            height: 44,
            padding: "0 14px",
            borderRadius: YD_RADIUS.control,
            background: YD.white,
            border: `1px solid ${YD.border}`,
            marginBottom: 10,
          }}
        >
          <Search size={18} color={YD.primaryText} strokeWidth={2} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or expertise"
            aria-label="Search by name or expertise"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: 14,
              fontWeight: 400,
              color: YD.charcoal,
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              style={{
                width: 36,
                height: 36,
                marginRight: -8,
                borderRadius: 8,
                background: "transparent",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={16} color={YD.charcoalMuted} />
            </button>
          )}
        </div>

        {/* Filter & Sort Controls Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(6)
                setShowFilters((prev) => !prev)
              }}
              aria-expanded={showFilters}
              className="yd-pressable"
              style={{
                height: 40,
                padding: "0 14px",
                borderRadius: YD_RADIUS.control,
                background: showFilters || selectedFormat !== "All" ? YD.primaryTint : YD.white,
                border: `1px solid ${showFilters || selectedFormat !== "All" ? YD.primary : YD.border}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 500,
                color: showFilters || selectedFormat !== "All" ? YD.primaryInk : YD.charcoal,
                cursor: "pointer",
              }}
            >
              <SlidersHorizontal size={14} />
              Filter
              {selectedFormat !== "All" && (
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: YD.orange,
                  }}
                />
              )}
            </button>

            <div ref={sortRef} style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(6)
                  setSortOpen((o) => !o)
                }}
                aria-expanded={sortOpen}
                aria-haspopup="listbox"
                className="yd-pressable"
                style={{
                  height: 40,
                  padding: "0 14px",
                  borderRadius: YD_RADIUS.control,
                  background: sortBy !== "Recommended" ? YD.primaryTint : YD.white,
                  border: `1px solid ${sortBy !== "Recommended" ? YD.primary : YD.border}`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: sortBy !== "Recommended" ? YD.primaryInk : YD.charcoal,
                  cursor: "pointer",
                }}
              >
                <ArrowUpDown size={14} />
                {sortBy === "Recommended" ? "Sort" : sortBy}
              </button>

              {sortOpen && (
                <div
                  role="listbox"
                  aria-label="Sort experts"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    left: 0,
                    minWidth: 180,
                    borderRadius: YD_RADIUS.card,
                    background: YD.white,
                    border: `1px solid ${YD.border}`,
                    boxShadow: "0 8px 20px rgba(32, 30, 43, 0.08)",
                    padding: 6,
                    zIndex: 25,
                    transformOrigin: "top left",
                    animation: reducedMotion ? "none" : `ydDropdownIn 180ms ${SPRING_POP} both`,
                  }}
                >
                  {SORT_OPTIONS.map((option) => {
                    const active = sortBy === option
                    return (
                      <button
                        key={option}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          triggerHaptic(8)
                          setSortBy(option)
                          setSortOpen(false)
                        }}
                        style={{
                          width: "100%",
                          minHeight: 36,
                          padding: "8px 10px",
                          borderRadius: 8,
                          background: active ? YD.primaryTint : "transparent",
                          border: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 13,
                          fontWeight: active ? 600 : 500,
                          color: active ? YD.charcoal : YD.charcoalMuted,
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        {option}
                        {active && <Check size={14} color={YD.primaryText} strokeWidth={2.4} />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <span style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalSubtle }}>
            {filteredExperts.length} {filteredExperts.length === 1 ? "expert" : "experts"}
          </span>
        </div>

        {/* Expandable Format Filter Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: showFilters ? "1fr" : "0fr",
            opacity: showFilters ? 1 : 0,
            transition: `grid-template-rows 200ms ${SPRING_EASE}, opacity 180ms ease`,
          }}
        >
          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                overflowX: "auto",
                scrollbarWidth: "none",
                paddingBottom: 10,
              }}
            >
              {(["All", ...ALL_SESSION_FORMATS] as const).map((fmt) => {
                const active = selectedFormat === fmt
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => {
                      triggerHaptic(6)
                      setSelectedFormat(fmt)
                    }}
                    className="yd-pressable"
                    style={{
                      height: 36,
                      padding: "0 12px",
                      borderRadius: YD_RADIUS.control,
                      background: active ? YD.primary : YD.white,
                      border: `1px solid ${active ? YD.primary : YD.border}`,
                      color: active ? YD.primaryInk : YD.charcoalMuted,
                      fontSize: 12,
                      fontWeight: active ? 600 : 500,
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                    }}
                  >
                    {fmt === "All" ? "All Formats" : fmt}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Category Filter Chips */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            overflowX: "auto",
            scrollbarWidth: "none",
            paddingBottom: 2,
          }}
        >
          {EXPERT_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  triggerHaptic(6)
                  setSelectedCategory(category)
                }}
                className="yd-pressable"
                style={{
                  height: 36,
                  padding: "0 14px",
                  borderRadius: YD_RADIUS.control,
                  background: active ? YD.primary : YD.white,
                  border: `1px solid ${active ? YD.primary : YD.border}`,
                  color: active ? YD.primaryInk : YD.charcoalMuted,
                  fontSize: 13,
                  fontWeight: active ? 600 : 500,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
              >
                {category}
              </button>
            )
          })}
        </div>
      </header>

      {/* ── Scrollable Expert Cards List ── */}
      <div
        ref={scrollRef}
        onScroll={(e) => navState?.setScrollTop("experts:discovery", e.currentTarget.scrollTop)}
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          scrollbarWidth: "none",
          padding: `8px 16px ${SCROLL_BOTTOM_CLEARANCE}`,
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          alignContent: "start",
          gap: YD_SPACE.gridGap,
        }}
      >
        {filteredExperts.length === 0 ? (
          <div
            style={{
              borderRadius: YD_RADIUS.card,
              background: YD.white,
              border: `1px solid ${YD.border}`,
              padding: "24px 18px",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 600, color: YD.charcoal, margin: "0 0 6px" }}>
              No matching experts found
            </h2>
            <p style={{ fontSize: 14, fontWeight: 400, color: YD.charcoalMuted, margin: "0 0 16px", lineHeight: 1.45 }}>
              Try clearing a category, search term, or session format filter.
            </p>
            <button
              type="button"
              onClick={resetAll}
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
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredExperts.map((expert, index) => (
            <article
              key={expert.id}
              onClick={() => {
                triggerHaptic(8)
                onSelectExpert(expert)
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  onSelectExpert(expert)
                }
              }}
              className="yd-pressable"
              style={{
                borderRadius: YD_RADIUS.card,
                background: YD.white,
                border: `1px solid ${YD.border}`,
                padding: YD_SPACE.cardPad,
                display: "flex",
                flexDirection: "column",
                gap: YD_SPACE.gridGap,
                cursor: "pointer",
                animation: reducedMotion
                  ? "none"
                  : `ydFadeUp 200ms ${SPRING_EASE} ${Math.min(index * 35, 160)}ms both`,
              }}
            >
              {/* Top Profile Info */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <ExpertPortrait expert={expert} size={58} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <h2
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      color: YD.charcoal,
                      letterSpacing: "-0.25px",
                      margin: "0 0 2px",
                    }}
                  >
                    {expert.name}
                  </h2>
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: YD.primaryText,
                      margin: "0 0 8px",
                    }}
                  >
                    {expert.designation}
                  </p>

                  {/* Rating & Conversations */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        padding: "3px 8px",
                        borderRadius: 8,
                        background: YD.yellowPastel,
                        fontSize: 12,
                        fontWeight: 600,
                        color: YD.charcoal,
                      }}
                    >
                      <Star size={12} fill={YD.yellow} color={YD.yellow} />
                      {expert.rating.toFixed(1)}
                    </span>

                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 400,
                        color: YD.charcoalMuted,
                      }}
                    >
                      {expert.conversationsLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Next Available Appointment Pill */}
              <div
                style={{
                  borderRadius: 10,
                  background: YD.mint,
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Clock size={14} color={YD.mintText} strokeWidth={2.2} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: YD.mintText }}>
                    Next slot: {expert.nextAvailableLabel}
                  </span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 500, color: YD.charcoalSubtle }}>
                  Prototype
                </span>
              </div>

              {/* Session Formats + CTA Row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 6,
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  {expert.formats.map((format) => (
                    <span
                      key={format}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        padding: "5px 8px",
                        borderRadius: 8,
                        background: YD.surfaceSubtle,
                        fontSize: 12,
                        fontWeight: 500,
                        color: YD.charcoalMuted,
                      }}
                    >
                      <SessionFormatIcon format={format} size={13} />
                      {format}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    triggerHaptic(8)
                    onSelectExpert(expert)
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
                    gap: 5,
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  View Profile
                  <ArrowRight size={14} className="yd-activity-arrow" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  )
}
