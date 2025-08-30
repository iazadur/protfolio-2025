'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
    LayoutDashboard,
    User,
    Code,
    Briefcase,
    Star,
    MessageSquare,
    Settings,
    BarChart3,
    FileText,
    Palette,
    Contact,
    ChevronRight,
    TrendingUp,
    Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'

const navigation = [
    {
        name: 'Dashboard',
        href: '/admin',
        icon: LayoutDashboard,
        description: 'Overview and analytics',
        color: 'from-blue-500 to-purple-500'
    },
    {
        name: 'Profile',
        href: '/admin/profile',
        icon: User,
        description: 'Personal information',
        color: 'from-green-500 to-emerald-500'
    },
    {
        name: 'Projects',
        href: '/admin/projects',
        icon: Code,
        description: 'Portfolio projects',
        color: 'from-orange-500 to-red-500'
    },
    {
        name: 'Experience',
        href: '/admin/experience',
        icon: Briefcase,
        description: 'Work experience',
        color: 'from-purple-500 to-pink-500'
    },
    {
        name: 'Skills',
        href: '/admin/skills',
        icon: Star,
        description: 'Technical skills',
        color: 'from-indigo-500 to-blue-500'
    },
    {
        name: 'Services',
        href: '/admin/services',
        icon: Palette,
        description: 'Services offered',
        color: 'from-teal-500 to-green-500'
    },
    {
        name: 'Messages',
        href: '/admin/messages',
        icon: MessageSquare,
        description: 'Contact messages',
        color: 'from-pink-500 to-rose-500'
    },
    {
        name: 'Contact',
        href: '/admin/contact',
        icon: Contact,
        description: 'Contact information',
        color: 'from-cyan-500 to-blue-500'
    },
    {
        name: 'Submissions',
        href: '/admin/submissions',
        icon: MessageSquare,
        description: 'Contact form submissions',
        color: 'from-violet-500 to-purple-500'
    },
    {
        name: 'Blog',
        href: '/admin/blog',
        icon: FileText,
        description: 'Blog posts',
        color: 'from-amber-500 to-orange-500'
    },
    {
        name: 'Analytics',
        href: '/admin/analytics',
        icon: BarChart3,
        description: 'Portfolio analytics',
        color: 'from-emerald-500 to-teal-500'
    },
    {
        name: 'Settings',
        href: '/admin/settings',
        icon: Settings,
        description: 'System settings',
        color: 'from-slate-500 to-gray-500'
    }
]

export default function AdminSidebar() {
    const pathname = usePathname()
    const [quickStats, setQuickStats] = useState({
        projects: 0,
        skills: 0,
        messages: 0
    })
    const [isCollapsed, setIsCollapsed] = useState(false)

    // Fetch quick stats from API
    useEffect(() => {
        fetchQuickStats()
    }, [])

    const fetchQuickStats = async () => {
        try {
            const response = await fetch('/api/admin?type=quickStats')
            if (response.ok) {
                const data = await response.json()
                setQuickStats({
                    projects: data.projects || 0,
                    skills: data.skills || 0,
                    messages: data.messages || 0
                })
            }
        } catch (error) {
            console.error('Error fetching quick stats:', error)
        }
    }

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={cn(
                "fixed left-0 top-16 h-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-r border-gray-200/50 dark:border-slate-700/50 overflow-y-auto transition-all duration-300 z-40",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            <div className="p-4">
                {/* Collapse Toggle */}
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                    >
                        <ChevronRight className={cn(
                            "h-4 w-4 text-gray-500 transition-transform duration-300",
                            isCollapsed ? "rotate-180" : ""
                        )} />
                    </button>
                </div>

                {/* Navigation Items */}
                <nav className="space-y-2">
                    {navigation.map((item, index) => {
                        const isActive = pathname === item.href
                        return (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                            >
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'group flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden',
                                        isActive
                                            ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-700 dark:text-blue-300 shadow-lg border border-blue-200/50 dark:border-blue-700/50'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 dark:hover:from-slate-700 dark:hover:to-blue-900/10 hover:text-gray-900 dark:hover:text-white hover:shadow-md'
                                    )}
                                >
                                    {/* Active indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeIndicator"
                                            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}

                                    {/* Icon with gradient background */}
                                    <div className={cn(
                                        "p-2 rounded-lg transition-all duration-300",
                                        isActive
                                            ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                                            : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 group-hover:bg-gradient-to-r group-hover:shadow-lg",
                                        isCollapsed ? "mx-auto" : ""
                                    )}>
                                        <item.icon className="h-5 w-5" />
                                    </div>

                                    {/* Text content */}
                                    {!isCollapsed && (
                                        <div className="flex-1 min-w-0">
                                            <div className="font-medium">{item.name}</div>
                                            <div className={cn(
                                                'text-xs transition-colors duration-300 truncate',
                                                isActive
                                                    ? 'text-blue-600/70 dark:text-blue-400/70'
                                                    : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                                            )}>
                                                {item.description}
                                            </div>
                                        </div>
                                    )}

                                    {/* Hover effect overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </Link>
                            </motion.div>
                        )
                    })}
                </nav>

                {/* Bottom Section */}
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-8 pt-6 border-t border-gray-200/50 dark:border-slate-700/50"
                    >
                        <div className="px-3">
                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center">
                                <TrendingUp className="h-3 w-3 mr-2" />
                                Quick Stats
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Projects</span>
                                    <span className="font-bold text-blue-600 dark:text-blue-400">{quickStats.projects}</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Skills</span>
                                    <span className="font-bold text-green-600 dark:text-green-400">{quickStats.skills}</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Messages</span>
                                    <span className="font-bold text-orange-600 dark:text-orange-400">{quickStats.messages}</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-6 px-3">
                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center">
                                <Zap className="h-3 w-3 mr-2" />
                                Quick Actions
                            </h3>
                            <div className="space-y-2">
                                <Link
                                    href="/admin/projects"
                                    className="block p-2 text-xs text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
                                >
                                    + New Project
                                </Link>
                                <Link
                                    href="/admin/messages"
                                    className="block p-2 text-xs text-center bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105"
                                >
                                    View Messages
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    )
}
