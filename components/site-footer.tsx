import { LEARN_ME_A_BITCOIN_URL } from "@/lib/site-links"

export function SiteFooter() {
  return (
    <footer className="z-50 w-full shrink-0 border-t bg-background py-6">
      <div className="flex w-full flex-col items-center justify-between gap-2 px-4 sm:flex-row md:px-6 lg:px-8 2xl:px-10 3xl:px-12">
        <p className="text-xs text-gray-500 2xl:text-sm dark:text-gray-400">© 2026 Poroburu</p>
        <a
          href={LEARN_ME_A_BITCOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-500 2xl:text-sm hover:underline underline-offset-4 dark:text-gray-400"
        >
          learnmeabitcoin.com
        </a>
      </div>
    </footer>
  )
}
