'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import {
    Eye,
    Mail,
    Code,
    ChartBar,
    Edit,
    Plus,
    TrendingUp,
    Users,
    Calendar,
    Activity
} from 'lucide-react'

// Reusable components
const StatCard = ({ stat }: {
    stat: {
        label: string;
        value: string;
        change: string;
        icon: any;
        color: string;
        trend?: 'up' | 'down' | 'neutral';
    }
}) => {
    const IconComponent = stat.icon
    const getTrendColor = (trend?: 'up' | 'down' | 'neutral') => {
        switch (trend) {
            case 'up': return 'text-green-600 dark:text-green-400'
            case 'down': return 'text-red-600 dark:text-red-400'
            default: return 'text-gray-600 dark:text-gray-400'
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</p>
                            <div className="flex items-center space-x-1">
                                <TrendingUp className={`h-4 w-4 ${getTrendColor(stat.trend)}`} />
                                <p className={`text-sm font-medium ${getTrendColor(stat.trend)}`}>{stat.change}</p>
                            </div>
                        </div>
                        <div className={`p-4 bg-gradient-to-r ${stat.color} rounded-xl text-white shadow-lg`}>
                            <IconComponent className="h-8 w-8" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

const QuickActionCard = ({ title, description, icon: Icon, href, color }: {
    title: string;
    description: string;
    icon: any;
    href: string;
    color: string;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
        >
            <Link href={href}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-6 text-center">
                        <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">{title}</h3>
                        <p className="text-sm text-gray-600 dark:text-slate-400">{description}</p>
                    </CardContent>
                </Card>
            </Link>
        </motion.div>
    )
}

const ActivityItem = ({ activity }: {
    activity: {
        type: string;
        text: string;
        time: string;
        priority: string;
        user?: string;
    }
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
            transition={{ duration: 0.3 }}
        >
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                <div className={`w-3 h-3 ${getPriorityColor(activity.priority)} rounded-full flex-shrink-0`}></div>
                <div className="flex-shrink-0">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        {getTypeIcon(activity.type)}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">{activity.text}</p>
                    <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-500 dark:text-slate-400">{activity.time}</span>
                        {activity.user && (
                            <>
                                <Users className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-500 dark:text-slate-400">{activity.user}</span>
                            </>
                        )}
                    </div>
                </div>
                <Badge variant="outline" className="text-xs dark:border-slate-600 dark:text-slate-300 capitalize">
                    {activity.type}
                </Badge>
            </div>
        </motion.div>
    )
}

export default function AdminOverview() {
    const [dashboardData, setDashboardData] = useState<any>({
        stats: [
            { label: 'Portfolio Views', value: '0', change: 'Loading...', icon: Eye, color: 'from-blue-500 to-purple-500', trend: 'neutral' },
            { label: 'Contact Messages', value: '0', change: 'Loading...', icon: Mail, color: 'from-green-500 to-emerald-500', trend: 'neutral' },
            { label: 'Active Projects', value: '0', change: 'Loading...', icon: Code, color: 'from-orange-500 to-red-500', trend: 'neutral' },
            { label: 'Skills Listed', value: '0', change: 'Loading...', icon: ChartBar, color: 'from-purple-500 to-pink-500', trend: 'neutral' }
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

            // Update stats with real data
            const updatedStats = [
                {
                    label: 'Portfolio Views',
                    value: data.stats?.views?.toString() || '0',
                    change: data.stats?.viewsChange || 'No data',
                    icon: Eye,
                    color: 'from-blue-500 to-purple-500',
                    trend: data.stats?.viewsTrend || 'neutral'
                },
                {
                    label: 'Contact Messages',
                    value: data.stats?.messages?.toString() || '0',
                    change: data.stats?.messagesChange || 'No data',
                    icon: Mail,
                    color: 'from-green-500 to-emerald-500',
                    trend: data.stats?.messagesTrend || 'neutral'
                },
                {
                    label: 'Active Projects',
                    value: data.stats?.projects?.toString() || '0',
                    change: data.stats?.projectsChange || 'No data',
                    icon: Code,
                    color: 'from-orange-500 to-red-500',
                    trend: data.stats?.projectsTrend || 'neutral'
                },
                {
                    label: 'Skills Listed',
                    value: data.stats?.skills?.toString() || '0',
                    change: data.stats?.skillsChange || 'No data',
                    icon: ChartBar,
                    color: 'from-purple-500 to-pink-500',
                    trend: data.stats?.skillsTrend || 'neutral'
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

    // Show loading state
    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-slate-400 text-lg">Loading dashboard...</p>
                </div>
            </div>
        )
    }

    if (!session) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Admin Access Required</h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-6">Please log in to access the admin dashboard.</p>
                    <Button
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        onClick={() => signIn()}
                    >
                        Sign In
                    </Button>
                </div>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-slate-400 text-lg">Loading dashboard data...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">Error Loading Dashboard</h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-6">{error}</p>
                    <Button onClick={fetchDashboardData} variant="outline">
                        Retry
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Stats Overview */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">Portfolio Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {dashboardData.stats.map((stat: any, index: number) => (
                        <StatCard key={index} stat={stat} />
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <QuickActionCard
                        title="Add Project"
                        description="Create a new portfolio project"
                        icon={Plus}
                        href="/admin/projects"
                        color="from-blue-500 to-purple-500"
                    />
                    <QuickActionCard
                        title="Edit Profile"
                        description="Update your personal information"
                        icon={Edit}
                        href="/admin/profile"
                        color="from-green-500 to-emerald-500"
                    />
                    <QuickActionCard
                        title="View Messages"
                        description="Check contact form submissions"
                        icon={Mail}
                        href="/admin/messages"
                        color="from-orange-500 to-red-500"
                    />
                    <QuickActionCard
                        title="Manage Skills"
                        description="Update your technical skills"
                        icon={Code}
                        href="/admin/skills"
                        color="from-purple-500 to-pink-500"
                    />
                </div>
            </div>

            {/* Recent Activity */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">Recent Activity</h2>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Activity className="h-5 w-5" />
                            <span>Latest Updates</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {dashboardData.recentActivities.length > 0 ? (
                            <div className="space-y-3">
                                {dashboardData.recentActivities.map((activity: any, index: number) => (
                                    <ActivityItem key={index} activity={activity} />
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 dark:text-slate-400 text-center py-8">
                                No recent activity to display
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Performance Insights */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-slate-100 mb-4">Performance Insights</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <TrendingUp className="h-5 w-5" />
                                <span>This Month</span>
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

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center space-x-2">
                                <Calendar className="h-5 w-5" />
                                <span>Upcoming</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-slate-400">Next Review</span>
                                    <span className="font-semibold">In 3 days</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-slate-400">Backup Due</span>
                                    <span className="font-semibold">Weekly</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-slate-400">Analytics Report</span>
                                    <span className="font-semibold">Monthly</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
