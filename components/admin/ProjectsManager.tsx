'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import {
    Plus,
    Edit,
    Trash2,
    Eye,
    Search,
    Filter,
    SortAsc,
    SortDesc,
    ExternalLink,
    Github,
    Star,
    Calendar,
    Users,
    DollarSign
} from 'lucide-react'
import { Project } from '@/lib/types'

interface ProjectsResponse {
    success: boolean
    data: Project[]
    error?: string
    pagination: {
        currentPage: number
        totalPages: number
        totalCount: number
        hasNextPage: boolean
        hasPrevPage: boolean
        limit: number
    }
}

export function ProjectsManager() {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedStatus, setSelectedStatus] = useState('all')
    const [sortBy, setSortBy] = useState('createdAt')
    const [sortOrder, setSortOrder] = useState('desc')
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalCount, setTotalCount] = useState(0)

    // Modal states
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    // Form states
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        technologies: '',
        features: '',
        highlights: '',
        status: 'active',
        featured: false,
        complexity: 'standard',
        color: 'from-blue-500 to-purple-500',
        liveUrl: '',
        githubUrl: '',
        client: '',
        budget: '',
        teamSize: ''
    })

    // Categories for filtering
    const categories = [
        'AI/ML Projects',
        'Enterprise Applications',
        'E-commerce Solutions',
        'Real-time Systems',
        'Web Applications',
        'Mobile Apps'
    ]

    // Statuses for filtering
    const statuses = ['active', 'completed', 'archived', 'in-progress']

    // Fetch projects from API
    const fetchProjects = async () => {
        try {
            setLoading(true)
            const params = new URLSearchParams({
                page: currentPage.toString(),
                limit: '10',
                sortBy,
                sortOrder,
                ...(selectedCategory !== 'all' && { category: selectedCategory }),
                ...(selectedStatus !== 'all' && { status: selectedStatus })
            })

            const response = await fetch(`/api/projects?${params}`)
            if (!response.ok) {
                throw new Error('Failed to fetch projects')
            }

            const data: ProjectsResponse = await response.json()
            if (data.success) {
                setProjects(data.data)
                setTotalPages(data.pagination.totalPages)
                setTotalCount(data.pagination.totalCount)
            } else {
                throw new Error(data.error || 'Failed to fetch projects')
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch projects')
        } finally {
            setLoading(false)
        }
    }

    // Create new project
    const createProject = async () => {
        try {
            const projectData = {
                ...formData,
                technologies: formData.technologies.split(',').map(tech => tech.trim()),
                features: formData.features.split(',').map(feature => feature.trim()),
                highlights: formData.highlights.split(',').map(highlight => highlight.trim()),
                budget: formData.budget ? parseInt(formData.budget) : undefined,
                teamSize: formData.teamSize ? parseInt(formData.teamSize) : undefined
            }

            const response = await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projectData)
            })

            if (!response.ok) {
                throw new Error('Failed to create project')
            }

            const result = await response.json()
            if (result.success) {
                setIsCreateModalOpen(false)
                resetForm()
                fetchProjects()
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create project')
        }
    }

    // Update project
    const updateProject = async () => {
        if (!selectedProject?._id) return

        try {
            const projectData = {
                ...formData,
                technologies: formData.technologies.split(',').map(tech => tech.trim()),
                features: formData.features.split(',').map(feature => feature.trim()),
                highlights: formData.highlights.split(',').map(highlight => highlight.trim()),
                budget: formData.budget ? parseInt(formData.budget) : undefined,
                teamSize: formData.teamSize ? parseInt(formData.teamSize) : undefined
            }

            const response = await fetch(`/api/projects/${selectedProject._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(projectData)
            })

            if (!response.ok) {
                throw new Error('Failed to update project')
            }

            const result = await response.json()
            if (result.success) {
                setIsEditModalOpen(false)
                resetForm()
                fetchProjects()
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update project')
        }
    }

    // Delete project
    const deleteProject = async () => {
        if (!selectedProject?._id) return

        try {
            const response = await fetch(`/api/projects/${selectedProject._id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                throw new Error('Failed to delete project')
            }

            const result = await response.json()
            if (result.success) {
                setIsDeleteModalOpen(false)
                setSelectedProject(null)
                fetchProjects()
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete project')
        }
    }

    // Reset form
    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            category: '',
            technologies: '',
            features: '',
            highlights: '',
            status: 'active',
            featured: false,
            complexity: 'standard',
            color: 'from-blue-500 to-purple-500',
            liveUrl: '',
            githubUrl: '',
            client: '',
            budget: '',
            teamSize: ''
        })
    }

    // Edit project
    const handleEdit = (project: Project) => {
        setSelectedProject(project)
        setFormData({
            title: project.title,
            description: project.description,
            category: project.category,
            technologies: project.technologies.join(', '),
            features: project.features?.join(', ') || '',
            highlights: project.highlights?.join(', ') || '',
            status: project.status,
            featured: project.featured,
            complexity: project.complexity,
            color: project.color || 'from-blue-500 to-purple-500',
            liveUrl: project.liveUrl || '',
            githubUrl: project.githubUrl || '',
            client: project.client || '',
            budget: project.budget?.toString() || '',
            teamSize: project.teamSize?.toString() || ''
        })
        setIsEditModalOpen(true)
    }

    // Delete project confirmation
    const handleDelete = (project: Project) => {
        setSelectedProject(project)
        setIsDeleteModalOpen(true)
    }

    // Filter and search
    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))

        const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
        const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus

        return matchesSearch && matchesCategory && matchesStatus
    })

    // Fetch projects on component mount and when filters change
    useEffect(() => {
        fetchProjects()
    }, [currentPage, selectedCategory, selectedStatus, sortBy, sortOrder])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Projects Management</h2>
                    <p className="text-gray-600 dark:text-gray-400">Manage your portfolio projects</p>
                </div>
                <Button onClick={() => setIsCreateModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                                <Calendar className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Projects</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalCount}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                                <Star className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Featured</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {projects.filter(p => p.featured).length}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                                <Users className="w-4 h-4 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {projects.filter(p => p.status === 'active').length}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                                <DollarSign className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Budget</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    ${projects.reduce((sum, p) => sum + (p.budget || 0), 0).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card>
                <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div>
                            <Label htmlFor="search">Search</Label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    id="search"
                                    placeholder="Search projects..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="category">Category</Label>
                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Categories</SelectItem>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="status">Status</Label>
                            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Statuses</SelectItem>
                                    {statuses.map(status => (
                                        <SelectItem key={status} value={status}>{status}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="sortBy">Sort By</Label>
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="createdAt">Created Date</SelectItem>
                                    <SelectItem value="title">Title</SelectItem>
                                    <SelectItem value="status">Status</SelectItem>
                                    <SelectItem value="category">Category</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="sortOrder">Order</Label>
                            <Select value={sortOrder} onValueChange={setSortOrder}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sort order" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="desc">Descending</SelectItem>
                                    <SelectItem value="asc">Ascending</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                    <motion.div
                        key={project._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="h-full hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                                        <div className="flex items-center space-x-2 mt-2">
                                            <Badge variant="outline" className="text-xs">
                                                {project.category}
                                            </Badge>
                                            <Badge
                                                variant={project.status === 'completed' ? 'default' : 'secondary'}
                                                className="text-xs"
                                            >
                                                {project.status}
                                            </Badge>
                                            {project.featured && (
                                                <Badge className="bg-yellow-500 text-white text-xs">
                                                    <Star className="w-3 h-3 mr-1" />
                                                    Featured
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1">
                                    {project.technologies.slice(0, 3).map((tech, index) => (
                                        <Badge key={index} variant="secondary" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <Badge variant="outline" className="text-xs">
                                            +{project.technologies.length - 3} more
                                        </Badge>
                                    )}
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <div className="flex items-center space-x-2">
                                        {project.liveUrl && (
                                            <Button size="sm" variant="outline" asChild>
                                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            </Button>
                                        )}
                                        {project.githubUrl && (
                                            <Button size="sm" variant="outline" asChild>
                                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                    <Github className="w-3 h-3" />
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleEdit(project)}
                                        >
                                            <Edit className="w-3 h-3" />
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleDelete(project)}
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2">
                    <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </Button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Page {currentPage} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </Button>
                </div>
            )}

            {/* Create Project Modal */}
            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create New Project</DialogTitle>
                    </DialogHeader>
                    <ProjectForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={createProject}
                        onCancel={() => setIsCreateModalOpen(false)}
                        submitText="Create Project"
                    />
                </DialogContent>
            </Dialog>

            {/* Edit Project Modal */}
            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Project</DialogTitle>
                    </DialogHeader>
                    <ProjectForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={updateProject}
                        onCancel={() => setIsEditModalOpen(false)}
                        submitText="Update Project"
                    />
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Modal */}
            <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Project</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <p className="text-gray-600 dark:text-gray-400">
                            Are you sure you want to delete "{selectedProject?.title}"? This action cannot be undone.
                        </p>
                        <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
                                Cancel
                            </Button>
                            <Button variant="destructive" onClick={deleteProject}>
                                Delete Project
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}

// Project Form Component
interface ProjectFormProps {
    formData: any
    setFormData: (data: any) => void
    onSubmit: () => void
    onCancel: () => void
    submitText: string
}

function ProjectForm({ formData, setFormData, onSubmit, onCancel, submitText }: ProjectFormProps) {
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="title">Title *</Label>
                    <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Project title"
                    />
                </div>
                <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="AI/ML Projects">AI/ML Projects</SelectItem>
                            <SelectItem value="Enterprise Applications">Enterprise Applications</SelectItem>
                            <SelectItem value="E-commerce Solutions">E-commerce Solutions</SelectItem>
                            <SelectItem value="Real-time Systems">Real-time Systems</SelectItem>
                            <SelectItem value="Web Applications">Web Applications</SelectItem>
                            <SelectItem value="Mobile Apps">Mobile Apps</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Project description"
                    rows={3}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="technologies">Technologies * (comma-separated)</Label>
                    <Input
                        id="technologies"
                        value={formData.technologies}
                        onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                        placeholder="React, Node.js, MongoDB"
                    />
                </div>
                <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="features">Features (comma-separated)</Label>
                    <Input
                        id="features"
                        value={formData.features}
                        onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                        placeholder="Feature 1, Feature 2, Feature 3"
                    />
                </div>
                <div>
                    <Label htmlFor="highlights">Highlights (comma-separated)</Label>
                    <Input
                        id="highlights"
                        value={formData.highlights}
                        onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                        placeholder="Highlight 1, Highlight 2"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="complexity">Complexity</Label>
                    <Select value={formData.complexity} onValueChange={(value) => setFormData({ ...formData, complexity: value })}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="basic">Basic</SelectItem>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor="color">Color Theme</Label>
                    <Select value={formData.color} onValueChange={(value) => setFormData({ ...formData, color: value })}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="from-blue-500 to-purple-500">Blue to Purple</SelectItem>
                            <SelectItem value="from-purple-500 to-pink-500">Purple to Pink</SelectItem>
                            <SelectItem value="from-green-500 to-emerald-500">Green to Emerald</SelectItem>
                            <SelectItem value="from-orange-500 to-red-500">Orange to Red</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="liveUrl">Live URL</Label>
                    <Input
                        id="liveUrl"
                        value={formData.liveUrl}
                        onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                        placeholder="https://project.com"
                    />
                </div>
                <div>
                    <Label htmlFor="githubUrl">GitHub URL</Label>
                    <Input
                        id="githubUrl"
                        value={formData.githubUrl}
                        onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                        placeholder="https://github.com/user/project"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <Label htmlFor="client">Client</Label>
                    <Input
                        id="client"
                        value={formData.client}
                        onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                        placeholder="Client name"
                    />
                </div>
                <div>
                    <Label htmlFor="budget">Budget ($)</Label>
                    <Input
                        id="budget"
                        type="number"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="5000"
                    />
                </div>
                <div>
                    <Label htmlFor="teamSize">Team Size</Label>
                    <Input
                        id="teamSize"
                        type="number"
                        value={formData.teamSize}
                        onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                        placeholder="3"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded border-gray-300"
                />
                <Label htmlFor="featured">Featured Project</Label>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={onCancel}>
                    Cancel
                </Button>
                <Button onClick={onSubmit}>
                    {submitText}
                </Button>
            </div>
        </div>
    )
}
