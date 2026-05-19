/** Shared layout classes for consistent width and type scale across breakpoints. */

export const sectionContainer =
  "container mx-auto w-full px-4 md:px-6 2xl:px-10"

export const contentWide =
  "mx-auto w-full max-w-4xl 2xl:max-w-6xl 3xl:max-w-none 3xl:w-[min(120rem,70vw)]"

/**
 * Gap between the previous section and this section's cards.
 * Symmetric py keeps the title vertically centered in this band.
 */
export const sectionTransition =
  "w-full flex flex-col items-center justify-center py-8 md:py-10 lg:py-12 2xl:py-14"

export const sectionTitle =
  "text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl text-center pb-3 2xl:pb-4 border-b-2 border-[#F7931A]"

export const sectionContent =
  "pb-8 md:pb-16 lg:pb-24 2xl:pb-28"
