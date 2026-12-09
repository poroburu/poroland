import { ChainIconRow } from "@/components/chain-icons"
import { BITCOIN_ORANGE } from "@/lib/constants"
import { contentWide, sectionContainer } from "@/lib/layout"

export function HeroSection() {
  return (
    <section
      id="about"
      className="w-full pt-6 pb-4 md:pt-8 md:pb-5 lg:pt-10 lg:pb-6 2xl:pt-12 2xl:pb-8 flex items-center"
      style={{ backgroundColor: BITCOIN_ORANGE }}
    >
      <div className={sectionContainer}>
        <div className={`flex flex-col items-center space-y-6 2xl:space-y-8 ${contentWide} text-center`}>
          <div className="space-y-3 2xl:space-y-4 w-full">
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl 3xl:text-8xl/none text-white uppercase leading-tight">
              <span className="block">Systems &amp; Infrastructure</span>
              <span className="block">Signing · Ops · Telemetry</span>
            </h1>
            <div className="space-y-1 text-white/95 text-base md:text-lg 2xl:text-xl leading-relaxed">
              <p>Final-year Software Engineering at York University</p>
              <p>Open to full-time roles from mid-2027 · Toronto or remote (Ontario)</p>
            </div>
          </div>
          <ChainIconRow className="flex flex-wrap justify-center items-center gap-4 2xl:gap-6 w-full [&_svg]:h-16 [&_svg]:w-16 2xl:[&_svg]:h-20 2xl:[&_svg]:w-20" />
          <p className="text-white/75 text-sm md:text-base 2xl:text-lg italic max-w-2xl 2xl:max-w-3xl mx-auto">
            Crossing the oracle boundary toward digital sovereign network states
          </p>
        </div>
      </div>
    </section>
  )
}
