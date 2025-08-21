'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import {
    MessageSquare,
    Eye,
    Archive,
    Reply,
    Trash2,
    Filter,
    Search,
    Clock,
    User,
    Mail,
    AlertCircle,
    CheckCircle,
    XCircle,
    Star,
    StarOff
} from 'lucide-react'
import { ContactSubmission } from '@/lib/types'

const statusColors = {
    unread: 'bg-red-100 text-red-800 border-red-200',
    read: 'bg-blue-100 text-blue-800 border-blue-200',
    replied: 'bg-green-100 text-green-800 border-green-200',
    archived: 'bg-gray-100 text-gray-800 border-gray-200'
}

const priorityColors = {
    low: 'bg-gray-100 text-gray-800 border-gray-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200'
}

const statusIcons = {
    unread: AlertCircle,
    read: CheckCircle,
    replied: CheckCircle,
    archived: Archive
}

export default function ContactSubmissionsManager() {
    const [submissions, setSubmissions] = useState<ContactSubmission[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null)
    const [statusFilter, setStatusFilter] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [stats, setStats] = useState({
        total: 0,
        unread: 0,
        read: 0,
        replied: 0,
        archived: 0
    })

    useEffect(() => {
        fetchSubmissions()
        fetchStats()
    }, [statusFilter, currentPage])

    const fetchSubmissions = async () => {
        try {
            setLoading(true)
            const response = await fetch(
                `/api/contact/submissions?status=${statusFilter}&page=${currentPage}&limit=20`
            )
            if (response.ok) {
                const data = await response.json()
                setSubmissions(data.submissions)
                setTotalPages(data.pagination.pages)
            }
        } catch (error) {
            console.error('Error fetching submissions:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/contact/submissions?status=all&page=1&limit=1000')
            if (response.ok) {
                const data = await response.json()
                const allSubmissions = data.submissions

                setStats({
                    total: allSubmissions.length,
                    unread: allSubmissions.filter((s: ContactSubmission) => s.status === 'unread').length,
                    read: allSubmissions.filter((s: ContactSubmission) => s.status === 'read').length,
                    replied: allSubmissions.filter((s: ContactSubmission) => s.status === 'replied').length,
                    archived: allSubmissions.filter((s: ContactSubmission) => s.status === 'archived').length
                })
            }
        } catch (error) {
            console.error('Error fetching stats:', error)
        }
    }

    const updateStatus = async (submissionId: string, status: string, priority?: string) => {
        try {
            const response = await fetch('/api/contact/submissions', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ submissionId, status, priority })
            })

            if (response.ok) {
                fetchSubmissions()
                fetchStats()
            }
        } catch (error) {
            console.error('Error updating status:', error)
        }
    }

    const deleteSubmission = async (submissionId: string) => {
        if (!confirm('Are you sure you want to delete this submission?')) return

        try {
            const response = await fetch(`/api/contact/submissions?id=${submissionId}`, {
                method: 'DELETE'
            })

            if (response.ok) {
                fetchSubmissions()
                fetchStats()
            }
        } catch (error) {
            console.error('Error deleting submission:', error)
        }
    }

    const filteredSubmissions = submissions.filter(submission =>
        submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (submission.subject && submission.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
        submission.message.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const getTimeAgo = (date: Date) => {
        const now = new Date()
        const diff = now.getTime() - new Date(date).getTime()
        const minutes = Math.floor(diff / 60000)
        const hours = Math.floor(minutes / 60)
        const days = Math.floor(hours / 24)

        if (days > 0) return `${days}d ago`
        if (hours > 0) return `${hours}h ago`
        if (minutes > 0) return `${minutes}m ago`
        return 'Just now'
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Contact Submissions
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Manage and respond to contact form submissions
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        onClick={() => fetchSubmissions()}
                        variant="outline"
                        size="sm"
                    >
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Refresh
                    </Button>
                </div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-5 gap-4"
            >
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total</p>
                                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.total}</p>
                            </div>
                            <MessageSquare className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-red-600 dark:text-red-400">Unread</p>
                                <p className="text-2xl font-bold text-red-900 dark:text-red-100">{stats.unread}</p>
                            </div>
                            <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Read</p>
                                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.read}</p>
                            </div>
                            <Eye className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-green-600 dark:text-green-400">Replied</p>
                                <p className="text-2xl font-bold text-green-900 dark:text-green-100">{stats.replied}</p>
                            </div>
                            <Reply className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Archived</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.archived}</p>
                            </div>
                            <Archive className="h-8 w-8 text-gray-600 dark:text-gray-400" />
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Filters and Search */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
            >
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search submissions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="unread">Unread</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="replied">Replied</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                </Select>
            </motion.div>

            {/* Submissions List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : filteredSubmissions.length === 0 ? (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                No submissions found
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {searchTerm || statusFilter !== 'all'
                                    ? 'Try adjusting your search or filters'
                                    : 'Contact form submissions will appear here'
                                }
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        <AnimatePresence>
                            {filteredSubmissions.map((submission, index) => (
                                <motion.div
                                    key={submission._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                >
                                    <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                                        <CardContent className="p-6">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="flex items-center space-x-2">
                                                            <User className="h-4 w-4 text-gray-500" />
                                                            <span className="font-medium text-gray-900 dark:text-white">
                                                                {submission.name}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <Mail className="h-4 w-4 text-gray-500" />
                                                            <span className="text-gray-600 dark:text-gray-400">
                                                                {submission.email}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <Clock className="h-4 w-4 text-gray-500" />
                                                            <span className="text-sm text-gray-500">
                                                                {getTimeAgo(submission.createdAt)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {submission.subject && (
                                                        <div>
                                                            <p className="font-medium text-gray-900 dark:text-white">
                                                                {submission.subject}
                                                            </p>
                                                        </div>
                                                    )}

                                                    <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                                                        {submission.message}
                                                    </p>

                                                    <div className="flex items-center space-x-2">
                                                        <Badge className={statusColors[submission.status]}>
                                                            <span className="flex items-center space-x-1">
                                                                {React.createElement(statusIcons[submission.status], { className: 'h-3 w-3' })}
                                                                <span className="capitalize">{submission.status}</span>
                                                            </span>
                                                        </Badge>

                                                        <Badge className={priorityColors[submission.priority]}>
                                                            <span className="flex items-center space-x-1">
                                                                {submission.priority === 'high' ? (
                                                                    <Star className="h-3 w-3" />
                                                                ) : (
                                                                    <StarOff className="h-3 w-3" />
                                                                )}
                                                                <span className="capitalize">{submission.priority}</span>
                                                            </span>
                                                        </Badge>
                                                    </div>
                                                </div>

                                                <div className="flex items-center space-x-2 ml-4">
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => setSelectedSubmission(submission)}
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent className="max-w-2xl">
                                                            <DialogHeader>
                                                                <DialogTitle>Contact Submission Details</DialogTitle>
                                                            </DialogHeader>
                                                            <div className="space-y-4">
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <div>
                                                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                                                        <p className="text-gray-900 dark:text-white">{submission.name}</p>
                                                                    </div>
                                                                    <div>
                                                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                                                        <p className="text-gray-900 dark:text-white">{submission.email}</p>
                                                                    </div>
                                                                </div>
                                                                {submission.subject && (
                                                                    <div>
                                                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                                                                        <p className="text-gray-900 dark:text-white">{submission.subject}</p>
                                                                    </div>
                                                                )}
                                                                <div>
                                                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                                                                    <p className="text-gray-900 dark:text-white whitespace-pre-wrap">{submission.message}</p>
                                                                </div>
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <div>
                                                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Received</label>
                                                                        <p className="text-gray-900 dark:text-white">{formatDate(submission.createdAt)}</p>
                                                                    </div>
                                                                    <div>
                                                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">IP Address</label>
                                                                        <p className="text-gray-900 dark:text-white">{submission.ip}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </DialogContent>
                                                    </Dialog>

                                                    <Select
                                                        value={submission.status}
                                                        onValueChange={(status) => updateStatus(submission._id!, status)}
                                                    >
                                                        <SelectTrigger className="w-32">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="unread">Unread</SelectItem>
                                                            <SelectItem value="read">Read</SelectItem>
                                                            <SelectItem value="replied">Replied</SelectItem>
                                                            <SelectItem value="archived">Archived</SelectItem>
                                                        </SelectContent>
                                                    </Select>

                                                    <Select
                                                        value={submission.priority}
                                                        onValueChange={(priority) => updateStatus(submission._id!, submission.status, priority)}
                                                    >
                                                        <SelectTrigger className="w-24">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="low">Low</SelectItem>
                                                            <SelectItem value="medium">Medium</SelectItem>
                                                            <SelectItem value="high">High</SelectItem>
                                                        </SelectContent>
                                                    </Select>

                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => deleteSubmission(submission._id!)}
                                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center justify-center space-x-2"
                >
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </Button>

                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Page {currentPage} of {totalPages}
                    </span>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </Button>
                </motion.div>
            )}
        </div>
    )
}
