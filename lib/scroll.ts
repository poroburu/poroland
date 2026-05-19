import { HEADER_OFFSET } from "@/lib/constants"

export function scrollToSection(id: string) {
  const element = document.getElementById(id)
  if (!element) return

  const elementPosition = element.getBoundingClientRect().top
  const offsetPosition = elementPosition + window.pageYOffset - HEADER_OFFSET

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  })
}
