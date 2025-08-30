'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import SettingsManager from '@/components/admin/SettingsManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { Settings, Shield, Palette, Bell } from 'lucide-react'

export default function SettingsPage() {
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
                    <div className="p-3 bg-gradient-to-r from-slate-500 to-gray-500 rounded-xl shadow-lg">
                        <Settings className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-slate-600 to-gray-600 bg-clip-text text-transparent">
                            System Settings
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Configure your portfolio settings, security preferences, and system preferences to customize your admin experience.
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
                    <div className="p-4 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-slate-500 rounded-lg">
                                <Settings className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Preferences</h3>
                                <p className="text-sm text-slate-700 dark:text-slate-300">System settings</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <Shield className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Security</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Privacy & access</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-500 rounded-lg">
                                <Bell className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-purple-900 dark:text-purple-100">Notifications</h3>
                                <p className="text-sm text-purple-700 dark:text-purple-300">Alert preferences</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <SettingsManager />
            </Suspense>
        </motion.div>
    )
}
