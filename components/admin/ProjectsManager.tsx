'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/admin/Modal'
import { useSession } from 'next-auth/react'
import { Plus, Edit, Trash2, Eye, ExternalLink, Github, Calendar, Code } from 'lucide-react'

interface Project {
    _id?: string
    title: string
    description: string
    shortDescription?: string
    image?: string
    technologies: string[]
    features: string[]
    highlights: string[]
    githubUrl?: string
    liveUrl?: string
    status: 'active' | 'completed' | 'archived'
    featured: boolean
    category: string
    color?: string
    createdAt?: Date
    updatedAt?: Date
}

export default function ProjectsManager() {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingProject, setEditingProject] = useState<Project | null>(null)
    const [formData, setFormData] = useState<Project>({
        title: '',
        description: '',
        shortDescription: '',
        image: '',
        technologies: [],
        features: [],
        highlights: [],
        githubUrl: '',
        liveUrl: '',
        status: 'active',
        featured: false,
        category: '',
        color: 'from-blue-500 to-purple-500'
    })
    const { data: session } = useSession()

    // Fetch projects from API
    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/projects')
            if (!response.ok) {
                throw new Error('Failed to fetch projects')
            }
            const data = await response.json()
            setProjects(data)
            setError(null)
        } catch (err) {
            console.error('Error fetching projects:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch projects')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await fetch('/api/admin', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: 'project',
                    action: editingProject ? 'update' : 'create',
                    data: editingProject
                        ? { ...formData, _id: editingProject._id }
                        : formData
                })
            })

            if (!response.ok) {
                throw new Error('Failed to save project')
            }

            // Refresh data and close modal
            await fetchProjects()
            handleCloseModal()
        } catch (err) {
            console.error('Error saving project:', err)
            setError(err instanceof Error ? err.message : 'Failed to save project')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this project?')) return

        try {
            const response = await fetch(`/api/admin?type=project&id=${id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                throw new Error('Failed to delete project')
            }

            await fetchProjects()
        } catch (err) {
            console.error('Error deleting project:', err)
            setError(err instanceof Error ? err.message : 'Failed to delete project')
        }
    }

    const handleEdit = (project: Project) => {
        setEditingProject(project)
        setFormData(project)
        setIsModalOpen(true)
    }

    const handleAdd = () => {
        setEditingProject(null)
        setFormData({
            title: '',
            description: '',
            shortDescription: '',
            image: '',
            technologies: [],
            features: [],
            highlights: [],
            githubUrl: '',
            liveUrl: '',
            status: 'active',
            featured: false,
            category: '',
            color: 'from-blue-500 to-purple-500'
        })
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingProject(null)
        setFormData({
            title: '',
            description: '',
            shortDescription: '',
            image: '',
            technologies: [],
            features: [],
            highlights: [],
            githubUrl: '',
            liveUrl: '',
            status: 'active',
            featured: false,
            category: '',
            color: 'from-blue-500 to-purple-500'
        })
    }

    const handleInputChange = (field: keyof Project, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleTechnologyChange = (index: number, value: string) => {
        const newTechnologies = [...formData.technologies]
        newTechnologies[index] = value
        setFormData(prev => ({ ...prev, technologies: newTechnologies }))
    }

    const addTechnology = () => {
        setFormData(prev => ({ ...prev, technologies: [...prev.technologies, ''] }))
    }

    const removeTechnology = (index: number) => {
        setFormData(prev => ({
            ...prev,
            technologies: prev.technologies.filter((_, i) => i !== index)
        }))
    }

    const handleFeatureChange = (index: number, value: string) => {
        const newFeatures = [...formData.features]
        newFeatures[index] = value
        setFormData(prev => ({ ...prev, features: newFeatures }))
    }

    const addFeature = () => {
        setFormData(prev => ({ ...prev, features: [...prev.features, ''] }))
    }

    const removeFeature = (index: number) => {
        setFormData(prev => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index)
        }))
    }

    const handleHighlightChange = (index: number, value: string) => {
        const newHighlights = [...formData.highlights]
        newHighlights[index] = value
        setFormData(prev => ({ ...prev, highlights: newHighlights }))
    }

    const addHighlight = () => {
        setFormData(prev => ({ ...prev, highlights: [...prev.highlights, ''] }))
    }

    const removeHighlight = (index: number) => {
        setFormData(prev => ({
            ...prev,
            highlights: prev.highlights.filter((_, i) => i !== index)
        }))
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
                    <p className="text-gray-600 dark:text-slate-400">Loading projects...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-500 mb-4">
                    <p className="text-lg font-semibold">Error loading projects</p>
                    <p className="text-sm">{error}</p>
                </div>
                <Button onClick={fetchProjects} variant="outline">
                    Retry
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header with Add Button */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                        {projects.length} Project{projects.length !== 1 ? 's' : ''}
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400">
                        Showcase your work and highlight your achievements
                    </p>
                </div>
                <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Project
                </Button>
            </div>

            {/* Projects Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <motion.div
                        key={project._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow overflow-hidden">
                            {project.image && (
                                <div className="aspect-video bg-gray-200 dark:bg-slate-700 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                                                {project.title}
                                            </h3>
                                            {project.featured && (
                                                <Badge variant="default" className="text-xs">
                                                    Featured
                                                </Badge>
                                            )}
                                        </div>
                                        <Badge variant="outline" className="mb-2">
                                            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                                        </Badge>
                                        <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">
                                            {project.shortDescription}
                                        </p>
                                        {project.technologies && project.technologies.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {project.technologies.map((tech, index) => (
                                                    <Badge key={index} variant="secondary" className="text-xs">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                        {project.features && project.features.length > 0 && (
                                            <div className="mb-3">
                                                <h4 className="text-xs font-medium text-gray-700 dark:text-slate-300 mb-1">Features:</h4>
                                                <div className="space-y-1">
                                                    {project.features.slice(0, 2).map((feature, index) => (
                                                        <p key={index} className="text-xs text-gray-600 dark:text-slate-400 flex items-start">
                                                            <span className="w-1 h-1 bg-blue-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                                                            {feature}
                                                        </p>
                                                    ))}
                                                    {project.features.length > 2 && (
                                                        <p className="text-xs text-gray-500 dark:text-slate-500">
                                                            +{project.features.length - 2} more features
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        {project.highlights && project.highlights.length > 0 && (
                                            <div className="mb-3">
                                                <h4 className="text-xs font-medium text-gray-700 dark:text-slate-300 mb-1">Highlights:</h4>
                                                <div className="flex flex-wrap gap-1">
                                                    {project.highlights.slice(0, 3).map((highlight, index) => (
                                                        <Badge key={index} variant="outline" className="text-xs">
                                                            {highlight}
                                                        </Badge>
                                                    ))}
                                                    {project.highlights.length > 3 && (
                                                        <Badge variant="outline" className="text-xs">
                                                            +{project.highlights.length - 3}
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-slate-400">
                                            <Calendar className="h-3 w-3" />
                                            <span>
                                                {project.createdAt
                                                    ? new Date(project.createdAt).toLocaleDateString()
                                                    : 'Recently'
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-2">
                                        {project.githubUrl && (
                                            <Button variant="outline" size="sm" asChild>
                                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                    <Github className="h-4 w-4" />
                                                </a>
                                            </Button>
                                        )}
                                        {project.liveUrl && (
                                            <Button variant="outline" size="sm" asChild>
                                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="h-4 w-4" />
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                    <div className="flex space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleEdit(project)}
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(project._id!)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingProject ? 'Edit Project' : 'Add New Project'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="title">Project Title *</Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            placeholder="e.g., AI Chat Application"
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="shortDescription">Short Description *</Label>
                        <Input
                            id="shortDescription"
                            value={formData.shortDescription}
                            onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                            placeholder="Brief description for project cards"
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="description">Full Description *</Label>
                        <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            placeholder="Detailed description of the project..."
                            rows={4}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="image">Image URL</Label>
                        <Input
                            id="image"
                            value={formData.image}
                            onChange={(e) => handleInputChange('image', e.target.value)}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="githubUrl">GitHub URL</Label>
                            <Input
                                id="githubUrl"
                                value={formData.githubUrl}
                                onChange={(e) => handleInputChange('githubUrl', e.target.value)}
                                placeholder="https://github.com/username/repo"
                            />
                        </div>
                        <div>
                            <Label htmlFor="liveUrl">Live Demo URL</Label>
                            <Input
                                id="liveUrl"
                                value={formData.liveUrl}
                                onChange={(e) => handleInputChange('liveUrl', e.target.value)}
                                placeholder="https://demo.example.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                value={formData.status}
                                onChange={(e) => handleInputChange('status', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            >
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>
                        <div>
                            <Label htmlFor="category">Category</Label>
                            <Input
                                id="category"
                                value={formData.category}
                                onChange={(e) => handleInputChange('category', e.target.value)}
                                placeholder="e.g., Web App, Mobile App, API"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="featured"
                            checked={formData.featured}
                            onChange={(e) => handleInputChange('featured', e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <Label htmlFor="featured">Featured Project</Label>
                    </div>

                    <div>
                        <Label>Technologies & Tools</Label>
                        <div className="space-y-2">
                            {formData.technologies.map((tech, index) => (
                                <div key={index} className="flex space-x-2">
                                    <Input
                                        value={tech}
                                        onChange={(e) => handleTechnologyChange(index, e.target.value)}
                                        placeholder="e.g., React, Node.js, MongoDB"
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeTechnology(index)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addTechnology}
                                className="w-full"
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Add Technology
                            </Button>
                        </div>
                    </div>

                    <div>
                        <Label>Features</Label>
                        <div className="space-y-2">
                            {formData.features.map((feature, index) => (
                                <div key={index} className="flex space-x-2">
                                    <Input
                                        value={feature}
                                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                                        placeholder="e.g., User authentication, Real-time updates"
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeFeature(index)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addFeature}
                                className="w-full"
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Add Feature
                            </Button>
                        </div>
                    </div>

                    <div>
                        <Label>Highlights</Label>
                        <div className="space-y-2">
                            {formData.highlights.map((highlight, index) => (
                                <div key={index} className="flex space-x-2">
                                    <Input
                                        value={highlight}
                                        onChange={(e) => handleHighlightChange(index, e.target.value)}
                                        placeholder="e.g., High Performance, Scalable Architecture"
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeHighlight(index)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addHighlight}
                                className="w-full"
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Add Highlight
                            </Button>
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="color">Color Theme</Label>
                        <select
                            id="color"
                            value={formData.color}
                            onChange={(e) => handleInputChange('color', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                        >
                            <option value="from-blue-500 to-purple-500">Blue to Purple</option>
                            <option value="from-green-500 to-emerald-500">Green to Emerald</option>
                            <option value="from-orange-500 to-red-500">Orange to Red</option>
                            <option value="from-purple-500 to-pink-500">Purple to Pink</option>
                            <option value="from-indigo-500 to-blue-500">Indigo to Blue</option>
                            <option value="from-yellow-500 to-orange-500">Yellow to Orange</option>
                        </select>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <Button type="button" variant="outline" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                            {editingProject ? 'Update Project' : 'Add Project'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
