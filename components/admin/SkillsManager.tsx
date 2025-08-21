'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/admin/Modal'
import { useSession } from 'next-auth/react'
import { Plus, Edit, Trash2, Star, Code, Palette, Database, Globe } from 'lucide-react'

interface Skill {
    _id?: string
    name: string
    level: number
    createdAt?: Date
    updatedAt?: Date
}

interface SkillCategory {
    _id?: string
    name: string
    skills: Skill[]
    createdAt?: Date
    updatedAt?: Date
}

const categoryIcons = {
    'Frontend': Code,
    'Backend': Code,
    'AI/ML': Code,
    'DevOps': Globe,
    'Database': Database,
    'Design': Palette,
    'Other': Code
}

const categoryColors = {
    'Frontend': 'from-blue-500 to-cyan-500',
    'Backend': 'from-purple-500 to-pink-500',
    'AI/ML': 'from-green-500 to-emerald-500',
    'DevOps': 'from-indigo-500 to-blue-500',
    'Database': 'from-orange-500 to-red-500',
    'Design': 'from-pink-500 to-purple-500',
    'Other': 'from-gray-500 to-slate-500'
}

export default function SkillsManager() {
    const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingSkill, setEditingSkill] = useState<{ skill: Skill, categoryId: string } | null>(null)
    const [formData, setFormData] = useState<Skill>({
        name: '',
        level: 3
    })
    const [selectedCategory, setSelectedCategory] = useState<string>('')
    const { data: session } = useSession()

    // Fetch skills from API
    useEffect(() => {
        fetchSkills()
    }, [])

    const fetchSkills = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/skills')
            if (!response.ok) {
                throw new Error('Failed to fetch skills')
            }
            const data = await response.json()
            setSkillCategories(data)
            setError(null)
        } catch (err) {
            console.error('Error fetching skills:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch skills')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            if (editingSkill) {
                // Update existing skill
                const response = await fetch('/api/admin', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        type: 'skill',
                        action: 'update',
                        data: {
                            ...formData,
                            _id: editingSkill.skill._id,
                            categoryId: editingSkill.categoryId
                        }
                    })
                })

                if (!response.ok) {
                    throw new Error('Failed to update skill')
                }
            } else {
                // Create new skill
                if (!selectedCategory) {
                    alert('Please select a category')
                    return
                }

                const response = await fetch('/api/admin', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        type: 'skill',
                        action: 'create',
                        data: {
                            ...formData,
                            categoryId: selectedCategory
                        }
                    })
                })

                if (!response.ok) {
                    throw new Error('Failed to create skill')
                }
            }

            // Refresh data and close modal
            await fetchSkills()
            handleCloseModal()
        } catch (err) {
            console.error('Error saving skill:', err)
            setError(err instanceof Error ? err.message : 'Failed to save skill')
        }
    }

    const handleDelete = async (categoryId: string, skillId: string) => {
        if (!confirm('Are you sure you want to delete this skill?')) return

        try {
            const response = await fetch(`/api/admin?type=skill&id=${skillId}&categoryId=${categoryId}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                throw new Error('Failed to delete skill')
            }

            await fetchSkills()
        } catch (err) {
            console.error('Error deleting skill:', err)
            setError(err instanceof Error ? err.message : 'Failed to delete skill')
        }
    }

    const handleEdit = (skill: Skill, categoryId: string) => {
        setEditingSkill({ skill, categoryId })
        setFormData(skill)
        setSelectedCategory(categoryId)
        setIsModalOpen(true)
    }

    const handleAdd = () => {
        setEditingSkill(null)
        setFormData({
            name: '',
            level: 3
        })
        setSelectedCategory('')
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingSkill(null)
        setFormData({
            name: '',
            level: 3
        })
        setSelectedCategory('')
    }

    const handleInputChange = (field: keyof Skill, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const renderProficiencyStars = (level: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${i < level
                    ? 'text-yellow-500 fill-current'
                    : 'text-gray-300 dark:text-gray-600'
                    }`}
            />
        ))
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
                    <p className="text-gray-600 dark:text-slate-400">Loading skills...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-500 mb-4">
                    <p className="text-lg font-semibold">Error loading skills</p>
                    <p className="text-sm">{error}</p>
                </div>
                <Button onClick={fetchSkills} variant="outline">
                    Retry
                </Button>
            </div>
        )
    }

    const totalSkills = skillCategories.reduce((acc, category) => acc + category.skills.length, 0)

    return (
        <div className="space-y-6">
            {/* Header with Add Button */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                        {totalSkills} Skill{totalSkills !== 1 ? 's' : ''} in {skillCategories.length} Categor{skillCategories.length !== 1 ? 'ies' : 'y'}
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400">
                        Organize and manage your technical skills and competencies
                    </p>
                </div>
                <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Skill
                </Button>
            </div>

            {/* Skills by Category */}
            {skillCategories.map((category) => {
                const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || Code
                const categoryColor = categoryColors[category.name as keyof typeof categoryColors] || 'from-gray-500 to-slate-500'

                return (
                    <div key={category._id} className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className={`p-2 bg-gradient-to-r ${categoryColor} rounded-lg text-white`}>
                                <IconComponent className="h-5 w-5" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100 capitalize">
                                {category.name}
                            </h3>
                            <Badge variant="secondary">{category.skills.length}</Badge>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {category.skills.map((skill) => (
                                <motion.div
                                    key={skill._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="hover:shadow-lg transition-shadow">
                                        <CardContent className="p-4">
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex-1">
                                                    <h4 className="font-semibold text-gray-900 dark:text-slate-100 mb-1">
                                                        {skill.name}
                                                    </h4>
                                                    <div className="flex items-center space-x-1">
                                                        {renderProficiencyStars(skill.level)}
                                                        <span className="text-xs text-gray-500 ml-2">
                                                            {skill.level}/5
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex space-x-1 ml-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleEdit(skill, category._id!)}
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleDelete(category._id!, skill._id!)}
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
                    </div>
                )
            })}

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingSkill ? 'Edit Skill' : 'Add New Skill'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="name">Skill Name *</Label>
                        <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="e.g., React, Python, AWS"
                            required
                        />
                    </div>

                    {!editingSkill && (
                        <div>
                            <Label htmlFor="category">Category *</Label>
                            <select
                                id="category"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                                required
                            >
                                <option value="">Select a category</option>
                                {skillCategories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <Label htmlFor="level">Proficiency Level *</Label>
                        <div className="flex items-center space-x-2 mt-2">
                            {[1, 2, 3, 4, 5].map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    onClick={() => handleInputChange('level', level)}
                                    className={`p-2 rounded-lg transition-colors ${formData.level >= level
                                        ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'
                                        : 'bg-gray-100 text-gray-400 dark:bg-slate-700 dark:text-slate-500'
                                        }`}
                                >
                                    <Star className={`h-5 w-5 ${formData.level >= level ? 'fill-current' : ''
                                        }`} />
                                </button>
                            ))}
                            <span className="text-sm text-gray-600 dark:text-slate-400 ml-2">
                                {formData.level}/5
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <Button type="button" variant="outline" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                            {editingSkill ? 'Update Skill' : 'Add Skill'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
