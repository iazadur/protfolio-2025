'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Brain, Zap, MessageSquare, Eye, Code, TrendingUp, ExternalLink, Github } from 'lucide-react'

export function AIShowcaseSection() {
  const aiProjects = [
    {
      title: 'NotesGPT - AI Note Assistant',
      description: 'Intelligent note-taking assistant powered by GPT-4, featuring smart content generation, summarization, and contextual suggestions.',
      icon: MessageSquare,
      features: ['Smart Content Generation', 'Contextual Summarization', 'Voice-to-Text Integration', 'Multi-language Support'],
      technologies: ['OpenAI API', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel AI SDK'],
      metrics: { users: '500+', accuracy: '95%', response: '<2s' },
      color: 'from-purple-500 to-pink-500',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'TurboSeek - AI Search Engine',
      description: 'Advanced search engine using semantic understanding and natural language processing to deliver precise, context-aware results.',
      icon: Zap,
      features: ['Semantic Search', 'Natural Language Queries', 'Real-time Indexing', 'Smart Ranking Algorithm'],
      technologies: ['OpenAI Embeddings', 'Vector Database', 'Node.js', 'React', 'Elasticsearch'],
      metrics: { queries: '10K+', precision: '92%', speed: '<500ms' },
      color: 'from-blue-500 to-cyan-500',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'PDFtoChat - Document AI',
      description: 'Interactive document analysis platform that transforms PDFs into conversational AI experiences with intelligent Q&A capabilities.',
      icon: Brain,
      features: ['PDF Processing', 'Intelligent Q&A', 'Document Summarization', 'Multi-format Support'],
      technologies: ['OpenAI GPT-4', 'PDF.js', 'LangChain', 'Next.js', 'ChromaDB'],
      metrics: { documents: '1K+', questions: '5K+', accuracy: '89%' },
      color: 'from-green-500 to-emerald-500',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'RateMyRoom - AI Evaluation',
      description: 'AI-driven room evaluation system using computer vision and machine learning to assess interior design and provide recommendations.',
      icon: Eye,
      features: ['Computer Vision', 'Design Analysis', 'Style Recommendations', 'Trend Detection'],
      technologies: ['OpenCV', 'TensorFlow', 'Python', 'FastAPI', 'React Native'],
      metrics: { evaluations: '2K+', accuracy: '87%', satisfaction: '4.8/5' },
      color: 'from-orange-500 to-red-500',
      liveUrl: '#',
      githubUrl: '#'
    }
  ]

  const aiCapabilities = [
    {
      title: 'LLM Integration & Fine-tuning',
      description: 'Expertise in integrating large language models and customizing them for specific use cases.',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      examples: ['GPT-4 Integration', 'Custom Prompt Engineering', 'Fine-tuning for Domain-specific Tasks']
    },
    {
      title: 'Natural Language Processing',
      description: 'Advanced NLP techniques for text analysis, sentiment analysis, and language understanding.',
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500',
      examples: ['Text Classification', 'Entity Recognition', 'Sentiment Analysis', 'Language Translation']
    },
    {
      title: 'Computer Vision & Image Processing',
      description: 'Computer vision solutions for image analysis, object detection, and visual understanding.',
      icon: Eye,
      color: 'from-green-500 to-emerald-500',
      examples: ['Object Detection', 'Image Classification', 'OCR Processing', 'Face Recognition']
    },
    {
      title: 'Machine Learning Pipelines',
      description: 'End-to-end ML pipeline development from data preprocessing to model deployment.',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
      examples: ['Data Preprocessing', 'Model Training', 'Hyperparameter Tuning', 'Model Deployment']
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
    <section id="ai-showcase" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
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
            <Badge variant="secondary" className="mb-4 text-sm font-medium bg-purple-500/20 text-purple-300 border-purple-500/30">
              🤖 AI & Machine Learning
            </Badge>
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            AI <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Showcase</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-300 max-w-3xl mx-auto"
          >
            Exploring the cutting-edge of artificial intelligence through innovative projects and advanced implementations
          </motion.p>
        </motion.div>

        {/* AI Capabilities */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-purple-300"
          >
            Core AI Capabilities
          </motion.h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiCapabilities.map((capability, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 group">
                  <CardHeader className="text-center pb-4">
                    <div className={`p-4 rounded-full bg-gradient-to-r ${capability.color} text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <capability.icon size={24} />
                    </div>
                    <CardTitle className="text-lg text-white group-hover:text-purple-300 transition-colors">
                      {capability.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-300 text-sm mb-4">
                      {capability.description}
                    </p>
                    <div className="space-y-2">
                      {capability.examples.map((example, exIndex) => (
                        <Badge key={exIndex} variant="outline" className="text-xs bg-white/10 text-gray-300 border-white/20">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-purple-300"
          >
            Featured AI Projects
          </motion.h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {aiProjects.map((project, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 group overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${project.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                          <project.icon size={24} />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors">
                            {project.title}
                          </CardTitle>
                          <Badge variant="secondary" className="mt-1 bg-purple-500/20 text-purple-300 border-purple-500/30">
                            AI/ML Project
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-sm text-gray-300 flex items-start">
                            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-3">Performance Metrics</h4>
                      <div className="grid grid-cols-3 gap-4">
                        {Object.entries(project.metrics).map(([key, value]) => (
                          <div key={key} className="text-center p-3 bg-white/5 rounded-lg">
                            <div className="text-lg font-bold text-purple-300">{value}</div>
                            <div className="text-xs text-gray-400 capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs bg-white/10 text-gray-300 border-white/20">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-3 pt-4 border-t border-white/20">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 border-white/30 text-white hover:bg-white/10" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={16} className="mr-2" />
                          View Code
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.div variants={itemVariants}>
            <Card className="p-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4 text-white">
                  Ready to Build AI-Powered Solutions?
                </h3>
                <p className="text-gray-300 mb-6">
                  Let's collaborate on your next AI project. From concept to deployment, I'll help you bring your AI vision to life.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                    <Code className="mr-2 h-5 w-5" />
                    Start AI Project
                  </Button>
                  <Button variant="outline" size="lg" className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20">
                    <Brain className="mr-2 h-5 w-5" />
                    Discuss AI Solutions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-pulse {
          animation: blob 7s infinite;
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
