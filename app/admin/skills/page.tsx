'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import SkillsManager from '@/components/admin/SkillsManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { Star, Code, TrendingUp, Target } from 'lucide-react'

export default function SkillsPage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            {/* Enhanced Header */}
            <div className="mb-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex items-center space-x-4 mb-6"
                >
                    <div className="p-3 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl shadow-lg">
                        <Star className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                            Skills Management
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Manage your technical skills, programming languages, and competencies to showcase your expertise.
                        </p>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
                >
                    <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-xl border border-indigo-200/50 dark:border-indigo-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-indigo-500 rounded-lg">
                                <Code className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-indigo-900 dark:text-indigo-100">Technical Skills</h3>
                                <p className="text-sm text-indigo-700 dark:text-indigo-300">Programming & frameworks</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Skill Levels</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Track your proficiency</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-xl border border-cyan-200/50 dark:border-cyan-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-cyan-500 rounded-lg">
                                <Target className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-cyan-900 dark:text-cyan-100">Categories</h3>
                                <p className="text-sm text-cyan-700 dark:text-cyan-300">Organize by expertise</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <SkillsManager />
            </Suspense>
        </motion.div>
    )
}
