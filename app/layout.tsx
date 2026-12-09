import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Poroburu',
  description:
    'Poroburu: systems and infrastructure engineer. Final-year Software Engineering at York University, open to full-time roles from mid-2027.',
}
import { ThemeProvider } from "next-themes"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
