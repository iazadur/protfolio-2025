'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
    Search,
    Mail,
    Clock,
    User,
    MessageSquare,
    Eye,
    Trash2,
    Archive,
    Reply,
    Filter,
    RefreshCw
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface ContactMessage {
    _id: string
    name: string
    email: string
    subject: string
    message: string
    status: 'unread' | 'read' | 'archived'
    createdAt: string
    updatedAt: string
}

export default function MessagesManager() {
    const [messages, setMessages] = useState<ContactMessage[]>([])
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read' | 'archived'>('all')
    const [refreshing, setRefreshing] = useState(false)

    useEffect(() => {
        fetchMessages()
    }, [])

    const fetchMessages = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/messages')
            if (response.ok) {
                const data = await response.json()
                setMessages(data)
                // Select first message if none selected
                if (!selectedMessage && data.length > 0) {
                    setSelectedMessage(data[0])
                }
            } else {
                throw new Error('Failed to fetch messages')
            }
        } catch (error) {
            console.error('Error fetching messages:', error)
        } finally {
            setLoading(false)
        }
    }

    const refreshMessages = async () => {
        setRefreshing(true)
        await fetchMessages()
        setRefreshing(false)
    }

    const markAsRead = async (messageId: string) => {
        try {
            const response = await fetch(`/api/messages/${messageId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'read' })
            })

            if (response.ok) {
                setMessages(prev => prev.map(msg =>
                    msg._id === messageId ? { ...msg, status: 'read' } : msg
                ))
                if (selectedMessage?._id === messageId) {
                    setSelectedMessage(prev => prev ? { ...prev, status: 'read' } : null)
                }
            }
        } catch (error) {
            console.error('Error marking message as read:', error)
        }
    }

    const archiveMessage = async (messageId: string) => {
        try {
            const response = await fetch(`/api/messages/${messageId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'archived' })
            })

            if (response.ok) {
                setMessages(prev => prev.map(msg =>
                    msg._id === messageId ? { ...msg, status: 'archived' } : msg
                ))
                if (selectedMessage?._id === messageId) {
                    setSelectedMessage(null)
                }
            }
        } catch (error) {
            console.error('Error archiving message:', error)
        }
    }

    const deleteMessage = async (messageId: string) => {
        if (!confirm('Are you sure you want to delete this message?')) return

        try {
            const response = await fetch(`/api/messages/${messageId}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                setMessages(prev => prev.filter(msg => msg._id !== messageId))
                if (selectedMessage?._id === messageId) {
                    setSelectedMessage(null)
                }
            }
        } catch (error) {
            console.error('Error deleting message:', error)
        }
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

        if (diffInHours < 1) return 'Just now'
        if (diffInHours < 24) return `${diffInHours}h ago`
        if (diffInHours < 48) return 'Yesterday'
        return date.toLocaleDateString()
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'unread': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
            case 'read': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
            case 'archived': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
        }
    }

    const filteredMessages = messages.filter(message => {
        const matchesSearch = message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            message.subject.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesStatus = statusFilter === 'all' || message.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const unreadCount = messages.filter(msg => msg.status === 'unread').length

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="h-[calc(100vh-200px)]">
            <Card className="h-full">
                <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <CardTitle className="text-xl">Messages</CardTitle>
                            {unreadCount > 0 && (
                                <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                                    {unreadCount} unread
                                </Badge>
                            )}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={refreshMessages}
                            disabled={refreshing}
                        >
                            <RefreshCw className={cn("h-4 w-4 mr-2", refreshing && "animate-spin")} />
                            Refresh
                        </Button>
                    </div>

                    <div className="flex space-x-4">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                                placeholder="Search messages..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="all">All Messages</option>
                            <option value="unread">Unread</option>
                            <option value="read">Read</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>
                </CardHeader>

                <CardContent className="p-0 h-full">
                    <div className="flex h-full">
                        {/* Left Side - Message List */}
                        <div className="w-1/3 border-r border-gray-200 dark:border-slate-700">
                            <ScrollArea className="h-full">
                                <div className="space-y-1 p-2">
                                    {filteredMessages.length === 0 ? (
                                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                            <Mail className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                            <p>No messages found</p>
                                        </div>
                                    ) : (
                                        filteredMessages.map((message) => (
                                            <div
                                                key={message._id}
                                                className={cn(
                                                    "p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-slate-700/50",
                                                    selectedMessage?._id === message._id && "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700"
                                                )}
                                                onClick={() => {
                                                    setSelectedMessage(message)
                                                    if (message.status === 'unread') {
                                                        markAsRead(message._id)
                                                    }
                                                }}
                                            >
                                                <div className="flex items-start justify-between mb-2">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center space-x-2 mb-1">
                                                            <p className="font-medium text-gray-900 dark:text-slate-100 truncate">
                                                                {message.name}
                                                            </p>
                                                            <Badge
                                                                variant="secondary"
                                                                className={cn("text-xs", getStatusColor(message.status))}
                                                            >
                                                                {message.status}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-sm text-gray-600 dark:text-slate-400 truncate">
                                                            {message.subject}
                                                        </p>
                                                        <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">
                                                            {message.email}
                                                        </p>
                                                    </div>
                                                    <div className="text-xs text-gray-500 dark:text-slate-500 ml-2">
                                                        {formatDate(message.createdAt)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </ScrollArea>
                        </div>

                        {/* Right Side - Message Details */}
                        <div className="flex-1 p-6">
                            {selectedMessage ? (
                                <div className="space-y-6">
                                    {/* Message Header */}
                                    <div className="border-b border-gray-200 dark:border-slate-700 pb-4">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
                                                    {selectedMessage.subject}
                                                </h2>
                                                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-slate-400">
                                                    <div className="flex items-center space-x-1">
                                                        <User className="h-4 w-4" />
                                                        <span>{selectedMessage.name}</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <Mail className="h-4 w-4" />
                                                        <span>{selectedMessage.email}</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1">
                                                        <Clock className="h-4 w-4" />
                                                        <span>{new Date(selectedMessage.createdAt).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => markAsRead(selectedMessage._id)}
                                                    disabled={selectedMessage.status === 'read'}
                                                >
                                                    <Eye className="h-4 w-4 mr-2" />
                                                    Mark Read
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => archiveMessage(selectedMessage._id)}
                                                >
                                                    <Archive className="h-4 w-4 mr-2" />
                                                    Archive
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => deleteMessage(selectedMessage._id)}
                                                    className="text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-600 dark:hover:bg-red-900/20"
                                                >
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Message Content */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-3">
                                            Message
                                        </h3>
                                        <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-4">
                                            <p className="text-gray-700 dark:text-slate-300 whitespace-pre-wrap">
                                                {selectedMessage.message}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className="border-t border-gray-200 dark:border-slate-700 pt-4">
                                        <div className="flex space-x-3">
                                            <Button
                                                variant="outline"
                                                onClick={() => window.open(`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`, '_blank')}
                                            >
                                                <Reply className="h-4 w-4 mr-2" />
                                                Reply via Email
                                            </Button>
                                            <Button
                                                variant="outline"
                                                onClick={() => navigator.clipboard.writeText(selectedMessage.email)}
                                            >
                                                <Mail className="h-4 w-4 mr-2" />
                                                Copy Email
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                                    <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                    <h3 className="text-lg font-medium mb-2">No Message Selected</h3>
                                    <p>Select a message from the list to view its details</p>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
