'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/admin/Modal'
import { useSession } from 'next-auth/react'
import {
    Mail,
    User,
    Calendar,
    Clock,
    Eye,
    Trash2,
    Reply,
    Archive,
    Filter,
    Search,
    CheckCircle,
    AlertCircle,
    Info
} from 'lucide-react'

interface Message {
    _id?: string
    name: string
    email: string
    subject?: string
    message: string
    priority: 'low' | 'medium' | 'high'
    status: 'unread' | 'read' | 'replied' | 'archived'
    createdAt?: Date
    updatedAt?: Date
}

export default function MessagesManager() {
    const [messages, setMessages] = useState<Message[]>([])
    const [filteredMessages, setFilteredMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [priorityFilter, setPriorityFilter] = useState<string>('all')
    const { data: session } = useSession()

    // Fetch messages from API
    useEffect(() => {
        fetchMessages()
    }, [])

    // Filter messages when search or filters change
    useEffect(() => {
        let filtered = messages

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(msg =>
                msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                msg.message.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // Apply status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(msg => msg.status === statusFilter)
        }

        // Apply priority filter
        if (priorityFilter !== 'all') {
            filtered = filtered.filter(msg => msg.priority === priorityFilter)
        }

        setFilteredMessages(filtered)
    }, [messages, searchTerm, statusFilter, priorityFilter])

    const fetchMessages = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/admin')
            if (!response.ok) {
                throw new Error('Failed to fetch messages')
            }
            const data = await response.json()
            if (data.messages) {
                setMessages(data.messages)
            }
            setError(null)
        } catch (err) {
            console.error('Error fetching messages:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch messages')
        } finally {
            setLoading(false)
        }
    }

    const handleStatusUpdate = async (messageId: string, newStatus: string) => {
        try {
            const response = await fetch('/api/admin', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: 'message',
                    action: 'update',
                    data: {
                        _id: messageId,
                        status: newStatus,
                        updatedAt: new Date()
                    }
                })
            })

            if (!response.ok) {
                throw new Error('Failed to update message status')
            }

            // Update local state
            setMessages(prev => prev.map(msg =>
                msg._id === messageId
                    ? { ...msg, status: newStatus as any, updatedAt: new Date() }
                    : msg
            ))
        } catch (err) {
            console.error('Error updating message status:', err)
            setError(err instanceof Error ? err.message : 'Failed to update message status')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this message?')) return

        try {
            const response = await fetch(`/api/admin?type=message&id=${id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                throw new Error('Failed to delete message')
            }

            await fetchMessages()
        } catch (err) {
            console.error('Error deleting message:', err)
            setError(err instanceof Error ? err.message : 'Failed to delete message')
        }
    }

    const handleViewMessage = (message: Message) => {
        setSelectedMessage(message)
        setIsModalOpen(true)

        // Mark as read if unread
        if (message.status === 'unread') {
            handleStatusUpdate(message._id!, 'read')
        }
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setSelectedMessage(null)
    }

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'high': return <AlertCircle className="h-4 w-4 text-red-500" />
            case 'medium': return <Info className="h-4 w-4 text-yellow-500" />
            case 'low': return <CheckCircle className="h-4 w-4 text-green-500" />
            default: return <Info className="h-4 w-4 text-gray-500" />
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200'
            case 'medium': return 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200'
            case 'low': return 'border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-200'
            default: return 'border-gray-200 bg-gray-50 text-gray-800 dark:border-gray-800 dark:bg-gray-900/30 dark:text-gray-200'
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'unread': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
            case 'read': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200'
            case 'replied': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
            case 'archived': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-200'
        }
    }

    const formatDate = (date: Date | string) => {
        if (!date) return 'Recently'
        const d = new Date(date)
        const now = new Date()
        const diffInHours = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60))

        if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`
        } else {
            return d.toLocaleDateString()
        }
    }

    if (!session) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                    Access Denied
                </h2>
                <p className="text-gray-600 dark:text-slate-400">
                    Please log in to access this page.
                </p>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-slate-400">Loading messages...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-500 mb-4">
                    <p className="text-lg font-semibold">Error loading messages</p>
                    <p className="text-sm">{error}</p>
                </div>
                <Button onClick={fetchMessages} variant="outline">
                    Retry
                </Button>
            </div>
        )
    }

    const unreadCount = messages.filter(msg => msg.status === 'unread').length
    const totalCount = messages.length

    return (
        <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                                <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Messages</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{totalCount}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                                <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Unread</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{unreadCount}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Replied</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                                    {messages.filter(msg => msg.status === 'replied').length}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <Label htmlFor="search">Search Messages</Label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    id="search"
                                    placeholder="Search by name, email, or message content..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="statusFilter">Status</Label>
                            <select
                                id="statusFilter"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            >
                                <option value="all">All Status</option>
                                <option value="unread">Unread</option>
                                <option value="read">Read</option>
                                <option value="replied">Replied</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>

                        <div>
                            <Label htmlFor="priorityFilter">Priority</Label>
                            <select
                                id="priorityFilter"
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            >
                                <option value="all">All Priorities</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Messages List */}
            <div className="space-y-4">
                {filteredMessages.length === 0 ? (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-slate-100 mb-2">
                                No messages found
                            </h3>
                            <p className="text-gray-600 dark:text-slate-400">
                                {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
                                    ? 'Try adjusting your filters or search terms.'
                                    : 'You don\'t have any messages yet.'
                                }
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    filteredMessages.map((message) => (
                        <motion.div
                            key={message._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card className={`hover:shadow-lg transition-shadow ${message.status === 'unread' ? 'ring-2 ring-blue-200 dark:ring-blue-800' : ''
                                }`}>
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                                                    {message.name}
                                                </h3>
                                                <Badge className={getPriorityColor(message.priority)}>
                                                    {getPriorityIcon(message.priority)}
                                                    <span className="ml-1 capitalize">{message.priority}</span>
                                                </Badge>
                                                <Badge className={getStatusColor(message.status)}>
                                                    {message.status.charAt(0).toUpperCase() + message.status.slice(1)}
                                                </Badge>
                                            </div>

                                            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-slate-400 mb-3">
                                                <div className="flex items-center space-x-1">
                                                    <Mail className="h-4 w-4" />
                                                    <span>{message.email}</span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Clock className="h-4 w-4" />
                                                    <span>{formatDate(message.createdAt || new Date())}</span>
                                                </div>
                                            </div>

                                            {message.subject && (
                                                <p className="font-medium text-gray-900 dark:text-slate-100 mb-2">
                                                    {message.subject}
                                                </p>
                                            )}

                                            <p className="text-gray-700 dark:text-slate-300 line-clamp-2">
                                                {message.message}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <div className="flex space-x-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleViewMessage(message)}
                                            >
                                                <Eye className="mr-2 h-4 w-4" />
                                                View
                                            </Button>

                                            {message.status === 'unread' && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleStatusUpdate(message._id!, 'read')}
                                                >
                                                    <CheckCircle className="mr-2 h-4 w-4" />
                                                    Mark Read
                                                </Button>
                                            )}

                                            {message.status !== 'replied' && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleStatusUpdate(message._id!, 'replied')}
                                                >
                                                    <Reply className="mr-2 h-4 w-4" />
                                                    Mark Replied
                                                </Button>
                                            )}

                                            {message.status !== 'archived' && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleStatusUpdate(message._id!, 'archived')}
                                                >
                                                    <Archive className="mr-2 h-4 w-4" />
                                                    Archive
                                                </Button>
                                            )}
                                        </div>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(message._id!)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Message Detail Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Message Details"
            >
                {selectedMessage && (
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                                {selectedMessage.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                                    {selectedMessage.name}
                                </h3>
                                <p className="text-gray-600 dark:text-slate-400">
                                    {selectedMessage.email}
                                </p>
                            </div>
                        </div>

                        {selectedMessage.subject && (
                            <div>
                                <Label className="text-sm font-medium text-gray-700 dark:text-slate-300">Subject</Label>
                                <p className="text-gray-900 dark:text-slate-100">{selectedMessage.subject}</p>
                            </div>
                        )}

                        <div>
                            <Label className="text-sm font-medium text-gray-700 dark:text-slate-300">Message</Label>
                            <div className="mt-2 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                                <p className="text-gray-900 dark:text-slate-100 whitespace-pre-wrap">
                                    {selectedMessage.message}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-slate-400">
                            <div className="flex items-center space-x-1">
                                <Calendar className="h-4 w-4" />
                                <span>Received: {formatDate(selectedMessage.createdAt || new Date())}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Badge className={getPriorityColor(selectedMessage.priority)}>
                                    {getPriorityIcon(selectedMessage.priority)}
                                    <span className="ml-1 capitalize">{selectedMessage.priority}</span>
                                </Badge>
                                <Badge className={getStatusColor(selectedMessage.status)}>
                                    {selectedMessage.status.charAt(0).toUpperCase() + selectedMessage.status.slice(1)}
                                </Badge>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    )
}
