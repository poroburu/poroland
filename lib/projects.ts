import {
  IC_COSMOS_SOURCE_URL,
  KPARSER2_SOURCE_URL,
  OPENKMS_DOCS_URL,
  OPENKMS_SOURCE_URL,
  PAY_INTEGRATION_DIFF_URL,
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
  linkGroups: LinkGroup[]
  logoSrc?: string
}

export const projects: Project[] = [
  {
    id: "porotoss",
    title: "porotoss",
    featured: true,
    badge: "Live on the ladder",
    role: "Builder · Sep 2026 – present",
    oneLiner:
      "StarCraft II AI bot on the AI Arena ladder: a thin C# client hands every frame to an F# decision policy built on typed engine contracts.",
    bullets: [
      "Two races live on the ladder since November 2026, sharing reusable F# strategy kernels.",
      "Every match runs headless in a pinned arena-client image with no egress, on a K3s cluster with Kueue admission.",
      "Argo Workflows turns each pull request into match verdicts; ephemeral GitHub Actions runners (ARC) on a separate CI cluster.",
      "Runs on a three-node Proxmox cluster with PostgreSQL, S3-compatible object storage and a private OCI registry.",
    ],
    stack: [".NET 10", "F#", "C#", "K3s", "Kueue", "Argo Workflows", "Proxmox", "PostgreSQL"],
    linkGroups: [],
  },
  {
    id: "validators",
    title: "Validator operations",
    role: "Operator · Feb 2022 – Aug 2025",
    oneLiner:
      "Ran proof-of-stake validators as Poroburu: Akash, Jackal, Juno and AtomOne with Neta DAO; Passage and Nomic directly.",
    bullets: [
      "Signing keys kept off the validator hosts with TMKMS and YubiHSM2.",
      "Bonded WAN across multiple ISPs on OpenWrt, with UPS, run to production standards.",
      "On call with the validator community and core teams through upgrades and incidents.",
      "Elected by the Juno validator set as a Development Department delegate (2024).",
    ],
    stack: ["Linux", "Cosmos SDK", "Tendermint", "TMKMS", "YubiHSM2", "OpenWrt"],
    linkGroups: [
      {
        title: "Reference",
        links: [{ label: "TMKMS", href: TMKMS_URL }],
      },
    ],
  },
  {
    id: "kparser2",
    title: "kparser2",
    role: "Builder",
    oneLiner:
      "MMO analytics app with a packet-native telemetry pipeline: C++ capture → ZeroMQ → F# decoders → .NET 8.",
    bullets: [
      "Headless CLI and WPF host share one fixture-tested decoding core.",
      "Used as the harness for agentic development loops.",
      "Protocol knowledge context-engineered from community technical resources and source.",
    ],
    stack: ["C++", "ZeroMQ", "F#", ".NET 8", "WPF"],
    linkGroups: [
      {
        title: "Source",
        links: [{ label: "GitHub", href: KPARSER2_SOURCE_URL }],
      },
    ],
  },
  {
    id: "ic-cosmos",
    title: "IC-Cosmos",
    badge: "v0.1.0-beta",
    role: "Builder · DFINITY developer grant, 2025",
    oneLiner:
      "Rust RPC canister on the Internet Computer that signs and sends Cosmos Hub transactions through threshold ECDSA.",
    bullets: [
      "Selected for a DFINITY developer grant.",
      "Ported ic-solana toward Cosmos: Schnorr → ECDSA, Solana abstractions → Cosmos SDK / Tendermint.",
      "Queries and signs against Cosmos testnet RPC via HTTPS outcalls.",
    ],
    stack: ["Rust", "ICP", "Candid", "Cosmos SDK", "Threshold ECDSA"],
    linkGroups: [
      {
        title: "Source",
        links: [{ label: "GitHub", href: IC_COSMOS_SOURCE_URL }],
      },
    ],
  },
  {
    id: "openkms",
    title: "openKMS",
    badge: "Prototype",
    role: "Builder · Colosseum (Solana) hackathon",
    oneLiner:
      "HSM for on-chain agents: a YubiHSM2-backed Cosmos and Solana signer with a policy engine in front of every signature.",
    bullets: [
      "Same remote-HSM pattern as the validators, packaged for agents on a Raspberry Pi.",
      "Deny-by-default policy engine: rate limits, spend caps, allowlists and kill switches per key.",
      "Integrated with pay.sh, intercepting x402 payment requests from an agent to the signing provider.",
    ],
    stack: ["Rust", "YubiHSM2", "Solana", "Cosmos", "x402"],
    logoSrc: "/openkms-logo.svg",
    linkGroups: [
      {
        title: "Links",
        links: [
          { label: "Source", href: OPENKMS_SOURCE_URL },
          { label: "Docs", href: OPENKMS_DOCS_URL },
          {
            label: "pay.sh signing-provider diff",
            href: PAY_INTEGRATION_DIFF_URL,
            hint: "What it takes to add openKMS as a signing provider",
          },
        ],
      },
    ],
  },
]
