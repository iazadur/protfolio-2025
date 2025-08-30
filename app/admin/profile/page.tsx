'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import ProfileManager from '@/components/admin/ProfileManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { User, Settings, Shield, Award } from 'lucide-react'

export default function ProfilePage() {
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
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-lg">
                        <User className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            Profile Management
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Update your personal information, bio, and portfolio details to keep your profile current and engaging.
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
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <User className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Personal Info</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Update your basic details</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200/50 dark:border-green-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-green-500 rounded-lg">
                                <Award className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-green-900 dark:text-green-100">Achievements</h3>
                                <p className="text-sm text-green-700 dark:text-green-300">Showcase your accomplishments</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-500 rounded-lg">
                                <Shield className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-purple-900 dark:text-purple-100">Privacy</h3>
                                <p className="text-sm text-purple-700 dark:text-purple-300">Control your visibility</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <ProfileManager />
            </Suspense>
        </motion.div>
    )
}
