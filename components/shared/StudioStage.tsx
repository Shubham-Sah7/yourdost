import React from "react"
import { YD } from "@/lib/brand"

export function StudioStage({ children }: { children: React.ReactNode }) {
  return (
    <main
      className="flex min-h-svh items-center justify-center py-8"
      style={{
        background: YD.stageBg,
      }}
    >
      <div
        style={{
          padding: 10,
          borderRadius: 44,
          background: "#1B1924",
          boxShadow:
            "0 18px 44px rgba(32, 30, 43, 0.14), 0 2px 8px rgba(32, 30, 43, 0.06)",
        }}
      >
        {children}
      </div>
    </main>
  )
}
