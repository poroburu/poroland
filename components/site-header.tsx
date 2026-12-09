"use client"

import Image from "next/image"
import Link from "next/link"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { BITCOIN_ORANGE } from "@/lib/constants"
import { scrollToSection } from "@/lib/scroll"

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "connect", label: "Connect" },
] as const

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b bg-background">
      <div className="flex h-14 w-full items-center justify-between px-4 md:px-6 lg:px-8 2xl:px-10 3xl:px-12">
        <Link className="flex items-center justify-center" href="#">
          <Image
            src="/porocircle.png"
            alt="Poroburu"
            width={40}
            height={40}
            className="mr-2 rounded-full"
          />
          <span className="hidden sm:inline font-extrabold text-2xl 2xl:text-3xl" style={{ color: BITCOIN_ORANGE }}>
            Poroburu
          </span>
        </Link>
        <nav className="flex gap-4 sm:gap-6 items-center">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="text-sm 2xl:text-base font-medium hover:underline underline-offset-4"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle Theme"
            className="w-9 px-0"
            onClick={() => setTheme(isDark ? "light" : "dark")}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </nav>
      </div>
    </header>
  )
}
