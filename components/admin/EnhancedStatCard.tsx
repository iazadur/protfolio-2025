'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'

interface StatCardProps {
    stat: {
        label: string;
        value: string;
        change: string;
        icon: any;
        color: string;
        trend?: 'up' | 'down' | 'neutral';
        percentage?: number;
    };
    index: number;
}

export const EnhancedStatCard = ({ stat, index }: StatCardProps) => {
    const IconComponent = stat.icon

    const getTrendIcon = (trend?: 'up' | 'down' | 'neutral') => {
        switch (trend) {
            case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />
            case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />
            default: return <Activity className="h-4 w-4 text-gray-500" />
        }
    }

    const getTrendColor = (trend?: 'up' | 'down' | 'neutral') => {
        switch (trend) {
            case 'up': return 'text-green-600 dark:text-green-400'
            case 'down': return 'text-red-600 dark:text-red-400'
            default: return 'text-gray-600 dark:text-gray-400'
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
            }}
        >
            <Card className="relative overflow-hidden group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>

                <CardContent className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-2">
                                {stat.label}
                                {stat.trend && (
                                    <span className="inline-flex items-center gap-1">
                                        {getTrendIcon(stat.trend)}
                                    </span>
                                )}
                            </p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                {stat.value}
                            </p>
                            <div className="flex items-center space-x-2">
                                <span className={`text-sm font-medium ${getTrendColor(stat.trend)}`}>
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                        <div className={`p-4 bg-gradient-to-r ${stat.color} rounded-2xl text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                            <IconComponent className="h-8 w-8" />
                        </div>
                    </div>

                    {/* Hover Effect Line */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500"></div>
                </CardContent>
            </Card>
        </motion.div>
    )
}
