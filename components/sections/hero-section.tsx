import { ChainIconRow } from "@/components/chain-icons"
import { BITCOIN_ORANGE } from "@/lib/constants"

export function HeroSection() {
  return (
    <section
      id="about"
      className="w-full flex-1 py-8 md:py-16 lg:py-24 flex items-center"
      style={{ backgroundColor: BITCOIN_ORANGE }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 w-full max-w-4xl mx-auto text-center">
          <div className="space-y-3 w-full">
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl/none text-white uppercase leading-tight">
              <span className="block whitespace-nowrap">Blockchain Infrastructure</span>
              <span className="block">Autonomous Systems</span>
            </h1>
            <div className="space-y-1 text-white/95 md:text-lg leading-relaxed">
              <p>Building multichain signing infrastructure</p>
              <p>Final-year Software Engineering at York University</p>
            </div>
            <p className="text-white/75 text-sm md:text-base italic pt-1 max-w-2xl mx-auto">
              Crossing the oracle boundary toward digital sovereign network states
            </p>
          </div>
          <ChainIconRow className="flex flex-wrap justify-center items-center gap-4 w-full" />
        </div>
      </div>
    </section>
  )
}
