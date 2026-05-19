export type ServiceOffering = {
  id: string
  title: string
  description: string
  capabilities: string[]
}

export const services: ServiceOffering[] = [
  {
    id: "community",
    title: "Community Engagement",
    description: "Fostering vibrant and sustainable blockchain communities.",
    capabilities: [
      "Governance and contributor-strategy consulting for decentralized networks",
      "Network-state vision — digital sovereignty, incentives, and adoption paths",
      "Validator-era operational insight (TMKMS, HSM custody) applied to ecosystem strategy",
      "Strategic dialogue with builders and communities via X, Discord, and Telegram",
    ],
  },
  {
    id: "development",
    title: "Blockchain Development",
    description:
      "Custom tools and solutions for blockchain interoperability and governance.",
    capabilities: [
      "Multichain signing and policy-driven custody",
      "Cosmos, Solana, and EVM integration work",
      "HSM-backed infrastructure and deployment",
      "Cross-chain RPC, indexing, and interoperability tooling",
    ],
  },
]
