'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { EnhancedStatCard } from './EnhancedStatCard'
import { EnhancedQuickActionCard } from './EnhancedQuickActionCard'
import {
    Eye,
    Mail,
    Code,
    ChartBar,
    Edit,
    Plus,
    TrendingUp,
    TrendingDown,
    Users,
    Calendar,
    Activity,
    Zap,
    Target,
    Award,
    Clock,
    Star,
    ArrowRight,
    Sparkles,
    Rocket,
    Lightbulb,
    RefreshCw,
    AlertCircle
} from 'lucide-react'

// Enhanced Activity Item
const ActivityItem = ({ activity, index }: {
    activity: {
        type: string;
        text: string;
        time: string;
        priority: string;
        user?: string;
        icon?: any;
    };
    index: number;
}) => {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'bg-red-500'
            case 'medium': return 'bg-yellow-500'
            case 'low': return 'bg-blue-500'
            default: return 'bg-gray-500'
        }
    }

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'message': return <Mail className="h-4 w-4" />
            case 'view': return <Eye className="h-4 w-4" />
            case 'update': return <Edit className="h-4 w-4" />
            case 'skill': return <Code className="h-4 w-4" />
            case 'project': return <Code className="h-4 w-4" />
            default: return <Activity className="h-4 w-4" />
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ x: 5, transition: { duration: 0.2 } }}
        >
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-white dark:from-slate-800 dark:to-slate-700 rounded-xl hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 transition-all duration-300 border border-transparent hover:border-blue-200 dark:hover:border-blue-700">
                <div className={`w-3 h-3 ${getPriorityColor(activity.priority)} rounded-full flex-shrink-0 shadow-lg`}></div>
                <div className="flex-shrink-0">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl shadow-sm">
                        {getTypeIcon(activity.type)}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">
                        {activity.text}
                    </p>
                    <div className="flex items-center space-x-3 mt-1">
                        <div className="flex items-center space-x-1 text-gray-500 dark:text-slate-400">
                            <Clock className="h-3 w-3" />
                            <span className="text-xs">{activity.time}</span>
                        </div>
                        {activity.user && (
                            <div className="flex items-center space-x-1 text-gray-500 dark:text-slate-400">
                                <Users className="h-3 w-3" />
                                <span className="text-xs">{activity.user}</span>
                            </div>
                        )}
                    </div>
                </div>
                <Badge variant="outline" className="text-xs dark:border-slate-600 dark:text-slate-300 capitalize bg-white dark:bg-slate-800">
                    {activity.type}
                </Badge>
            </div>
        </motion.div>
    )
}

