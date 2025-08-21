'use client'

import { useSession, signOut } from 'next-auth/react'
import { Bell, Settings, User, LogOut, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useState, useEffect, useRef } from 'react'

export default function AdminTopBar() {
    const { data: session } = useSession()
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [notificationCount, setNotificationCount] = useState(0)
    const userMenuRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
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

    return (
        <div className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 z-50">
            <div className="flex items-center justify-between h-full px-6">
                {/* Left side - Logo and Title */}
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">A</span>
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            Admin Panel
                        </h1>
                    </div>
                </div>

                {/* Right side - Notifications and User Menu */}
                <div className="flex items-center space-x-4">
                    {/* Notifications */}
                    <Button variant="ghost" size="sm" className="relative">
                        <Bell className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                        {notificationCount > 0 && (
                            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs">
                                {notificationCount > 99 ? '99+' : notificationCount}
                            </Badge>
                        )}
                    </Button>

                    {/* User Menu */}
                    <div className="relative" ref={userMenuRef}>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center space-x-2"
                        >
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                                {session?.user?.name || 'Admin'}
                            </span>
                        </Button>

                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-200 dark:border-slate-700 py-1 z-50">
                                <button
                                    onClick={() => setShowUserMenu(false)}
                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                                >
                                    <div className="flex items-center space-x-2">
                                        <User className="h-4 w-4" />
                                        <span>Profile</span>
                                    </div>
                                </button>
                                <button
                                    onClick={() => setShowUserMenu(false)}
                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                                >
                                    <div className="flex items-center space-x-2">
                                        <Settings className="h-4 w-4" />
                                        <span>Settings</span>
                                    </div>
                                </button>
                                <hr className="my-1 border-gray-200 dark:border-slate-700" />
                                <button
                                    onClick={() => signOut()}
                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-700"
                                >
                                    <div className="flex items-center space-x-2">
                                        <LogOut className="h-4 w-4" />
                                        <span>Sign Out</span>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
