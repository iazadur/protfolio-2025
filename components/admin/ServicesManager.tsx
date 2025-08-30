'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'
import { Modal } from './Modal'
import { FormField } from './FormField'
import { DataTable } from './DataTable'

interface Service {
    _id: string
    title: string
    description: string
    icon: string
    features: string[]
    price?: string
    category: string
    isActive: boolean
    createdAt: string
    updatedAt: string
}

export default function ServicesManager() {
    const [services, setServices] = useState<Service[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editingService, setEditingService] = useState<Service | null>(null)
    const [formData, setFormData] = useState<{
        title: string
        description: string
        icon: string
        features: string[]
        price: string
        category: string
        isActive: boolean
    }>({
        title: '',
        description: '',
        icon: '',
        features: [''],
        price: '',
        category: '',
        isActive: true
    })

    useEffect(() => {
        fetchServices()
    }, [])

    const fetchServices = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/services')
            if (response.ok) {
                const data = await response.json()
                setServices(data)
            }
        } catch (error) {
            console.error('Error fetching services:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const url = editingService ? `/api/services` : '/api/services'
            const method = editingService ? 'PUT' : 'POST'
            const body = editingService
                ? { ...formData, _id: editingService._id }
                : formData

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            })

            if (response.ok) {
                setShowModal(false)
                setEditingService(null)
                resetForm()
                fetchServices()
            }
        } catch (error) {
            console.error('Error saving service:', error)
        }
    }

    const handleEdit = (service: Service) => {
        setEditingService(service)
        setFormData({
            title: service.title,
            description: service.description,
            icon: service.icon,
            features: service.features,
            price: service.price || '',
            category: service.category,
            isActive: service.isActive
        })
        setShowModal(true)
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this service?')) {
            try {
                const response = await fetch(`/api/services?id=${id}`, {
                    method: 'DELETE'
                })
                if (response.ok) {
                    fetchServices()
                }
            } catch (error) {
                console.error('Error deleting service:', error)
            }
        }
    }

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            icon: '',
            features: [''],
            price: '',
            category: '',
            isActive: true
        })
    }

    const addFeature = () => {
        setFormData(prev => ({
            ...prev,
            features: [...prev.features, '']
        }))
    }

    const removeFeature = (index: number) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index)
        }))
    }

    const updateFeature = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.map((feature, i) =>
                i === index ? value : feature
            )
        }))
    }

    const columns = [
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price' },
        { key: 'isActive', label: 'Status' },
        { key: 'actions', label: 'Actions' }
    ]

    const tableData = services.map(service => ({
        ...service,
        price: service.price || 'Contact',
        isActive: service.isActive ? 'Active' : 'Inactive',
        actions: (
            <div className="flex space-x-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(service)}
                >
                    <Edit className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(service._id)}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        )
    }))

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Services Offered</span>
                        <Button onClick={() => setShowModal(true)}>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Service
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <DataTable
                        title="Services"
                        columns={columns}
                        data={tableData}
                    />
                </CardContent>
            </Card>

            <Modal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false)
                    setEditingService(null)
                    resetForm()
                }}
                title={editingService ? 'Edit Service' : 'Add New Service'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <FormField
                        label="Title"
                        value={formData.title}
                        onChange={(value) => setFormData(prev => ({ ...prev, title: String(value) }))}
                        required
                    />

                    <FormField
                        label="Description"
                        value={formData.description}
                        onChange={(value) => setFormData(prev => ({ ...prev, description: String(value) }))}
                        type="textarea"
                        required
                    />

                    <FormField
                        label="Icon (CSS class or emoji)"
                        value={formData.icon}
                        onChange={(value) => setFormData(prev => ({ ...prev, icon: String(value) }))}
                        placeholder="e.g., 🚀 or icon-class"
                    />

                    <FormField
                        label="Category"
                        value={formData.category}
                        onChange={(value) => setFormData(prev => ({ ...prev, category: String(value) }))}
                        required
                    />

                    <FormField
                        label="Price"
                        value={formData.price}
                        onChange={(value) => setFormData(prev => ({ ...prev, price: String(value) }))}
                        placeholder="e.g., $99/month or Contact for quote"
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Features
                        </label>
                        <div className="space-y-2">
                            {formData.features.map((feature, index) => (
                                <div key={index} className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={feature}
                                        onChange={(e) => updateFeature(index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Feature description"
                                    />
                                    {formData.features.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => removeFeature(index)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addFeature}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Feature
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="isActive"
                            checked={formData.isActive}
                            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="isActive" className="text-sm text-gray-700 dark:text-gray-300">
                            Active Service
                        </label>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                setShowModal(false)
                                setEditingService(null)
                                resetForm()
                            }}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">
                            {editingService ? 'Update Service' : 'Create Service'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
