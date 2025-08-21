'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2, Save, X, Calendar, Building, MapPin, Briefcase } from 'lucide-react'
import { Experience } from '@/lib/types'
import { Modal } from './Modal'
import { DataTable } from './DataTable'

export default function ExperienceManager() {
    const [experiences, setExperiences] = useState<Experience[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editingExperience, setEditingExperience] = useState<Experience | null>(null)
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        period: '',
        type: 'full-time' as 'full-time' | 'part-time' | 'contract' | 'freelance',
        description: '',
        achievements: [''],
        technologies: [''],
        startDate: '',
        endDate: '',
        current: false
    })

    useEffect(() => {
        fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
        try {
            const response = await fetch('/api/experiences')
            if (response.ok) {
                const data = await response.json()
                setExperiences(data)
            }
        } catch (error) {
            console.error('Error fetching experiences:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        try {
            const url = editingExperience ? '/api/experiences' : '/api/experiences'
            const method = editingExperience ? 'PUT' : 'POST'
            
            const payload = {
                ...(editingExperience && { _id: editingExperience._id }),
                ...formData,
                startDate: new Date(formData.startDate),
                endDate: formData.endDate ? new Date(formData.endDate) : undefined,
                achievements: formData.achievements.filter(ach => ach.trim() !== ''),
                technologies: formData.technologies.filter(tech => tech.trim() !== '')
            }

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (response.ok) {
                await fetchExperiences()
                handleCloseModal()
            }
        } catch (error) {
            console.error('Error saving experience:', error)
        }
    }

    const handleEdit = (experience: Experience) => {
        setEditingExperience(experience)
        setFormData({
            title: experience.title,
            company: experience.company,
            location: experience.location,
            period: experience.period,
            type: experience.type,
            description: experience.description,
            achievements: experience.achievements.length > 0 ? experience.achievements : [''],
            technologies: experience.technologies.length > 0 ? experience.technologies : [''],
            startDate: experience.startDate ? new Date(experience.startDate).toISOString().split('T')[0] : '',
            endDate: experience.endDate ? new Date(experience.endDate).toISOString().split('T')[0] : '',
            current: experience.current
        })
        setShowModal(true)
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this experience?')) {
            try {
                const response = await fetch(`/api/experiences?id=${id}`, {
                    method: 'DELETE'
                })
                if (response.ok) {
                    await fetchExperiences()
                }
            } catch (error) {
                console.error('Error deleting experience:', error)
            }
        }
    }

    const handleCloseModal = () => {
        setShowModal(false)
        setEditingExperience(null)
        setFormData({
            title: '',
            company: '',
            location: '',
            period: '',
            type: 'full-time',
            description: '',
            achievements: [''],
            technologies: [''],
            startDate: '',
            endDate: '',
            current: false
        })
    }

    const addAchievement = () => {
        setFormData(prev => ({
            ...prev,
            achievements: [...prev.achievements, '']
        }))
    }

    const removeAchievement = (index: number) => {
        setFormData(prev => ({
            ...prev,
            achievements: prev.achievements.filter((_, i) => i !== index)
        }))
    }

    const updateAchievement = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            achievements: prev.achievements.map((ach, i) => i === index ? value : ach)
        }))
    }

    const addTechnology = () => {
        setFormData(prev => ({
            ...prev,
            technologies: [...prev.technologies, '']
        }))
    }

    const removeTechnology = (index: number) => {
        setFormData(prev => ({
            ...prev,
            technologies: prev.technologies.filter((_, i) => i !== index)
        }))
    }

    const updateTechnology = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            technologies: prev.technologies.map((tech, i) => i === index ? value : tech)
        }))
    }

    const columns = [
        {
            key: 'title',
            label: 'Position',
            render: (value: any, item: any) => (
                <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-500">{item.company}</div>
                </div>
            )
        },
        {
            key: 'type',
            label: 'Type',
            render: (value: any, item: any) => (
                <Badge variant={item.type === 'full-time' ? 'default' : 'secondary'}>
                    {item.type}
                </Badge>
            )
        },
        {
            key: 'period',
            label: 'Period',
            render: (value: any, item: any) => (
                <div className="text-sm">
                    {item.period}
                    {item.current && (
                        <Badge variant="outline" className="ml-2">Current</Badge>
                    )}
                </div>
            )
        },
        {
            key: 'location',
            label: 'Location'
        }
    ]

    if (loading) {
        return (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Work Experience</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="animate-pulse space-y-4">
                            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Work Experience</span>
                        <Button onClick={() => setShowModal(true)}>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Experience
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <DataTable
                        title="Experiences"
                        columns={columns}
                        data={experiences}
                        onAdd={() => setShowModal(true)}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                </CardContent>
            </Card>

            <Modal
                isOpen={showModal}
                onClose={handleCloseModal}
                title={editingExperience ? 'Edit Experience' : 'Add Experience'}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="title">Job Title *</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                required
                                placeholder="e.g., Senior Developer"
                            />
                        </div>
                        <div>
                            <Label htmlFor="company">Company *</Label>
                            <Input
                                id="company"
                                value={formData.company}
                                onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                                required
                                placeholder="e.g., Tech Corp"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="location">Location</Label>
                            <Input
                                id="location"
                                value={formData.location}
                                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                                placeholder="e.g., Remote, New York"
                            />
                        </div>
                        <div>
                            <Label htmlFor="type">Employment Type *</Label>
                            <select
                                id="type"
                                value={formData.type}
                                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as any }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="full-time">Full-time</option>
                                <option value="part-time">Part-time</option>
                                <option value="contract">Contract</option>
                                <option value="freelance">Freelance</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="startDate">Start Date *</Label>
                            <Input
                                id="startDate"
                                type="date"
                                value={formData.startDate}
                                onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                                required
                            />
                        </div>
                        <div>
                            <Label htmlFor="endDate">End Date</Label>
                            <Input
                                id="endDate"
                                type="date"
                                value={formData.endDate}
                                onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                                disabled={formData.current}
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            id="current"
                            type="checkbox"
                            checked={formData.current}
                            onChange={(e) => setFormData(prev => ({ ...prev, current: e.target.checked }))}
                            className="rounded border-gray-300"
                        />
                        <Label htmlFor="current">Currently working here</Label>
                    </div>

                    <div>
                        <Label htmlFor="period">Period Display *</Label>
                        <Input
                            id="period"
                            value={formData.period}
                            onChange={(e) => setFormData(prev => ({ ...prev, period: e.target.value }))}
                            required
                            placeholder="e.g., January 2023 - Present"
                        />
                    </div>

                    <div>
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={4}
                            placeholder="Describe your role and responsibilities..."
                        />
                    </div>

                    <div>
                        <Label>Achievements</Label>
                        <div className="space-y-2">
                            {formData.achievements.map((achievement, index) => (
                                <div key={index} className="flex space-x-2">
                                    <Input
                                        value={achievement}
                                        onChange={(e) => updateAchievement(index, e.target.value)}
                                        placeholder={`Achievement ${index + 1}`}
                                    />
                                    {formData.achievements.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => removeAchievement(index)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addAchievement}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Achievement
                            </Button>
                        </div>
                    </div>

                    <div>
                        <Label>Technologies</Label>
                        <div className="space-y-2">
                            {formData.technologies.map((technology, index) => (
                                <div key={index} className="flex space-x-2">
                                    <Input
                                        value={technology}
                                        onChange={(e) => updateTechnology(index, e.target.value)}
                                        placeholder={`Technology ${index + 1}`}
                                    />
                                    {formData.technologies.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => removeTechnology(index)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addTechnology}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Technology
                            </Button>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                        <Button type="button" variant="outline" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            <Save className="h-4 w-4 mr-2" />
                            {editingExperience ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
