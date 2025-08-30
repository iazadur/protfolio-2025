'use client'

import { useSession, signOut } from 'next-auth/react'
import { Bell, Settings, User, LogOut, Menu, Search, Sun, Moon, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdminTopBar() {
    const { data: session } = useSession()
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const [notificationCount, setNotificationCount] = useState(0)
    const [isDarkMode, setIsDarkMode] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const userMenuRef = useRef<HTMLDivElement>(null)
    const notificationsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false)
            }
            if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
                setShowNotifications(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    // Check system theme preference
    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsDarkMode(document.documentElement.classList.contains('dark'))
        }
    }, [])

    // Fetch notification count
    useEffect(() => {
        if (session) {
            fetchNotificationCount()
        }
    }, [session])

    const fetchNotificationCount = async () => {
        try {
            const response = await fetch('/api/admin?type=notifications')
            if (response.ok) {
                const data = await response.json()
                setNotificationCount(data.count || 0)
            }
        } catch (error) {
            console.error('Error fetching notifications:', error)
        }
    }

    const toggleTheme = () => {
        const newTheme = !isDarkMode
        setIsDarkMode(newTheme)
        document.documentElement.classList.toggle('dark', newTheme)
    }

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        // Implement search functionality
        console.log('Searching for:', searchQuery)
    }

    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-gray-200/50 dark:border-slate-700/50 z-50 shadow-sm"
        >
            <div className="flex items-center justify-between h-full px-6">
                {/* Left side - Logo and Title */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex items-center space-x-4"
                >
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                Admin Panel
                            </h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Portfolio Management
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Center - Search Bar */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hidden md:flex flex-1 max-w-md mx-8"
                >
                    <form onSubmit={handleSearch} className="w-full">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search projects, skills, messages..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </form>
                </motion.div>

                {/* Right side - Actions and User Menu */}
                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-center space-x-3"
                >
                    {/* Theme Toggle */}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleTheme}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                    >
                        {isDarkMode ? (
                            <Sun className="h-5 w-5 text-yellow-500" />
                        ) : (
                            <Moon className="h-5 w-5 text-gray-600" />
                        )}
                    </Button>

                    {/* Help */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                    >
                        <HelpCircle className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                    </Button>

                    {/* Notifications */}
                    <div className="relative" ref={notificationsRef}>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <Bell className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                            {notificationCount > 0 && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 flex items-center justify-center"
                                >
                                    <span className="text-xs text-white font-medium">
                                        {notificationCount > 99 ? '99+' : notificationCount}
                                    </span>
                                </motion.div>
                            )}
                        </Button>

                        <AnimatePresence>
                            {showNotifications && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 py-2 z-50"
                                >
                                    <div className="px-4 py-2 border-b border-gray-200 dark:border-slate-700">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {notificationCount > 0 ? (
                                            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                                                <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                                                <p>You have {notificationCount} new notifications</p>
                                            </div>
                                        ) : (
                                            <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                                                <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                                                <p>No new notifications</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="px-4 py-2 border-t border-gray-200 dark:border-slate-700">
                                        <Button variant="ghost" size="sm" className="w-full text-blue-600 hover:text-blue-700">
                                            View All Notifications
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* User Menu */}
                    <div className="relative" ref={userMenuRef}>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                        >
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:block">
                                {session?.user?.name || 'Admin'}
                            </span>
                        </Button>

                        <AnimatePresence>
                            {showUserMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 py-2 z-50"
                                >
                                    <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700">
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                                            {session?.user?.name || 'Admin User'}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {session?.user?.email || 'admin@example.com'}
                                        </p>
                                    </div>

                                    <div className="py-1">
                                        <button
                                            onClick={() => setShowUserMenu(false)}
                                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                                        >
                                            <User className="h-4 w-4 mr-3" />
                                            <span>Profile</span>
                                        </button>
                                        <button
                                            onClick={() => setShowUserMenu(false)}
                                            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                                        >
                                            <Settings className="h-4 w-4 mr-3" />
                                            <span>Settings</span>
                                        </button>
                                    </div>

                                    <div className="border-t border-gray-200 dark:border-slate-700 py-1">
                                        <button
                                            onClick={() => signOut()}
                                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                        >
                                            <LogOut className="h-4 w-4 mr-3" />
                                            <span>Sign Out</span>
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}
