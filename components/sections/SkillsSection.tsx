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

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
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
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-6 flex items-center">
                      <Badge className="mr-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        {category.name}
                      </Badge>
                    </h3>
                    <div className="space-y-4">
                      {category.skills.map((skill: any, skillIdx: number) => (
                        <div key={skillIdx} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                              style={{ width: `${skill.level}%` }}
                            ></div>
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
      </div>
    </section>
  )
}