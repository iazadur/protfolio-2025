'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Plus, Edit, Trash2, Save, X, Calendar, Building, MapPin, Briefcase, Loader2 } from 'lucide-react'
import { Experience } from '@/lib/types'
import { Modal } from './Modal'
import { DataTable } from './DataTable'

// Zod validation schema
const experienceSchema = z.object({
    title: z.string().min(1, 'Job title is required').max(100, 'Title must be less than 100 characters'),
    company: z.string().min(1, 'Company name is required').max(100, 'Company name must be less than 100 characters'),
    location: z.string().max(100, 'Location must be less than 100 characters').optional(),
    period: z.string().min(1, 'Period is required').max(50, 'Period must be less than 50 characters'),
    type: z.enum(['full-time', 'part-time', 'contract', 'freelance'], {
        errorMap: () => ({ message: 'Please select a valid employment type' })
    }),
    description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description must be less than 1000 characters'),
    achievements: z.array(z.string().min(1, 'Achievement cannot be empty')).min(1, 'At least one achievement is required'),
    technologies: z.array(z.string().min(1, 'Technology cannot be empty')).min(1, 'At least one technology is required'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional(),
    current: z.boolean()
})

type ExperienceFormData = z.infer<typeof experienceSchema>

export default function ExperienceManager() {
    const [experiences, setExperiences] = useState<Experience[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [editingExperience, setEditingExperience] = useState<Experience | null>(null)

    const form = useForm<ExperienceFormData>({
        resolver: zodResolver(experienceSchema),
        defaultValues: {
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
        }
    })

    useEffect(() => {
        fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
        try {
            setLoading(true)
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

    const onSubmit = async (data: ExperienceFormData) => {
        try {
            setSubmitting(true)

            const url = editingExperience ? '/api/experiences' : '/api/experiences'
            const method = editingExperience ? 'PUT' : 'POST'

            const payload = {
                ...(editingExperience && { _id: editingExperience._id }),
                ...data,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : undefined,
                achievements: data.achievements.filter(ach => ach.trim() !== ''),
                technologies: data.technologies.filter(tech => tech.trim() !== '')
            }

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (response.ok) {
                await fetchExperiences()
                handleCloseModal()
            } else {
                const error = await response.json()
                throw new Error(error.error || 'Failed to save experience')
            }
        } catch (error) {
            console.error('Error saving experience:', error)
            // You can add toast notification here
        } finally {
            setSubmitting(false)
        }
    }

    const handleEdit = (experience: Experience) => {
        setEditingExperience(experience)
        form.reset({
            title: experience.title,
            company: experience.company,
            location: experience.location || '',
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
        form.reset()
    }

    const addAchievement = () => {
        const currentAchievements = form.getValues('achievements')
        form.setValue('achievements', [...currentAchievements, ''])
    }

    const removeAchievement = (index: number) => {
        const currentAchievements = form.getValues('achievements')
        if (currentAchievements.length > 1) {
            form.setValue('achievements', currentAchievements.filter((_, i) => i !== index))
        }
    }

    const addTechnology = () => {
        const currentTechnologies = form.getValues('technologies')
        form.setValue('technologies', [...currentTechnologies, ''])
    }

    const removeTechnology = (index: number) => {
        const currentTechnologies = form.getValues('technologies')
        if (currentTechnologies.length > 1) {
            form.setValue('technologies', currentTechnologies.filter((_, i) => i !== index))
        }
    }

    const columns = [
        {
            key: 'title',
            label: 'Position',
            render: (value: any, item: any) => (
                <div className="space-y-1">
                    <div className="font-semibold text-gray-900 dark:text-gray-100">{item.title}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <Building className="w-3 h-3 mr-1" />
                        {item.company}
                    </div>
                </div>
            )
        },
        {
            key: 'type',
            label: 'Type',
            render: (value: any, item: any) => (
                <Badge
                    variant={item.type === 'full-time' ? 'default' : 'secondary'}
                    className="capitalize"
                >
                    {item.type}
                </Badge>
            )
        },
        {
            key: 'period',
            label: 'Duration',
            render: (value: any, item: any) => (
                <div className="space-y-1">
                    <div className="text-sm font-medium">{item.period}</div>
                    <div className="flex items-center gap-2">
                        {item.current && (
                            <Badge variant="outline" className="text-xs">
                                Current
                            </Badge>
                        )}
                        {item.location && (
                            <div className="text-xs text-gray-500 flex items-center">
                                <MapPin className="w-3 h-3 mr-1" />
                                {item.location}
                            </div>
                        )}
                    </div>
                </div>
            )
        }
    ]

    if (loading) {
        return (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Briefcase className="h-5 w-5" />
                            Work Experience
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                                <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Work Experience</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Manage your professional experience</p>
                            </div>
                        </div>
                        <Button
                            onClick={() => setShowModal(true)}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Experience
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <DataTable
                        title=""
                        columns={columns}
                        data={experiences}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        emptyMessage="No experiences found. Add your first experience to get started!"
                    />
                </CardContent>
            </Card>

            <Modal
                isOpen={showModal}
                onClose={handleCloseModal}
                title={editingExperience ? 'Edit Experience' : 'Add New Experience'}
                size="lg"
            >
                <ScrollArea className="max-h-[80vh] pr-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            {/* Basic Information */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-px bg-gradient-to-r from-blue-200 to-indigo-200 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500">Basic Information</span>
                                    <div className="h-px bg-gradient-to-r from-indigo-200 to-blue-200 flex-1"></div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="title"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">Job Title *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="e.g., Senior Software Engineer"
                                                        className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="company"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">Company *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="e.g., Tech Corp Inc."
                                                        className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="location"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">Location</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="e.g., Remote, New York"
                                                        className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">Employment Type *</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="focus:ring-2 focus:ring-blue-500 border-gray-200">
                                                            <SelectValue placeholder="Select employment type" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="full-time">Full-time</SelectItem>
                                                        <SelectItem value="part-time">Part-time</SelectItem>
                                                        <SelectItem value="contract">Contract</SelectItem>
                                                        <SelectItem value="freelance">Freelance</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Date Information */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-px bg-gradient-to-r from-blue-200 to-indigo-200 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500">Duration</span>
                                    <div className="h-px bg-gradient-to-r from-indigo-200 to-blue-200 flex-1"></div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="startDate"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">Start Date *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="date"
                                                        className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="endDate"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium">End Date</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="date"
                                                        className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                        disabled={form.watch('current')}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="current"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                            <FormControl>
                                                <Checkbox
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                />
                                            </FormControl>
                                            <div className="space-y-1 leading-none">
                                                <FormLabel className="text-sm font-medium">
                                                    Currently working here
                                                </FormLabel>
                                                <FormDescription className="text-xs text-gray-500">
                                                    Check this if you're still employed at this position
                                                </FormDescription>
                                            </div>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="period"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium">Period Display *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="e.g., January 2023 - Present"
                                                    className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-500">
                                                This is how the date range will be displayed on your portfolio
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Description */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-px bg-gradient-to-r from-blue-200 to-indigo-200 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500">Job Description</span>
                                    <div className="h-px bg-gradient-to-r from-indigo-200 to-blue-200 flex-1"></div>
                                </div>

                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium">Description *</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Describe your role, responsibilities, and key contributions..."
                                                    className="min-h-[100px] focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-500">
                                                Provide a comprehensive overview of your role and responsibilities
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Achievements */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-px bg-gradient-to-r from-blue-200 to-indigo-200 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500">Key Achievements</span>
                                    <div className="h-px bg-gradient-to-r from-indigo-200 to-blue-200 flex-1"></div>
                                </div>

                                <div className="space-y-3">
                                    {form.watch('achievements').map((_, index) => (
                                        <FormField
                                            key={index}
                                            control={form.control}
                                            name={`achievements.${index}`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <div className="flex gap-2">
                                                        <FormControl>
                                                            <Input
                                                                placeholder={`Achievement ${index + 1}`}
                                                                className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        {form.watch('achievements').length > 1 && (
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => removeAchievement(index)}
                                                                className="px-3"
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    ))}
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addAchievement}
                                        className="w-full border-dashed border-2 hover:border-blue-300 hover:bg-blue-50"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Achievement
                                    </Button>
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-px bg-gradient-to-r from-blue-200 to-indigo-200 flex-1"></div>
                                    <span className="text-sm font-medium text-gray-500">Technologies Used</span>
                                    <div className="h-px bg-gradient-to-r from-indigo-200 to-blue-200 flex-1"></div>
                                </div>

                                <div className="space-y-3">
                                    {form.watch('technologies').map((_, index) => (
                                        <FormField
                                            key={index}
                                            control={form.control}
                                            name={`technologies.${index}`}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <div className="flex gap-2">
                                                        <FormControl>
                                                            <Input
                                                                placeholder={`Technology ${index + 1}`}
                                                                className="focus:ring-2 focus:ring-blue-500 border-gray-200"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        {form.watch('technologies').length > 1 && (
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => removeTechnology(index)}
                                                                className="px-3"
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    ))}
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addTechnology}
                                        className="w-full border-dashed border-2 hover:border-blue-300 hover:bg-blue-50"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Technology
                                    </Button>
                                </div>
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleCloseModal}
                                    disabled={submitting}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                            {editingExperience ? 'Updating...' : 'Creating...'}
                                        </>
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4 mr-2" />
                                            {editingExperience ? 'Update Experience' : 'Create Experience'}
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </ScrollArea>
            </Modal>
        </div>
    )
}