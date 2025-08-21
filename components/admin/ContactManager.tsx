'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { useSession } from 'next-auth/react'
import { Save, Mail, Phone, MapPin, Github, Linkedin, Twitter, Globe, MessageSquare, Settings } from 'lucide-react'
import { Contact } from '@/lib/types'

export default function ContactManager() {
    const [contact, setContact] = useState<Contact>({
        title: '',
        subtitle: '',
        description: '',
        contactInfo: {
            email: '',
            phone: '',
            location: ''
        },
        socialLinks: {
            github: '',
            linkedin: '',
            twitter: '',
            website: ''
        },
        formSettings: {
            enabled: true,
            fields: {
                name: true,
                email: true,
                subject: true,
                message: true
            },
            submitButtonText: 'Send Message'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const { data: session } = useSession()

    // Fetch contact from API
    useEffect(() => {
        fetchContact()
    }, [])

    const fetchContact = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/contact')
            if (!response.ok) {
                throw new Error('Failed to fetch contact information')
            }
            const data = await response.json()
            setContact(data)
        } catch (error) {
            console.error('Error fetching contact:', error)
            setError('Failed to fetch contact information')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        try {
            setSaving(true)
            setError(null)
            setSuccess(null)

            const response = await fetch('/api/contact', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(contact),
            })

            if (!response.ok) {
                throw new Error('Failed to update contact information')
            }

            setSuccess('Contact information updated successfully!')
            setTimeout(() => setSuccess(null), 3000)
        } catch (error) {
            console.error('Error updating contact:', error)
            setError('Failed to update contact information')
        } finally {
            setSaving(false)
        }
    }

    const handleInputChange = (field: string, value: string) => {
        setContact(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleContactInfoChange = (field: string, value: string) => {
        setContact(prev => ({
            ...prev,
            contactInfo: {
                ...prev.contactInfo,
                [field]: value
            }
        }))
    }

    const handleSocialLinkChange = (field: string, value: string) => {
        setContact(prev => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [field]: value
            }
        }))
    }

    const handleFormFieldToggle = (field: string, enabled: boolean) => {
        setContact(prev => ({
            ...prev,
            formSettings: {
                ...prev.formSettings,
                fields: {
                    ...prev.formSettings.fields,
                    [field]: enabled
                }
            }
        }))
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Contact Management
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            Manage your contact information and form settings
                        </p>
                    </div>
                    <Button
                        onClick={handleSave}
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        <Save className="mr-2 h-4 w-4" />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </motion.div>

            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
                >
                    {error}
                </motion.div>
            )}

            {success && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg"
                >
                    {success}
                </motion.div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="space-y-6"
                >
                    {/* Header Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MessageSquare className="h-5 w-5" />
                                Header Content
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="title">Section Title</Label>
                                <Input
                                    id="title"
                                    value={contact.title}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    placeholder="Get In Touch"
                                />
                            </div>
                            <div>
                                <Label htmlFor="subtitle">Highlighted Subtitle</Label>
                                <Input
                                    id="subtitle"
                                    value={contact.subtitle}
                                    onChange={(e) => handleInputChange('subtitle', e.target.value)}
                                    placeholder="Touch"
                                />
                            </div>
                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={contact.description}
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                    placeholder="Ready to build AI-powered solutions? Let's discuss how we can leverage cutting-edge AI technologies to bring your innovative ideas to life."
                                    rows={3}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Mail className="h-5 w-5" />
                                Contact Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    value={contact.contactInfo.email}
                                    onChange={(e) => handleContactInfoChange('email', e.target.value)}
                                    placeholder="your.email@example.com"
                                    type="email"
                                />
                            </div>
                            <div>
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    value={contact.contactInfo.phone}
                                    onChange={(e) => handleContactInfoChange('phone', e.target.value)}
                                    placeholder="(+1) 123-456-7890"
                                />
                            </div>
                            <div>
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={contact.contactInfo.location}
                                    onChange={(e) => handleContactInfoChange('location', e.target.value)}
                                    placeholder="City, Country"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Social Links & Form Settings */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="space-y-6"
                >
                    {/* Social Links */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="h-5 w-5" />
                                Social Links
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="github">GitHub URL</Label>
                                <Input
                                    id="github"
                                    value={contact.socialLinks.github}
                                    onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                                    placeholder="https://github.com/username"
                                />
                            </div>
                            <div>
                                <Label htmlFor="linkedin">LinkedIn URL</Label>
                                <Input
                                    id="linkedin"
                                    value={contact.socialLinks.linkedin}
                                    onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                                    placeholder="https://linkedin.com/in/username"
                                />
                            </div>
                            <div>
                                <Label htmlFor="twitter">Twitter URL (Optional)</Label>
                                <Input
                                    id="twitter"
                                    value={contact.socialLinks.twitter}
                                    onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                                    placeholder="https://twitter.com/username"
                                />
                            </div>
                            <div>
                                <Label htmlFor="website">Website URL (Optional)</Label>
                                <Input
                                    id="website"
                                    value={contact.socialLinks.website}
                                    onChange={(e) => handleSocialLinkChange('website', e.target.value)}
                                    placeholder="https://yourwebsite.com"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Form Settings */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="h-5 w-5" />
                                Form Settings
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="formEnabled">Enable Contact Form</Label>
                                <Switch
                                    id="formEnabled"
                                    checked={contact.formSettings.enabled}
                                    onCheckedChange={(checked) =>
                                        setContact(prev => ({
                                            ...prev,
                                            formSettings: { ...prev.formSettings, enabled: checked }
                                        }))
                                    }
                                />
                            </div>

                            {contact.formSettings.enabled && (
                                <>
                                    <div className="space-y-3">
                                        <Label>Form Fields</Label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id="nameField"
                                                    checked={contact.formSettings.fields.name}
                                                    onCheckedChange={(checked) => handleFormFieldToggle('name', checked)}
                                                />
                                                <Label htmlFor="nameField">Name</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id="emailField"
                                                    checked={contact.formSettings.fields.email}
                                                    onCheckedChange={(checked) => handleFormFieldToggle('email', checked)}
                                                />
                                                <Label htmlFor="emailField">Email</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id="subjectField"
                                                    checked={contact.formSettings.fields.subject}
                                                    onCheckedChange={(checked) => handleFormFieldToggle('subject', checked)}
                                                />
                                                <Label htmlFor="subjectField">Subject</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id="messageField"
                                                    checked={contact.formSettings.fields.message}
                                                    onCheckedChange={(checked) => handleFormFieldToggle('message', checked)}
                                                />
                                                <Label htmlFor="messageField">Message</Label>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="submitButtonText">Submit Button Text</Label>
                                        <Input
                                            id="submitButtonText"
                                            value={contact.formSettings.submitButtonText}
                                            onChange={(e) =>
                                                setContact(prev => ({
                                                    ...prev,
                                                    formSettings: { ...prev.formSettings, submitButtonText: e.target.value }
                                                }))
                                            }
                                            placeholder="Send Message"
                                        />
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Preview Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Live Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-bold mb-4">
                                    {contact.title} <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{contact.subtitle}</span>
                                </h2>
                                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                                    {contact.description}
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <Mail className="h-5 w-5 text-blue-500" />
                                        <span>{contact.contactInfo.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Phone className="h-5 w-5 text-green-500" />
                                        <span>{contact.contactInfo.phone}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPin className="h-5 w-5 text-purple-500" />
                                        <span>{contact.contactInfo.location}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-semibold">Social Links:</h4>
                                    <div className="flex space-x-3">
                                        {contact.socialLinks.github && (
                                            <Badge variant="outline">GitHub</Badge>
                                        )}
                                        {contact.socialLinks.linkedin && (
                                            <Badge variant="outline">LinkedIn</Badge>
                                        )}
                                        {contact.socialLinks.twitter && (
                                            <Badge variant="outline">Twitter</Badge>
                                        )}
                                        {contact.socialLinks.website && (
                                            <Badge variant="outline">Website</Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
