'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github, Brain, ShoppingCart, BarChart3, MapPin, Code, Eye } from 'lucide-react'

export function ProjectsSection({ projects: propProjects }: { projects?: any[] }) {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch projects from API if not provided as props
  useEffect(() => {
    if (propProjects && propProjects.length > 0) {
      setProjects(propProjects)
      setLoading(false)
    } else {
      fetchProjects()
    }
  }, [propProjects])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/projects')
      if (!response.ok) {
        throw new Error('Failed to fetch projects')
      }
      const result = await response.json()

      // Handle the new API response structure
      if (result.success && result.data && Array.isArray(result.data)) {
        setProjects(result.data)
      } else if (Array.isArray(result)) {
        // Fallback for old API format
        setProjects(result)
      } else {
        console.warn('Unexpected API response format:', result)
        setProjects([])
      }

      setError(null)
    } catch (err) {
      console.error('Error fetching projects:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch projects')
      setProjects([])
    } finally {
      setLoading(false)
    }
  }

  // Map categories to icons
  const getCategoryIcon = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'ai/ml projects':
      case 'ai':
      case 'machine learning':
        return Brain
      case 'e-commerce solutions':
      case 'e-commerce':
        return ShoppingCart
      case 'enterprise applications':
      case 'enterprise':
        return BarChart3
      case 'real-time systems':
      case 'tracking':
        return MapPin
      default:
        return Code
    }
  }

  // Get category color based on project data or fallback
  const getCategoryColor = (project: any) => {
    return project.color || 'from-blue-500 to-purple-500'
  }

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

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A showcase of my most impactful projects across different domains and technologies
            </p>
          </div>
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading projects...</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A showcase of my most impactful projects across different domains and technologies
            </p>
          </div>
          <div className="text-center py-12">
            <div className="text-red-500 mb-4">
              <p className="text-lg font-semibold">Error loading projects</p>
              <p className="text-sm">{error}</p>
            </div>
            <Button onClick={fetchProjects} variant="outline">
              Retry
            </Button>
          </div>
        </div>
      </section>
    )
  }

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A showcase of my most impactful projects across different domains and technologies
            </p>
          </div>
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <p className="text-lg font-semibold">No projects available</p>
              <p className="text-sm">Projects will be displayed here once they are added to the portfolio.</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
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
              🚀 Project Showcase
            </Badge>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            A showcase of my most impactful projects across different domains and technologies
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => {
            const IconComponent = getCategoryIcon(project.category)
            const categoryColor = getCategoryColor(project)

            return (
              <motion.div key={project._id || index} variants={itemVariants}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group overflow-hidden bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-4 rounded-2xl bg-gradient-to-r ${categoryColor} text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <IconComponent size={28} />
                        </div>
                        <div>
                          <CardTitle className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </CardTitle>
                          <Badge variant="secondary" className="mt-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30 dark:border-purple-400/30">
                            {project.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.description}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {project.features && project.features.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                          <Eye size={18} className="mr-2 text-blue-500" />
                          Key Features
                        </h4>
                        <ul className="space-y-2">
                          {project.features.map((feature: string, featureIndex: number) => (
                            <li key={featureIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                              <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.highlights && project.highlights.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Project Highlights</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.highlights.map((highlight: string) => (
                            <Badge key={highlight} variant="outline" className={`text-xs bg-gradient-to-r ${categoryColor} text-white border-none shadow-md`}>
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.map((tech: string) => (
                            <Badge key={tech} variant="secondary" className="text-xs bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                      {project.liveUrl && (
                        <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} className="mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                      {project.githubUrl ? (
                        <Button variant="outline" size="sm" className="flex-1 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:border-blue-500 dark:hover:border-blue-400" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github size={16} className="mr-2" />
                            View Code
                          </a>
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="flex-1 border-2 border-gray-300 dark:border-gray-600" disabled>
                          <Github size={16} className="mr-2" />
                          Code Private
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Enhanced Projects Summary */}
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
                  More Projects Available
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
                  These are just a few highlights from my portfolio. I have completed {projects.length}+ projects across various domains including web applications, mobile apps, and AI-powered solutions.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{projects.length}+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Domains</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">95%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30">
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">4+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years</div>
                  </div>
                </div>
                <div className="text-center">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <Github className="mr-2 h-5 w-5" />
                    View All Projects on GitHub
                  </Button>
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

