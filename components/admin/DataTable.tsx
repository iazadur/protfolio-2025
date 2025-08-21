'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
    Edit,
    Trash2,
    Plus,
    Search,
    Filter,
    Eye,
    Save,
    X,
    Check,
    MoreHorizontal
} from 'lucide-react'

interface Column {
    key: string
    label: string
    render?: (value: any, item: any) => React.ReactNode
    editable?: boolean
    type?: 'text' | 'email' | 'select' | 'textarea' | 'multiselect'
    options?: { value: string; label: string }[]
}

interface DataTableProps {
    title: string
    data: any[]
    columns: Column[]
    onAdd?: () => void
    onEdit?: (item: any) => void
    onDelete?: (item: any) => void
    onView?: (item: any) => void
    onUpdate?: (item: any) => void
    searchable?: boolean
    filterable?: boolean
    addButtonText?: string
    emptyMessage?: string
}

export const DataTable = ({
    title,
    data,
    columns,
    onAdd,
    onEdit,
    onDelete,
    onView,
    onUpdate,
    searchable = true,
    filterable = true,
    addButtonText = 'Add New',
    emptyMessage = 'No data available'
}: DataTableProps) => {
    const [searchTerm, setSearchTerm] = useState('')
    const [editingId, setEditingId] = useState<string | null>(null)
    const [editData, setEditData] = useState<any>({})
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null)

    // Filter and search data
    const filteredData = data.filter(item => {
        if (!searchTerm) return true
        return columns.some(column => {
            const value = item[column.key]
            return value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        })
    })

    // Sort data
    const sortedData = [...filteredData].sort((a, b) => {
        if (!sortConfig) return 0

        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
    })

    const handleSort = (key: string) => {
        setSortConfig(current => {
            if (current?.key === key) {
                return current.direction === 'asc'
                    ? { key, direction: 'desc' }
                    : null
            }
            return { key, direction: 'asc' }
        })
    }

    const startEditing = (item: any) => {
        setEditingId(item._id || item.id)
        setEditData({ ...item })
    }

    const cancelEditing = () => {
        setEditingId(null)
        setEditData({})
    }

    const saveEditing = () => {
        if (onUpdate) {
            onUpdate(editData)
        }
        setEditingId(null)
        setEditData({})
    }

    const handleInputChange = (key: string, value: any) => {
        setEditData((prev: any) => ({ ...prev, [key]: value }))
    }

    const renderCell = (column: Column, item: any, isEditing: boolean) => {
        if (isEditing && column.editable) {
            switch (column.type) {
                case 'select':
                    return (
                        <select
                            value={editData[column.key] || ''}
                            onChange={(e) => handleInputChange(column.key, e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100"
                        >
                            {column.options?.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    )
                case 'textarea':
                    return (
                        <textarea
                            value={editData[column.key] || ''}
                            onChange={(e) => handleInputChange(column.key, e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 resize-none"
                            rows={2}
                        />
                    )
                default:
                    return (
                        <Input
                            type={column.type || 'text'}
                            value={editData[column.key] || ''}
                            onChange={(e) => handleInputChange(column.key, e.target.value)}
                            className="w-full"
                        />
                    )
            }
        }

        if (column.render) {
            return column.render(item[column.key], item)
        }

        return item[column.key]
    }

    return (
        <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardHeader className="dark:border-slate-700">
                <div className="flex items-center justify-between">
                    <CardTitle className="dark:text-slate-100">{title}</CardTitle>
                    {onAdd && (
                        <Button
                            onClick={onAdd}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            {addButtonText}
                        </Button>
                    )}
                </div>

                <div className="flex gap-4">
                    {searchable && (
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            />
                        </div>
                    )}
                </div>
            </CardHeader>

            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700">
                                {columns.map((column) => (
                                    <th
                                        key={column.key}
                                        className="text-left py-3 px-4 font-medium text-gray-700 dark:text-slate-200 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
                                        onClick={() => handleSort(column.key)}
                                    >
                                        <div className="flex items-center gap-2">
                                            {column.label}
                                            {sortConfig?.key === column.key && (
                                                <span className="text-blue-500">
                                                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                </span>
                                            )}
                                        </div>
                                    </th>
                                ))}
                                <th className="text-right py-3 px-4 text-gray-700 dark:text-slate-200">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {sortedData.map((item, index) => {
                                    const isEditing = editingId === (item._id || item.id)
                                    return (
                                        <motion.tr
                                            key={item._id || item.id || index}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ duration: 0.2 }}
                                            className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50"
                                        >
                                            {columns.map((column) => (
                                                <td key={column.key} className="py-3 px-4 text-gray-900 dark:text-slate-100">
                                                    {renderCell(column, item, isEditing)}
                                                </td>
                                            ))}
                                            <td className="py-3 px-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {isEditing ? (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                onClick={saveEditing}
                                                                className="bg-green-600 hover:bg-green-700"
                                                            >
                                                                <Check className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={cancelEditing}
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            {onView && (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => onView(item)}
                                                                    className="dark:border-slate-600 dark:text-slate-300"
                                                                >
                                                                    <Eye className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                            {onEdit && (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => startEditing(item)}
                                                                    className="dark:border-slate-600 dark:text-slate-300"
                                                                >
                                                                    <Edit className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                            {onDelete && (
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => onDelete(item)}
                                                                    className="text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-600 dark:hover:bg-red-900/20"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    )
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>

                    {sortedData.length === 0 && (
                        <div className="text-center py-12 text-gray-500 dark:text-slate-400">
                            {emptyMessage}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
