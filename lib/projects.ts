import {
  gtmMaterialLinks,
  IC_COSMOS_SOURCE_URL,
  OPENKMS_DOCS_URL,
  OPENKMS_SOURCE_URL,
  PAY_INTEGRATION_BRANCH_URL,
  PAY_INTEGRATION_DIFF_URL,
  PAY_SH_URL,
  TMKMS_URL,
  type SiteLink,
} from "@/lib/site-links"

export type LinkGroup = {
  title: string
  links: SiteLink[]
}

export type Project = {
  id: string
  title: string
  badge?: string
  featured?: boolean
  role: string
  oneLiner: string
  bullets: string[]
  stack: string[]
  roadmap?: string[]
  linkGroups: LinkGroup[]
  logoSrc?: string
}

export const projects: Project[] = [
  {
    id: "openkms",
    title: "openKMS",
    featured: true,
    role: "Founder / technical lead",
    oneLiner:
      "YubiHSM2-backed, deny-by-default multichain transaction signer. Modular architecture with EVM on the roadmap; Solana and Cosmos proved the proof of concept.",
    bullets: [
      "Private keys never leave the HSM — generated or imported under ceremony.",
      "Per-key policy: rate limits, spend caps, allowlists, and kill switches before any signature.",
      "Built for the agentic economy: wallets and agents sign through policy, not raw key material.",
    ],
    stack: ["Rust", "YubiHSM2", "Modular signers", "Multichain", "EVM · Solana · Cosmos"],
    roadmap: ["Agent harnesses", "Partner integrations", "Managed KMS revenue"],
    logoSrc: "/openkms-logo.svg",
    linkGroups: [
      {
        title: "Product",
        links: [
          { label: "Docs", href: OPENKMS_DOCS_URL },
          { label: "Source", href: OPENKMS_SOURCE_URL },
          { label: "TMKMS inspiration", href: TMKMS_URL },
        ],
      },
      {
        title: "Colosseum",
        links: [{ label: "pay.sh hackathon POC", href: PAY_SH_URL }],
      },
      {
        title: "Integration reference",
        links: [
          { label: "Pay integration branch", href: PAY_INTEGRATION_BRANCH_URL },
          {
            label: "Signing provider diff",
            href: PAY_INTEGRATION_DIFF_URL,
            hint: "What it takes to add openKMS as a signing provider",
          },
        ],
      },
      {
        title: "Materials",
        links: gtmMaterialLinks(),
      },
    ],
  },
  {
    id: "ic-cosmos",
    title: "IC-Cosmos",
    badge: "Proof of concept",
    role: "Builder",
    oneLiner:
      "Internet Computer canisters connected to Cosmos via HTTPS outcalls and threshold ECDSA signing.",
    bullets: [
      "Final production milestone was not delivered — this remains a learning artifact.",
      "Functionally signs and queries against ATOM provider testnet RPC today.",
      "Where Cosmos depth was developed before the current multichain signing focus.",
    ],
    stack: ["Rust", "ICP", "Candid", "Cosmos"],
    linkGroups: [
      {
        title: "Source",
        links: [{ label: "GitHub", href: IC_COSMOS_SOURCE_URL }],
      },
    ],
  },
]
