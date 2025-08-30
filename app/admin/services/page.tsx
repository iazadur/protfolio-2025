'use client'

import { Suspense } from 'react'
import { motion } from 'framer-motion'
import ServicesManager from '@/components/admin/ServicesManager'
import AdminLoading from '@/components/admin/AdminLoading'
import { Palette, DollarSign, Star, Users } from 'lucide-react'

export default function ServicesPage() {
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
                    <div className="p-3 bg-gradient-to-r from-teal-500 to-green-500 rounded-xl shadow-lg">
                        <Palette className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100 bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                            Services Management
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                            Manage your professional services, pricing plans, and service offerings to attract potential clients and showcase your expertise.
                        </p>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
                >
                    <div className="p-4 bg-gradient-to-r from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20 rounded-xl border border-teal-200/50 dark:border-teal-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-teal-500 rounded-lg">
                                <Palette className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-teal-900 dark:text-teal-100">Services</h3>
                                <p className="text-sm text-teal-700 dark:text-teal-300">Professional offerings</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                                <DollarSign className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100">Pricing</h3>
                                <p className="text-sm text-blue-700 dark:text-blue-300">Competitive rates</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-200/50 dark:border-yellow-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-yellow-500 rounded-lg">
                                <Star className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-yellow-900 dark:text-yellow-100">Quality</h3>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">Premium service</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-700/50">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-500 rounded-lg">
                                <Users className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-purple-900 dark:text-purple-100">Clients</h3>
                                <p className="text-sm text-purple-700 dark:text-purple-300">Customer focus</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content */}
            <Suspense fallback={<AdminLoading />}>
                <ServicesManager />
            </Suspense>
        </motion.div>
    )
}
