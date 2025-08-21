import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MD Azadur Rahman - Full Stack Engineer & AI Enthusiast',
  description: 'Portfolio of MD Azadur Rahman, a dedicated Full Stack Developer with 4+ years of experience specializing in modern web applications and AI integration.',
  keywords: 'Full Stack Developer, React, Next.js, Node.js, AI, Machine Learning, Web Development, Portfolio',
  authors: [{ name: 'MD Azadur Rahman' }],
  creator: 'MD Azadur Rahman',
  openGraph: {
    title: 'MD Azadur Rahman - Full Stack Engineer & AI Enthusiast',
    description: 'Portfolio of MD Azadur Rahman, a dedicated Full Stack Developer with 4+ years of experience specializing in modern web applications and AI integration.',
    url: 'https://azadur-portfolio.vercel.app',
    siteName: 'Azadur Rahman Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MD Azadur Rahman - Full Stack Engineer & AI Enthusiast',
    description: 'Portfolio of MD Azadur Rahman, a dedicated Full Stack Developer with 4+ years of experience specializing in modern web applications and AI integration.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}

