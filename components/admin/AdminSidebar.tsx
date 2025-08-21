'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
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
    Contact
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'

const navigation = [
    {
        name: 'Dashboard',
        href: '/admin',
        icon: LayoutDashboard,
        description: 'Overview and analytics'
    },
    {
        name: 'Profile',
        href: '/admin/profile',
        icon: User,
        description: 'Personal information'
    },
    {
        name: 'Projects',
        href: '/admin/projects',
        icon: Code,
        description: 'Portfolio projects'
    },
    {
        name: 'Experience',
        href: '/admin/experience',
        icon: Briefcase,
        description: 'Work experience'
    },
    {
        name: 'Skills',
        href: '/admin/skills',
        icon: Star,
        description: 'Technical skills'
    },
    {
        name: 'Services',
        href: '/admin/services',
        icon: Palette,
        description: 'Services offered'
    },
    {
        name: 'Messages',
        href: '/admin/messages',
        icon: MessageSquare,
        description: 'Contact messages'
    },
    {
        name: 'Contact',
        href: '/admin/contact',
        icon: Contact,
        description: 'Contact information'
    },
    {
        name: 'Submissions',
        href: '/admin/submissions',
        icon: MessageSquare,
        description: 'Contact form submissions'
    },
    {
        name: 'Blog',
        href: '/admin/blog',
        icon: FileText,
        description: 'Blog posts'
    },
    {
        name: 'Analytics',
        href: '/admin/analytics',
        icon: BarChart3,
        description: 'Portfolio analytics'
    },
    {
        name: 'Settings',
        href: '/admin/settings',
        icon: Settings,
        description: 'System settings'
    }
]

export default function AdminSidebar() {
    const pathname = usePathname()
    const [quickStats, setQuickStats] = useState({
        projects: 0,
        skills: 0,
        messages: 0
    })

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
        <div className="fixed left-0 top-16 h-full w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 overflow-y-auto">
            <div className="p-4">
                {/* Navigation Items */}
                <nav className="space-y-2">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'group flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                                    isActive
                                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-r-2 border-blue-600'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        'h-5 w-5 transition-colors duration-200',
                                        isActive
                                            ? 'text-blue-600 dark:text-blue-400'
                                            : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                                    )}
                                />
                                <div className="flex-1">
                                    <div className="font-medium">{item.name}</div>
                                    <div className={cn(
                                        'text-xs transition-colors duration-200',
                                        isActive
                                            ? 'text-blue-600/70 dark:text-blue-400/70'
                                            : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                                    )}>
                                        {item.description}
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
                    <div className="px-3">
                        <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                            Quick Stats
                        </h3>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Projects</span>
                                <span className="font-medium text-gray-900 dark:text-white">{quickStats.projects}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Skills</span>
                                <span className="font-medium text-gray-900 dark:text-white">{quickStats.skills}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Messages</span>
                                <span className="font-medium text-gray-900 dark:text-white">{quickStats.messages}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
