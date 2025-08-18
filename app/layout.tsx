import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Talent Discovery AI - Discover Your Hidden Talents',
  description: 'AI-powered app to discover and develop your talents through interactive chats, quizzes, and personalized lessons',
  keywords: 'talent discovery, AI, career guidance, skill development, interactive learning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
          {children}
        </div>
      </body>
    </html>
  )
}

