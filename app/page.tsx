import { Suspense } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { AIShowcaseSection } from '@/components/sections/AIShowcaseSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FloatingParticles } from '@/components/ui/FloatingParticles'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { getPortfolioData } from '@/lib/api'

// Metadata for SEO
export const metadata = {
  title: 'Azadur Rahman - AI Developer & Full Stack Engineer',
  description: 'Professional portfolio of Azadur Rahman, an AI Developer and Full Stack Engineer specializing in AI-powered solutions, web development, and innovative technologies.',
  keywords: 'AI Developer, Full Stack Engineer, Web Development, Machine Learning, React, Next.js, Portfolio',
  authors: [{ name: 'Azadur Rahman' }],
  creator: 'Azadur Rahman',
  openGraph: {
    title: 'Azadur Rahman - AI Developer & Full Stack Engineer',
    description: 'Professional portfolio showcasing AI-powered solutions and full-stack development expertise.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Azadur Rahman - AI Developer & Full Stack Engineer',
    description: 'Professional portfolio showcasing AI-powered solutions and full-stack development expertise.',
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

export default async function Home() {
  // Fetch data server-side for better SEO
  const portfolioData = await getPortfolioData()

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Interactive Background Elements */}
      <FloatingParticles />
      <ThemeToggle />

      <Navbar profile={portfolioData.profile} />

      <Suspense fallback={<LoadingSpinner />}>
        <HeroSection profile={portfolioData.profile} />
        <AboutSection profile={portfolioData.profile} />
        <AIShowcaseSection />
        <SkillsSection skills={portfolioData.skills} />
        <ExperienceSection experiences={portfolioData.experiences} />
        <ProjectsSection projects={portfolioData.projects} />
        <ServicesSection services={portfolioData.services} />
        <ContactSection />
      </Suspense>

      <Footer />
    </main>
  )
}

