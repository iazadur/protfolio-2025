'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Building, Users, TrendingUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Experience } from '@/lib/types'

export function ExperienceSection({ experiences: propExperiences }: { experiences?: Experience[] }) {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (propExperiences) {
      setExperiences(propExperiences)
      setLoading(false)
    } else {
      fetchExperiences()
    }
  }, [propExperiences])

  const fetchExperiences = async () => {
    try {
      const response = await fetch('/api/experiences')
      if (response.ok) {
        const data = await response.json()
        setExperiences(data)
      }
    } catch (error) {
      console.error('Error fetching experiences:', error)
    } finally {
      setLoading(false)
    }
  }

  const staticExperiences = [
    {
      title: 'AI Engineer & Full Stack Developer',
      company: 'Barikoi',
      location: 'On-site, Dhaka',
      period: 'December 2023 – Present',
      type: 'full-time' as const,
      description: 'Leading AI integration initiatives and developing cutting-edge OCR dashboard solutions using OpenAI face detection APIs. Architecting intelligent web applications with advanced AI capabilities.',
      achievements: [
        'Implementing cutting-edge AI technologies for business automation',
        'Developing OCR solutions with 95% accuracy using OpenAI APIs',
        'Leading AI/ML technology adoption and integration',
        'Creating comprehensive technical documentation for AI systems'
      ],
      technologies: ['OpenAI API', 'React.js', 'Next.js', 'TypeScript', 'AI/ML', 'OCR', 'LLM Integration'],
      startDate: new Date('2023-12-01'),
      endDate: undefined,
      current: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      title: 'Freelance Full Stack Developer',
      company: 'Fiverr & Upwork',
      location: 'Remote',
      period: 'July 2022 – Present',
      type: 'freelance' as const,
      description: 'Completed 100+ projects including JobMQ, Employee Management systems. Maintained excellent client relationships with high ratings and repeat business.',
      achievements: [
        'Completed 100+ successful projects',
        'Maintained high client satisfaction ratings',
        'Collaborated with clients across various industries',
        'Demonstrated strong technical communication skills'
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript'],
      startDate: new Date('2022-07-01'),
      endDate: undefined,
      current: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      title: 'Front-End React.js Developer',
      company: 'Enov Technologies',
      location: 'Remote',
      period: 'September 2022 – December 2023',
      type: 'full-time' as const,
      description: 'Managed and mentored a team of 5 developers. Achieved 30% reduction in loading times through Redux optimization and 20% increase in user engagement.',
      achievements: [
        'Led and mentored a team of 5 developers',
        'Achieved 30% reduction in loading times',
        '20% increase in user engagement',
        'Spearheaded Next.js applications development'
      ],
      technologies: ['React.js', 'Next.js', 'Redux Toolkit', 'TypeScript', 'Team Leadership'],
      startDate: new Date('2022-09-01'),
      endDate: new Date('2023-12-01'),
      current: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      title: 'Front-End Developer',
      company: 'Wavebox',
      location: 'On-site, Dhaka',
      period: 'November 2021 – August 2022',
      type: 'full-time' as const,
      description: 'Led a team of 3 developers in web application development. Achieved 40% improvement in page load times and 15% increase in user satisfaction.',
      achievements: [
        'Led a team of 3 developers',
        '40% improvement in page load times',
        '15% increase in user satisfaction',
        'Successful API integration with cross-browser compatibility'
      ],
      technologies: ['React.js', 'JavaScript', 'REST API', 'Team Management', 'UX/UI'],
      startDate: new Date('2021-11-01'),
      endDate: new Date('2022-08-01'),
      current: false,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      title: 'Software Developer (Internship)',
      company: 'Charles Technology Africa Ltd',
      location: 'Remote',
      period: 'August 2021 – October 2021',
      type: 'contract' as const,
      description: 'Gained foundational experience in full-stack development. Contributed to successful project delivery through testing and development.',
      achievements: [
        'Gained foundational full-stack development experience',
        'Contributed to successful project delivery',
        'Learned industry best practices',
        'Participated in testing and development processes'
      ],
      technologies: ['JavaScript', 'React.js', 'Node.js', 'Testing', 'Full-stack Development'],
      startDate: new Date('2021-08-01'),
      endDate: new Date('2021-10-01'),
      current: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]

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
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  // Use fetched experiences or fallback to static ones
  const displayExperiences = experiences.length > 0 ? experiences : staticExperiences

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-gradient-to-br from-white/80 via-blue-50/80 to-indigo-100/80 dark:from-slate-800/80 dark:via-slate-700/80 dark:to-slate-800/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Work <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto"></div>
            </div>
          </div>
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-white/80 via-blue-50/80 to-indigo-100/80 dark:from-slate-800/80 dark:via-slate-700/80 dark:to-slate-800/80 relative overflow-hidden">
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
              💼 Professional Journey
            </Badge>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Work <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            My professional journey and key achievements in software development
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Enhanced Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 shadow-lg"></div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {displayExperiences.map((exp, index) => (
              <motion.div
                key={('_id' in exp ? exp._id : null) || `static-${index}`}
                variants={itemVariants}
                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:space-x-8`}
              >
                {/* Enhanced Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white dark:border-slate-900 z-10 shadow-lg group-hover:scale-125 transition-transform duration-300"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="hover:shadow-2xl transition-all duration-300 group bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <CardTitle className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {exp.title}
                          </CardTitle>
                          <div className="flex items-center space-x-2 mt-2">
                            <Building size={18} className="text-gray-500" />
                            <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                              {exp.company}
                            </span>
                          </div>
                        </div>
                        <Badge
                          variant={exp.type === 'full-time' ? 'default' : exp.type === 'freelance' ? 'secondary' : 'outline'}
                          className={`${exp.type === 'full-time' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                              exp.type === 'freelance' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                                'bg-gradient-to-r from-gray-500 to-slate-600'
                            } text-white border-none shadow-lg`}
                        >
                          {exp.type}
                        </Badge>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin size={16} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                          <TrendingUp size={18} className="mr-2 text-blue-500" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement: string, achIndex: number) => (
                            <li key={achIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                              <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech: string) => (
                            <Badge key={tech} variant="outline" className="text-xs bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced Experience Summary */}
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
                  Experience Overview
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{displayExperiences.length}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Positions</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">4+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">5+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Team Lead</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">100+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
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

