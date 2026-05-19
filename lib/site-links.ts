/** Fill before deploy — links render only when non-empty. */
export const PITCH_DECK_PDF_URL: string | null = null
export const PITCH_VIDEO_YOUTUBE_URL: string | null = null
export const PITCH_DEMO_YOUTUBE_URL: string | null = null

export const OPENKMS_DOCS_URL = "https://poroburu.github.io/openkms/"
export const OPENKMS_SOURCE_URL = "https://github.com/openKMSio/openkms"
export const TMKMS_URL = "https://github.com/iqlusioninc/tmkms"
export const PAY_SH_URL = "https://pay.sh"

export const PAY_INTEGRATION_BRANCH_URL =
  "https://github.com/poroburu/pay/tree/policy-usdc"
export const PAY_INTEGRATION_DIFF_URL =
  "https://github.com/poroburu/pay/compare/04a40a4...policy-usdc"

export const IC_COSMOS_SOURCE_URL = "https://github.com/poroburu/ic-cosmos"

export const GITHUB_PROFILE_URL = "https://github.com/poroburu"
export const X_PROFILE_URL = "https://x.com/poroburu"

/** Fill with your community invite URLs. */
export const DISCORD_URL: string | null = null
export const TELEGRAM_URL: string | null = null
export const LEARN_ME_A_BITCOIN_URL = "https://learnmeabitcoin.com/"

export type SiteLink = {
  label: string
  href: string
  hint?: string
}

export function gtmMaterialLinks(): SiteLink[] {
  const links: SiteLink[] = []
  if (PITCH_DECK_PDF_URL) {
    links.push({ label: "Pitch deck", href: PITCH_DECK_PDF_URL })
  }
  if (PITCH_VIDEO_YOUTUBE_URL) {
    links.push({ label: "Pitch video", href: PITCH_VIDEO_YOUTUBE_URL })
  }
  if (PITCH_DEMO_YOUTUBE_URL) {
    links.push({ label: "Pitch demo", href: PITCH_DEMO_YOUTUBE_URL })
  }
  return links
}
