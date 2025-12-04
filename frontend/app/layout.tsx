import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Worddee.ai - English Sentence Practice',
  description: 'Practice English sentences with AI feedback and scoring',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
