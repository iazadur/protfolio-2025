'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail, Brain, Zap, Code } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ReactTyped } from 'react-typed'

export function HeroSection({ profile }: { profile?: any }) {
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

  const aiBadges = [
    { icon: Brain, label: 'AI/ML Expert', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, label: 'LLM Integration', color: 'from-blue-500 to-cyan-500' },
    { icon: Code, label: 'Full Stack Dev', color: 'from-green-500 to-emerald-500' }
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300/60 dark:bg-purple-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300/60 dark:bg-yellow-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300/60 dark:bg-pink-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

        {/* Enhanced AI-themed floating elements */}
        <div className="absolute top-20 right-20 w-4 h-4 bg-blue-400 rounded-full animate-ping opacity-75"></div>
        <div className="absolute bottom-32 left-32 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75 animation-delay-1000"></div>
        <div className="absolute top-1/2 left-16 w-2 h-2 bg-pink-400 rounded-full animate-ping opacity-75 animation-delay-2000"></div>

        {/* Additional floating particles */}
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce opacity-60 animation-delay-1000"></div>
        <div className="absolute top-2/3 left-1/4 w-1 h-1 bg-orange-400 rounded-full animate-bounce opacity-60 animation-delay-2000"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <Badge variant="secondary" className="mb-4 text-sm font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            🚀 Available for new opportunities
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
        >
          Hi, I'm {profile?.name || 'MD Azadur Rahman'}
          <br />
          <ReactTyped
            strings={['AI Engineer', 'Full Stack Developer', 'ML Enthusiast']}
            typeSpeed={40}
            backSpeed={50}
            loop
            className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
          />
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-6 font-medium"
        >
          {profile?.title || 'AI Engineer & Full Stack Developer'}
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {profile?.bio || 'Specializing in AI/ML integration, LLM fine-tuning, and building intelligent web applications. Expert in React.js, Next.js, and Node.js ecosystems with proven expertise in OpenAI technologies.'}
        </motion.p>

        {/* Enhanced AI Expertise Badges */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {aiBadges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-2xl bg-gradient-to-r ${badge.color} text-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group`}
            >
              <div className="flex flex-col items-center space-y-2">
                <badge.icon size={24} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="text-xs font-medium">{badge.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
          <Button variant="outline" size="lg" className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:border-blue-500 dark:hover:border-blue-400">
            <Download className="mr-2 h-5 w-5" />
            Download CV
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center space-x-6 mb-12"
        >
          <motion.a
            href={profile?.github || 'https://github.com/iamazadur'}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Github size={24} />
          </motion.a>
          <motion.a
            href={profile?.linkedin || 'https://linkedin.com/in/iamazadur'}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Linkedin size={24} />
          </motion.a>
          <motion.a
            href={`mailto:${profile?.email || 'iamazadur@gmail.com'}`}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Mail size={24} />
          </motion.a>
        </motion.div>

        {/* Enhanced Quick Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-6 max-w-md mx-auto mb-12"
        >
          <motion.div
            className="text-center p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer group"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">4+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
          </motion.div>
          <motion.div
            className="text-center p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer group"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">100+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
          </motion.div>
          <motion.div
            className="text-center p-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 dark:border-white/20 hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 cursor-pointer group"
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-green-600 transition-colors">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">AI Accuracy</div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="animate-bounce"
        >
          <ArrowDown className="mx-auto h-6 w-6 text-gray-400" />
        </motion.div>
      </motion.div>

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
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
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

