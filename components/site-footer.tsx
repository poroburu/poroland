import { GITHUB_PROFILE_URL, LEARN_ME_A_BITCOIN_URL } from "@/lib/site-links"

export function SiteFooter() {
  return (
    <footer className="z-50 flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background">
      <p className="text-xs text-gray-500 dark:text-gray-400">© 2026 Poroburu.</p>
      <div className="flex flex-wrap gap-4 sm:ml-auto text-xs text-gray-500 dark:text-gray-400">
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4"
        >
          GitHub
        </a>
        <a
          href={LEARN_ME_A_BITCOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4"
        >
          learnmeabitcoin.com
        </a>
      </div>
    </footer>
  )
}