export default function AdminOverview() {
    const [dashboardData, setDashboardData] = useState<any>({
        stats: [
            {
                label: 'Portfolio Views',
                value: '0',
                change: 'Loading...',
                icon: Eye,
                color: 'from-blue-500 to-purple-500',
                trend: 'neutral',
                percentage: 0
            },
            {
                label: 'Contact Messages',
                value: '0',
                change: 'Loading...',
                icon: Mail,
                color: 'from-green-500 to-emerald-500',
                trend: 'neutral',
                percentage: 0
            },
            {
                label: 'Active Projects',
                value: '0',
                change: 'Loading...',
                icon: Code,
                color: 'from-orange-500 to-red-500',
                trend: 'neutral',
                percentage: 0
            },
            {
                label: 'Skills Listed',
                value: '0',
                change: 'Loading...',
                icon: ChartBar,
                color: 'from-purple-500 to-pink-500',
                trend: 'neutral',
                percentage: 0
            }
        ],
        recentActivities: []
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const { data: session, status } = useSession()

    // Fetch dashboard data from API
    useEffect(() => {
        if (session) {
            fetchDashboardData()
        }
    }, [session])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/admin?type=dashboard')
            if (!response.ok) {
                throw new Error('Failed to fetch dashboard data')
            }
            const data = await response.json()

            // Update stats with real data and mock percentages for demo
            const updatedStats = [
                {
                    label: 'Portfolio Views',
                    value: data.stats?.views?.toString() || '0',
                    change: data.stats?.viewsChange || 'No data',
                    icon: Eye,
                    color: 'from-blue-500 to-purple-500',
                    trend: data.stats?.viewsTrend || 'neutral',
                    percentage: 75
                },
                {
                    label: 'Contact Messages',
                    value: data.stats?.messages?.toString() || '0',
                    change: data.stats?.messagesChange || 'No data',
                    icon: Mail,
                    color: 'from-green-500 to-emerald-500',
                    trend: data.stats?.messagesTrend || 'neutral',
                    percentage: 60
                },
                {
                    label: 'Active Projects',
                    value: data.stats?.projects?.toString() || '0',
                    change: data.stats?.projectsChange || 'No data',
                    icon: Code,
                    color: 'from-orange-500 to-red-500',
                    trend: data.stats?.projectsTrend || 'neutral',
                    percentage: 85
                },
                {
                    label: 'Skills Listed',
                    value: data.stats?.skills?.toString() || '0',
                    change: data.stats?.skillsChange || 'No data',
                    icon: ChartBar,
                    color: 'from-purple-500 to-pink-500',
                    trend: data.stats?.skillsTrend || 'neutral',
                    percentage: 90
                }
            ]

            setDashboardData({
                stats: updatedStats,
                recentActivities: data.recentActivities || []
            })
            setError(null)
        } catch (err) {
            console.error('Error fetching dashboard data:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data')
        } finally {
            setLoading(false)
        }
    }

    // Enhanced loading state
    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
                    />
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-gray-600 dark:text-slate-400 text-lg"
                    >
                        Loading dashboard...
                    </motion.p>
                </div>
            </div>
        )
    }

    if (!session) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center h-64"
            >
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                        <Zap className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                        Admin Access Required
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-6">
                        Please log in to access your portfolio management dashboard.
                    </p>
                    <Button
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        onClick={() => signIn()}
                        size="lg"
                    >
                        <Sparkles className="mr-2 h-5 w-5" />
                        Sign In
                    </Button>
                </div>
            </motion.div>
        )
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
                    />
                    <p className="text-gray-600 dark:text-slate-400 text-lg">
                        Loading dashboard data...
                    </p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center h-64"
            >
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                        <AlertCircle className="h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
                        Error Loading Dashboard
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-6">{error}</p>
                    <Button
                        onClick={fetchDashboardData}
                        variant="outline"
                        className="hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-colors duration-300"
                    >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Retry
                    </Button>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
        >
            {/* Welcome Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center py-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-100 dark:border-blue-800"
            >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4 shadow-lg">
                    <Rocket className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Welcome back, {session.user?.name || 'Admin'}! 🚀
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Your portfolio is performing great. Here's what's happening today.
                </p>
            </motion.div>

            {/* Stats Overview */}
            <div>
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6 flex items-center gap-3"
                >
                    <div className="w-1 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    Portfolio Overview
                </motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {dashboardData.stats.map((stat: any, index: number) => (
                        <EnhancedStatCard key={index} stat={stat} index={index} />
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div>
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6 flex items-center gap-3"
                >
                    <div className="w-1 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                    Quick Actions
                </motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    <EnhancedQuickActionCard
                        title="Add Project"
                        description="Create a new portfolio project"
                        icon={Plus}
                        href="/admin/projects"
                        color="from-blue-500 to-purple-500"
                        gradient="from-blue-500 to-purple-500"
                        index={0}
                    />
                    <EnhancedQuickActionCard
                        title="Edit Profile"
                        description="Update your personal information"
                        icon={Edit}
                        href="/admin/profile"
                        color="from-green-500 to-emerald-500"
                        gradient="from-green-500 to-emerald-500"
                        index={1}
                    />
                    <EnhancedQuickActionCard
                        title="View Messages"
                        description="Check contact form submissions"
                        icon={Mail}
                        href="/admin/messages"
                        color="from-orange-500 to-red-500"
                        gradient="from-orange-500 to-red-500"
                        index={2}
                    />
                    <EnhancedQuickActionCard
                        title="Manage Skills"
                        description="Update your technical skills"
                        icon={Code}
                        href="/admin/skills"
                        color="from-purple-500 to-pink-500"
                        gradient="from-purple-500 to-pink-500"
                        index={3}
                    />
                </div>
            </div>

            {/* Performance & Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white">
                                <TrendingUp className="h-5 w-5" />
                            </div>
                            <span>Performance Metrics</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-slate-400">Portfolio Views</span>
                                <span className="font-semibold text-green-600">+12%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-slate-400">New Messages</span>
                                <span className="font-semibold text-blue-600">+5%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-slate-400">Project Updates</span>
                                <span className="font-semibold text-purple-600">+8%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                            <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white">
                                <Target className="h-5 w-5" />
                            </div>
                            <span>Upcoming Tasks</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white dark:from-slate-700 dark:to-slate-800 rounded-xl">
                                <div className="flex items-center space-x-3">
                                    <Clock className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                                        Next Review
                                    </span>
                                </div>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    In 3 days
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white dark:from-slate-700 dark:to-slate-800 rounded-xl">
                                <div className="flex items-center space-x-3">
                                    <Calendar className="h-5 w-5 text-green-600" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                                        Backup Due
                                    </span>
                                </div>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    Weekly
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-white dark:from-slate-700 dark:to-slate-800 rounded-xl">
                                <div className="flex items-center space-x-3">
                                    <ChartBar className="h-5 w-5 text-purple-600" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                                        Analytics Report
                                    </span>
                                </div>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    Monthly
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <div>
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-6 flex items-center gap-3"
                >
                    <div className="w-1 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                    Recent Activity
                </motion.h2>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white">
                                <Activity className="h-5 w-5" />
                            </div>
                            <span>Latest Updates</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {dashboardData.recentActivities.length > 0 ? (
                            <div className="space-y-3">
                                {dashboardData.recentActivities.map((activity: any, index: number) => (
                                    <ActivityItem key={index} activity={activity} index={index} />
                                ))}
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Activity className="h-8 w-8 text-gray-400" />
                                </div>
                                <p className="text-gray-500 dark:text-slate-400">
                                    No recent activity to display
                                </p>
                                <p className="text-sm text-gray-400 dark:text-slate-500 mt-1">
                                    Start managing your portfolio to see activity here
                                </p>
                            </motion.div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Motivation Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center py-8 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-100 dark:border-purple-800"
            >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg">
                    <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Keep Building Amazing Things! 🎯
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    Your portfolio is your digital identity. Every update, every project, every skill you add makes it stronger.
                </p>
            </motion.div>
        </motion.div>
    )
}
