'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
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
import { MouseCursor } from '@/components/ui/MouseCursor'
import { FloatingParticles } from '@/components/ui/FloatingParticles'
import { ThemeToggle } from '@/components/ui/ThemeToggle'


export default function Home() {
  const [portfolioData, setPortfolioData] = useState({
    profile: null,
    projects: [],
    experiences: [],
    skills: [],
    services: [],
    loading: true
  })

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        const [profileRes, projectsRes, experiencesRes, skillsRes, servicesRes] = await Promise.all([
          fetch('/api/profile'),
          fetch('/api/projects'),
          fetch('/api/experiences'),
          fetch('/api/skills'),
          fetch('/api/services')
        ])

        const [profile, projects, experiences, skills, services] = await Promise.all([
          profileRes.json(),
          projectsRes.json(),
          experiencesRes.json(),
          skillsRes.json(),
          servicesRes.json()
        ])

        setPortfolioData({
          profile,
          projects,
          experiences,
          skills,
          services,
          loading: false
        })
      } catch (error) {
        console.error('Error fetching portfolio data:', error)
        setPortfolioData(prev => ({ ...prev, loading: false }))
      }
    }

    fetchPortfolioData()
  }, [])
  if (portfolioData.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  // Error boundary for data issues
  if (!portfolioData.profile && !portfolioData.projects.length && !portfolioData.experiences.length && !portfolioData.skills.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Data Loading Error</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Unable to load portfolio data. Please refresh the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Interactive Background Elements */}
      <FloatingParticles />
      <MouseCursor />
      <ThemeToggle />

      <Navbar profile={portfolioData.profile} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <HeroSection profile={portfolioData.profile} />
        <AboutSection profile={portfolioData.profile} />
        <AIShowcaseSection />
        <SkillsSection skills={portfolioData.skills} />
        <ExperienceSection experiences={portfolioData.experiences} />
        <ProjectsSection projects={portfolioData.projects} />
        <ServicesSection services={portfolioData.services} />
        {/* <BlogSection /> */}
        {/* <TestimonialsSection /> */}
        <ContactSection />
      </motion.div>

      <Footer profile={portfolioData.profile} />
    </main>
  )
}

