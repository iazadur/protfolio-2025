'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Calendar, Award, Users, Brain, Zap, TrendingUp, Code, Mail, Globe, Github, Linkedin, Twitter } from 'lucide-react'

export function AboutSection({ profile }: { profile?: any }) {
  // Dynamic stats based on profile data
  const stats = [
    {
      icon: Calendar,
      label: 'Years Experience',
      value: profile?.experience || '4+',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Award,
      label: 'Projects Completed',
      value: profile?.projectsCount || '100+',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      label: 'Team Members Led',
      value: profile?.teamSize || '5+',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: MapPin,
      label: 'Based In',
      value: profile?.location || 'Dhaka, BD',
      color: 'from-orange-500 to-red-500'
    },
  ]

  // Dynamic AI achievements based on profile data
  const aiAchievements = [
    {
      icon: Brain,
      title: profile?.aiAchievement1?.title || 'LLM Integration Expert',
      description: profile?.aiAchievement1?.description || 'Successfully integrated GPT-4 and other LLMs in production applications',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: profile?.aiAchievement2?.title || 'AI-Powered Solutions',
      description: profile?.aiAchievement2?.description || 'Built intelligent systems that improved user engagement by 20%',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: profile?.aiAchievement3?.title || 'Performance Optimization',
      description: profile?.aiAchievement3?.description || 'Reduced loading times by 30% through AI-driven optimizations',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Code,
      title: profile?.aiAchievement4?.title || 'AI Development',
      description: profile?.aiAchievement4?.description || 'Developed OCR solutions using OpenAI face detection APIs',
      color: 'from-orange-500 to-red-500'
    }
  ]

  // Dynamic education based on profile data
  const education = profile?.education || [
    {
      degree: 'Bachelor of Science in Computer Science and Engineering',
      institution: 'Northern University of Business and Technology, Khulna',
      period: '2020-2024'
    },
    {
      degree: 'Diploma in Computer Technology',
      institution: 'Satkhira Technical School & College',
      details: 'CGPA: 3.86/4.00'
    }
  ]

  // Dynamic skills based on profile data
  const skills = profile?.skills || ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'AI/ML', 'OpenAI API', 'LLM Integration', 'MongoDB', 'PostgreSQL']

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
    <section id="about" className="py-20 bg-gradient-to-br from-white/80 via-blue-50/80 to-indigo-100/80 dark:from-slate-800/80 dark:via-slate-700/80 dark:to-slate-800/80 relative overflow-hidden">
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
              👨‍💻 About Me
            </Badge>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            {profile?.bio || 'Passionate AI Engineer leveraging cutting-edge technologies to create intelligent, innovative web applications'}
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {profile?.title || 'AI Engineer & Full Stack Developer'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {profile?.bio || "I'm a dedicated AI Engineer and Full Stack Developer with over 4 years of experience specializing in modern web applications and AI integration. My expertise spans across React.js, Next.js, and Node.js ecosystems, with proven skills in LLM fine-tuning, OpenAI API integration, and AI-powered solutions."}
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {profile?.additionalBio || "I have demonstrated leadership in managing development teams and delivering high-impact AI solutions that improve user engagement by 20% and reduce loading times by 30%. Currently working on cutting-edge OCR dashboard solutions using OpenAI technologies at Barikoi."}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {skills.map((tech: string) => (
                <Badge key={tech} variant="secondary" className="text-sm bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300">
                  {tech}
                </Badge>
              ))}
            </motion.div>

            {/* Enhanced Social Links */}
            {(profile?.github || profile?.linkedin || profile?.twitter || profile?.website) && (
              <motion.div variants={itemVariants} className="flex items-center space-x-4 pt-4">
                {profile?.github && (
                  <motion.a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 rounded-xl hover:from-gray-200 hover:to-gray-300 dark:hover:from-slate-600 dark:hover:to-slate-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </motion.a>
                )}
                {profile?.linkedin && (
                  <motion.a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl hover:from-blue-200 hover:to-blue-300 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Linkedin className="h-5 w-5 text-blue-600" />
                  </motion.a>
                )}
                {profile?.twitter && (
                  <motion.a
                    href={profile.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gradient-to-r from-sky-100 to-sky-200 dark:from-sky-900/30 dark:to-sky-800/30 rounded-xl hover:from-sky-200 hover:to-sky-300 dark:hover:from-sky-800/40 dark:hover:to-sky-700/40 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Twitter className="h-5 w-5 text-sky-500" />
                  </motion.a>
                )}
                {profile?.website && (
                  <motion.a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gradient-to-r from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl hover:from-purple-200 hover:to-purple-300 dark:hover:from-purple-800/40 dark:hover:to-purple-700/40 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Globe className="h-5 w-5 text-purple-600" />
                  </motion.a>
                )}
              </motion.div>
            )}
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 group bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80">
                  <CardContent className="p-0">
                    <div className="flex flex-col items-center space-y-3">
                      <div className={`p-4 rounded-2xl bg-gradient-to-r ${stat.color} text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <stat.icon size={28} />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced AI Achievements */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white"
          >
            AI <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Achievements</span>
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiAchievements.map((achievement, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80 overflow-hidden">
                  <CardContent className="p-6 text-center">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${achievement.color} text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <achievement.icon size={28} />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Education & Background */}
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
                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white mr-3">
                    <Code size={20} />
                  </div>
                  Education & Background
                </h3>
                <div className="space-y-4">
                  {education.map((edu: any, index: number) => (
                    <div key={index} className="p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-white/30 dark:border-slate-700/30 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {edu.institution} {edu.period && `• ${edu.period}`}
                      </p>
                      {edu.details && (
                        <p className="text-gray-500 dark:text-gray-500 text-sm mt-1 font-medium">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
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

