import ExpertBookingFlow from "@/components/experts/ExpertBookingFlow"
import { StudioStage } from "@/components/shared/StudioStage"
import { ALL_SESSION_FORMATS, type SessionFormat } from "@/lib/experts-data"

export default async function ExpertsPage({
  searchParams,
}: {
  searchParams: Promise<{ format?: string | string[] }>
}) {
  const resolved = await searchParams
  const rawFormat = Array.isArray(resolved.format) ? resolved.format[0] : resolved.format
  const initialFormatFilter: SessionFormat | "All" =
    rawFormat && ALL_SESSION_FORMATS.includes(rawFormat as SessionFormat)
      ? (rawFormat as SessionFormat)
      : "All"

  return (
    <StudioStage>
      <ExpertBookingFlow initialFormatFilter={initialFormatFilter} />
    </StudioStage>
  )
}
