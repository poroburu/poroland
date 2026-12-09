"use client"

import { ConnectSection } from "@/components/sections/connect-section"
import { HeroSection } from "@/components/sections/hero-section"
import { WorkSection } from "@/components/sections/work-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-grow flex flex-col mt-14">
        <HeroSection />
        <WorkSection />
        <ConnectSection />
      </main>
      <SiteFooter />
    </div>
  )
}
