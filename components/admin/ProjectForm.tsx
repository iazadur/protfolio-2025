'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createProject, updateProject } from '@/lib/api'

interface ProjectFormProps {
    project?: any
    onSuccess: () => void
    onCancel: () => void
}

export function ProjectForm({ project, onSuccess, onCancel }: ProjectFormProps) {
    const [formData, setFormData] = useState({
        title: project?.title || '',
        category: project?.category || '',
        description: project?.description || '',
        features: project?.features?.join('\n') || '',
        technologies: project?.technologies?.join(', ') || '',
        highlights: project?.highlights?.join(', ') || '',
        color: project?.color || 'from-blue-500 to-purple-500',
        liveUrl: project?.liveUrl || '',
        githubUrl: project?.githubUrl || '',
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setError('')

        try {
            const processedData = {
                ...formData,
                features: formData.features.split('\n').filter((f: string) => f.trim()),
                technologies: formData.technologies.split(',').map((t: string) => t.trim()).filter(Boolean),
                highlights: formData.highlights.split(',').map((h: string) => h.trim()).filter(Boolean),
            }

            if (project?._id) {
                await updateProject(project._id, processedData)
            } else {
                await createProject(processedData)
            }

            onSuccess()
        } catch (err) {
            console.error('Error saving project:', err)
            setError('Failed to save project. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div>
                    <Label htmlFor="title">Project Title</Label>
                    <Input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="category">Category</Label>
                    <Input
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="features">Features (one per line)</Label>
                    <Textarea
                        id="features"
                        name="features"
                        value={formData.features}
                        onChange={handleChange}
                        rows={4}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="technologies">Technologies (comma separated)</Label>
                    <Input
                        id="technologies"
                        name="technologies"
                        value={formData.technologies}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="highlights">Highlights (comma separated)</Label>
                    <Input
                        id="highlights"
                        name="highlights"
                        value={formData.highlights}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <Label htmlFor="color">Color Gradient</Label>
                    <Input
                        id="color"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        placeholder="from-blue-500 to-purple-500"
                    />
                </div>

                <div>
                    <Label htmlFor="liveUrl">Live URL</Label>
                    <Input
                        id="liveUrl"
                        name="liveUrl"
                        value={formData.liveUrl}
                        onChange={handleChange}
                        type="url"
                    />
                </div>

                <div>
                    <Label htmlFor="githubUrl">GitHub URL</Label>
                    <Input
                        id="githubUrl"
                        name="githubUrl"
                        value={formData.githubUrl}
                        onChange={handleChange}
                        type="url"
                    />
                </div>
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}

            <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : project?._id ? 'Update Project' : 'Create Project'}
                </Button>
            </div>
        </form>
    )
}
