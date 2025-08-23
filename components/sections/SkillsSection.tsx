'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function SkillsSection({ skills: propSkills }: { skills?: any[] }) {
  const [skills, setSkills] = useState(propSkills || [])

  useEffect(() => {
    if (propSkills && propSkills.length > 0) {
      setSkills(propSkills)
    }
  }, [propSkills])

  // Fallback static data
  const staticSkillCategories = [
    {
      name: 'Frontend',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'TypeScript', level: 80 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Framer Motion', level: 75 },
        { name: 'Redux Toolkit', level: 85 },
      ]
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 90 },
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'GraphQL', level: 70 },
        { name: 'REST API', level: 95 },
      ]
    },
    {
      name: 'AI/ML',
      skills: [
        { name: 'OpenAI API', level: 90 },
        { name: 'LangChain', level: 80 },
        { name: 'Vector Databases', level: 75 },
        { name: 'LLM Fine-tuning', level: 70 },
        { name: 'Prompt Engineering', level: 85 },
        { name: 'AI Integration', level: 90 },
      ]
    },
    {
      name: 'DevOps',
      skills: [
        { name: 'Docker', level: 85 },
        { name: 'Git', level: 90 },
        { name: 'CI/CD', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Vercel', level: 85 },
        { name: 'Linux', level: 80 },
      ]
    }
  ]

  const skillCategories = skills.length > 0 ? skills.map(skill => ({
    ...skill,
    name: skill.name || 'Untitled Skill',
    category: skill.category || 'General',
    skills: skill.skills || [],
    icon: skill.icon || 'Code'
  })) : staticSkillCategories

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  const getCategoryColor = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case 'frontend':
        return 'from-blue-500 to-cyan-500'
      case 'backend':
        return 'from-green-500 to-emerald-500'
      case 'ai/ml':
        return 'from-purple-500 to-pink-500'
      case 'devops':
        return 'from-orange-500 to-red-500'
      default:
        return 'from-gray-500 to-slate-600'
    }
  }

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 dark:bg-blue-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-200/30 dark:bg-purple-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-200/30 dark:bg-pink-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="outline" className="mb-4 text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30">
              🛠️ Technical Expertise
            </Badge>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Technical <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            My expertise spans full-stack development with a focus on modern web technologies and AI integration
          </motion.p>
        </motion.div>

        {skillCategories.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {skillCategories.map((category, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80 group">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6 flex items-center">
                      <Badge className="mr-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
                        {category.name}
                      </Badge>
                    </h3>
                    <div className="space-y-4">
                      {category.skills.map((skill: any, skillIdx: number) => (
                        <div key={skillIdx} className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                            <span className="text-gray-500 dark:text-gray-400 font-semibold">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                            <motion.div
                              className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 relative"
                              style={{ width: `${skill.level}%` }}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: skillIdx * 0.1 }}
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                            </motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Enhanced Skills Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-8 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200/50 dark:border-blue-700/30 backdrop-blur-sm">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                  Skills Overview
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">4</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">24</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">85%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Average</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">4+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.3;
          }
        }
        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}