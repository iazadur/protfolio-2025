'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2, Eye, Calendar, User, FileText } from 'lucide-react'
import { Modal } from './Modal'
import { FormField } from './FormField'
import { DataTable } from './DataTable'

interface BlogPost {
    _id: string
    title: string
    slug: string
    excerpt: string
    content: string
    author: string
    tags: string[]
    category: string
    isPublished: boolean
    publishedAt?: string
    createdAt: string
    updatedAt: string
}

export default function BlogManager() {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        author: '',
        tags: [''],
        category: '',
        isPublished: false
    })

    useEffect(() => {
        fetchBlogPosts()
    }, [])

    const fetchBlogPosts = async () => {
        try {
            setLoading(true)
            // For now, we'll use a placeholder since blog API doesn't exist yet
            // const response = await fetch('/api/blog')
            // if (response.ok) {
            //   const data = await response.json()
            //   setBlogPosts(data)
            // }
            setBlogPosts([]) // Placeholder until blog API is implemented
        } catch (error) {
            console.error('Error fetching blog posts:', error)
        } finally {
            setLoading(false)
        }
    }

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9 -]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim()
    }

    const handleTitleChange = (value: string | number | string[]) => {
        const title = value as string
        setFormData(prev => ({
            ...prev,
            title,
            slug: generateSlug(title)
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            // For now, just show success message since blog API doesn't exist
            alert('Blog functionality will be implemented when the blog API is ready')
            setShowModal(false)
            setEditingPost(null)
            resetForm()
            // fetchBlogPosts()
        } catch (error) {
            console.error('Error saving blog post:', error)
        }
    }

    const handleEdit = (post: BlogPost) => {
        setEditingPost(post)
        setFormData({
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            author: post.author,
            tags: post.tags,
            category: post.category,
            isPublished: post.isPublished
        })
        setShowModal(true)
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this blog post?')) {
            try {
                // For now, just show success message since blog API doesn't exist
                alert('Blog functionality will be implemented when the blog API is ready')
                // const response = await fetch(`/api/blog/${id}`, {
                //   method: 'DELETE'
                // })
                // if (response.ok) {
                //   fetchBlogPosts()
                // }
            } catch (error) {
                console.error('Error deleting blog post:', error)
            }
        }
    }

    const resetForm = () => {
        setFormData({
            title: '',
            slug: '',
            excerpt: '',
            content: '',
            author: '',
            tags: [''],
            category: '',
            isPublished: false
        })
    }

    const addTag = () => {
        setFormData(prev => ({
            ...prev,
            tags: [...prev.tags, '']
        }))
    }

    const removeTag = (index: number) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter((_, i) => i !== index)
        }))
    }

    const updateTag = (index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.map((tag, i) =>
                i === index ? value : tag
            )
        }))
    }

    const columns = [
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'author', label: 'Author' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created' },
        { key: 'actions', label: 'Actions' }
    ]

    const tableData = blogPosts.map(post => ({
        ...post,
        status: post.isPublished ? 'Published' : 'Draft',
        createdAt: new Date(post.createdAt).toLocaleDateString(),
        actions: (
            <div className="flex space-x-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(post)}
                >
                    <Edit className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(post._id)}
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
                        <span>Blog Posts</span>
                        <Button onClick={() => setShowModal(true)}>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Post
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {blogPosts.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-gray-400 mb-4">
                                <FileText className="h-16 w-16 mx-auto" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                No blog posts yet
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-4">
                                Get started by creating your first blog post to share your insights and expertise.
                            </p>
                            <Button onClick={() => setShowModal(true)}>
                                <Plus className="h-4 w-4 mr-2" />
                                Create First Post
                            </Button>
                        </div>
                    ) : (
                        <DataTable
                            title="Blog Posts"
                            columns={columns}
                            data={tableData}
                        />
                    )}
                </CardContent>
            </Card>

            <Modal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false)
                    setEditingPost(null)
                    resetForm()
                }}
                title={editingPost ? 'Edit Blog Post' : 'Add New Blog Post'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <FormField
                        label="Title"
                        value={formData.title}
                        onChange={handleTitleChange}
                        required
                    />

                    <FormField
                        label="Slug"
                        value={formData.slug}
                        onChange={(value) => setFormData(prev => ({ ...prev, slug: value as string }))}
                        placeholder="URL-friendly version of title"
                        required
                    />

                    <FormField
                        label="Excerpt"
                        value={formData.excerpt}
                        onChange={(value) => setFormData(prev => ({ ...prev, excerpt: value as string }))}
                        type="textarea"
                        placeholder="Brief summary of the post"
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Content <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                            placeholder="Full blog post content (markdown supported)"
                            required
                            rows={8}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white resize-none"
                        />
                    </div>

                    <FormField
                        label="Author"
                        value={formData.author}
                        onChange={(value) => setFormData(prev => ({ ...prev, author: value as string }))}
                        required
                    />

                    <FormField
                        label="Category"
                        value={formData.category}
                        onChange={(value) => setFormData(prev => ({ ...prev, category: value as string }))}
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Tags
                        </label>
                        <div className="space-y-2">
                            {formData.tags.map((tag, index) => (
                                <div key={index} className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={tag}
                                        onChange={(e) => updateTag(index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                        placeholder="Tag name"
                                    />
                                    {formData.tags.length > 1 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => removeTag(index)}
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
                                onClick={addTag}
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Add Tag
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="isPublished"
                            checked={formData.isPublished}
                            onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="isPublished" className="text-sm text-gray-700 dark:text-gray-300">
                            Publish immediately
                        </label>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                setShowModal(false)
                                setEditingPost(null)
                                resetForm()
                            }}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">
                            {editingPost ? 'Update Post' : 'Create Post'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}
