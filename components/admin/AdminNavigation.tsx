'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Eye,
    User,
    Code,
    Briefcase,
    Mail,
    Settings,
    Sun,
    Moon,
    LogOut,
    Menu,
    X
} from 'lucide-react'

const navigationItems = [
    { id: 'overview', label: 'Overview', icon: Eye, href: '/admin' },
    { id: 'profile', label: 'Profile', icon: User, href: '/admin/profile' },
    { id: 'projects', label: 'Projects', icon: Code, href: '/admin/projects' },
    { id: 'experience', label: 'Experience', icon: Briefcase, href: '/admin/experience' },
    { id: 'skills', label: 'Skills', icon: Code, href: '/admin/skills' },
    { id: 'messages', label: 'Messages', icon: Mail, href: '/admin/messages' },
    { id: 'settings', label: 'Settings', icon: Settings, href: '/admin/settings' }
]

export default function AdminNavigation() {
    const [theme, setTheme] = useState<'light' | 'dark'>('dark')
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const pathname = usePathname()
    const { data: session } = useSession()

    // Theme toggle functionality
    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
    }

    // Apply theme on mount
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    if (!session) {
        return null
    }

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo and Title */}
                    <div className="flex items-center space-x-4">
                        <Link href="/admin" className="flex items-center space-x-2">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Admin Panel
                            </h1>
                            <Badge variant="outline" className="dark:border-slate-600 dark:text-slate-300">
                                Portfolio Manager
                            </Badge>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-1">
                        {navigationItems.map((item) => {
                            const IconComponent = item.icon
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                            : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="flex items-center space-x-2">
                                        <IconComponent className="h-4 w-4" />
                                        <span>{item.label}</span>
                                    </div>
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Right side controls */}
                    <div className="flex items-center space-x-4">
                        <Button
                            variant="outline"
                            size="sm"
                            className="dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                            onClick={toggleTheme}
                        >
                            {theme === 'light' ? (
                                <Moon className="h-4 w-4" />
                            ) : (
                                <Sun className="h-4 w-4" />
                            )}
                        </Button>

                        <Link href="/" target="_blank">
                            <Button variant="outline" size="sm" className="dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">
                                <Eye className="mr-2 h-4 w-4" />
                                View Portfolio
                            </Button>
                        </Link>

                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                                {session.user?.name?.charAt(0) || 'A'}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className="dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                                onClick={() => signOut()}
                            >
                                <LogOut className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Mobile menu button */}
                        <Button
                            variant="outline"
                            size="sm"
                            className="md:hidden dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                >
                    <nav className="px-4 py-2 space-y-1">
                        {navigationItems.map((item) => {
                            const IconComponent = item.icon
                            const isActive = pathname === item.href
                            return (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive
                                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                            : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <div className="flex items-center space-x-3">
                                        <IconComponent className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </div>
                                </Link>
                            )
                        })}
                    </nav>
                </motion.div>
            )}
        </header>
    )
}

