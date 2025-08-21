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
      const data = await response.json()
      setProjects(data)
      setError(null)
    } catch (err) {
      console.error('Error fetching projects:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch projects')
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
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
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
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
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
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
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
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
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
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${categoryColor} text-white`}>
                          <IconComponent size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                            {project.title}
                          </CardTitle>
                          <Badge variant="secondary" className="mt-1">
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
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features</h4>
                        <ul className="space-y-2">
                          {project.features.map((feature: string, featureIndex: number) => (
                            <li key={featureIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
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
                            <Badge key={highlight} variant="outline" className={`text-xs bg-gradient-to-r ${categoryColor} text-white border-none`}>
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
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                      {project.liveUrl && (
                        <Button size="sm" className="flex-1" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} className="mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                      {project.githubUrl ? (
                        <Button variant="outline" size="sm" className="flex-1" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github size={16} className="mr-2" />
                            View Code
                          </a>
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="flex-1" disabled>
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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-none">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  More Projects Available
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  These are just a few highlights from my portfolio. I have completed {projects.length}+ projects across various domains including web applications, mobile apps, and AI-powered solutions.
                </p>
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Github className="mr-2 h-5 w-5" />
                  View All Projects on GitHub
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

