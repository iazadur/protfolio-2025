'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useSession } from 'next-auth/react'
import { Save, User, Mail, MapPin, Briefcase, Globe, Phone, Linkedin, Github, Twitter, Award, Code, Brain, Users } from 'lucide-react'

interface Profile {
    _id?: string
    fullName: string
    email: string
    title: string
    location: string
    bio: string
    additionalBio?: string
    experience?: string
    projectsCount?: string
    teamSize?: string
    phone?: string
    website?: string
    linkedin?: string
    github?: string
    twitter?: string
    avatar?: string
    skills?: string[]
    education?: Array<{
        degree: string
        institution: string
        period?: string
        details?: string
    }>
    aiAchievement1?: {
        title: string
        description: string
    }
    aiAchievement2?: {
        title: string
        description: string
    }
    aiAchievement3?: {
        title: string
        description: string
    }
    aiAchievement4?: {
        title: string
        description: string
    }
    createdAt?: Date
    updatedAt?: Date
}

export default function ProfileManager() {
    const [profile, setProfile] = useState<Profile>({
        fullName: '',
        email: '',
        title: '',
        location: '',
        bio: '',
        additionalBio: '',
        experience: '',
        projectsCount: '',
        teamSize: '',
        phone: '',
        website: '',
        linkedin: '',
        github: '',
        twitter: '',
        avatar: '',
        skills: [],
        education: [],
        aiAchievement1: { title: '', description: '' },
        aiAchievement2: { title: '', description: '' },
        aiAchievement3: { title: '', description: '' },
        aiAchievement4: { title: '', description: '' }
    })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const { data: session } = useSession()

    // Fetch profile from API
    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/profile')
            if (!response.ok) {
                throw new Error('Failed to fetch profile')
            }
            const data = await response.json()
            if (data) {
                setProfile({
                    fullName: data.name || '',
                    email: data.email || '',
                    title: data.title || '',
                    location: data.location || '',
                    bio: data.bio || '',
                    additionalBio: data.additionalBio || '',
                    experience: data.experience || '',
                    projectsCount: data.projectsCount || '',
                    teamSize: data.teamSize || '',
                    phone: data.phone || '',
                    website: data.website || '',
                    linkedin: data.linkedin || '',
                    github: data.github || '',
                    twitter: data.twitter || '',
                    avatar: data.avatar || '',
                    skills: data.skills || [],
                    education: data.education || [],
                    aiAchievement1: data.aiAchievement1 || { title: '', description: '' },
                    aiAchievement2: data.aiAchievement2 || { title: '', description: '' },
                    aiAchievement3: data.aiAchievement3 || { title: '', description: '' },
                    aiAchievement4: data.aiAchievement4 || { title: '', description: '' }
                })
            }
            setError(null)
        } catch (err) {
            console.error('Error fetching profile:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch profile')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError(null)
        setSuccess(null)

        try {
            const response = await fetch('/api/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: profile.fullName,
                    email: profile.email,
                    title: profile.title,
                    location: profile.location,
                    bio: profile.bio,
                    additionalBio: profile.additionalBio,
                    experience: profile.experience,
                    projectsCount: profile.projectsCount,
                    teamSize: profile.teamSize,
                    phone: profile.phone,
                    website: profile.website,
                    linkedin: profile.linkedin,
                    github: profile.github,
                    twitter: profile.twitter,
                    avatar: profile.avatar,
                    skills: profile.skills,
                    education: profile.education,
                    aiAchievement1: profile.aiAchievement1,
                    aiAchievement2: profile.aiAchievement2,
                    aiAchievement3: profile.aiAchievement3,
                    aiAchievement4: profile.aiAchievement4
                })
            })

            if (!response.ok) {
                throw new Error('Failed to update profile')
            }

            setSuccess('Profile updated successfully!')
            setTimeout(() => setSuccess(null), 3000)
        } catch (err) {
            console.error('Error updating profile:', err)
            setError(err instanceof Error ? err.message : 'Failed to update profile')
        } finally {
            setSaving(false)
        }
    }

    const handleInputChange = (field: keyof Profile, value: any) => {
        setProfile(prev => ({ ...prev, [field]: value }))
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
                    <p className="text-gray-600 dark:text-slate-400">Loading profile...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Success/Error Messages */}
            {success && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-4 py-3 rounded-md"
                >
                    {success}
                </motion.div>
            )}

            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-md"
                >
                    {error}
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <User className="h-5 w-5" />
                            <span>Basic Information</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="fullName">Full Name *</Label>
                                <Input
                                    id="fullName"
                                    value={profile.fullName}
                                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                                    placeholder="Your full name"
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="email">Email *</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    placeholder="your.email@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="title">Professional Title *</Label>
                                <Input
                                    id="title"
                                    value={profile.title}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    placeholder="e.g., AI Engineer & Full Stack Developer"
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={profile.location}
                                    onChange={(e) => handleInputChange('location', e.target.value)}
                                    placeholder="e.g., Dhaka, Bangladesh"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="bio">Bio *</Label>
                            <Textarea
                                id="bio"
                                value={profile.bio}
                                onChange={(e) => handleInputChange('bio', e.target.value)}
                                placeholder="Tell us about yourself, your expertise, and what drives you..."
                                rows={4}
                                required
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Experience & Stats */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Award className="h-5 w-5" />
                            <span>Experience & Statistics</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label htmlFor="experience">Years of Experience</Label>
                                <Input
                                    id="experience"
                                    value={profile.experience}
                                    onChange={(e) => handleInputChange('experience', e.target.value)}
                                    placeholder="e.g., 4+"
                                />
                            </div>
                            <div>
                                <Label htmlFor="projectsCount">Projects Completed</Label>
                                <Input
                                    id="projectsCount"
                                    value={profile.projectsCount}
                                    onChange={(e) => handleInputChange('projectsCount', e.target.value)}
                                    placeholder="e.g., 100+"
                                />
                            </div>
                            <div>
                                <Label htmlFor="teamSize">Team Members Led</Label>
                                <Input
                                    id="teamSize"
                                    value={profile.teamSize}
                                    onChange={(e) => handleInputChange('teamSize', e.target.value)}
                                    placeholder="e.g., 5+"
                                />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="additionalBio">Additional Bio</Label>
                            <Textarea
                                id="additionalBio"
                                value={profile.additionalBio}
                                onChange={(e) => handleInputChange('additionalBio', e.target.value)}
                                placeholder="Additional information about your experience and achievements..."
                                rows={3}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Skills */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Code className="h-5 w-5" />
                            <span>Skills & Technologies</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="skills">Skills (comma-separated)</Label>
                            <Input
                                id="skills"
                                value={profile.skills?.join(', ') || ''}
                                onChange={(e) => handleInputChange('skills', e.target.value.split(',').map(s => s.trim()).filter(s => s) as string[])}
                                placeholder="React.js, Next.js, Node.js, TypeScript, Python, AI/ML"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* AI Achievements */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Brain className="h-5 w-5" />
                            <span>AI Achievements</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={num} className="border rounded-lg p-4">
                                <h4 className="font-medium mb-3">Achievement {num}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor={`aiAchievement${num}Title`}>Title</Label>
                                        <Input
                                            id={`aiAchievement${num}Title`}
                                            value={(profile[`aiAchievement${num}` as keyof Profile] as any)?.title || ''}
                                            onChange={(e) => {
                                                const achievement = (profile[`aiAchievement${num}` as keyof Profile] as any) || { title: '', description: '' }
                                                achievement.title = e.target.value
                                                handleInputChange(`aiAchievement${num}` as keyof Profile, achievement)
                                            }}
                                            placeholder={`Achievement ${num} title`}
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor={`aiAchievement${num}Description`}>Description</Label>
                                        <Input
                                            id={`aiAchievement${num}Description`}
                                            value={(profile[`aiAchievement${num}` as keyof Profile] as any)?.description || ''}
                                            onChange={(e) => {
                                                const achievement = (profile[`aiAchievement${num}` as keyof Profile] as any) || { title: '', description: '' }
                                                achievement.description = e.target.value
                                                handleInputChange(`aiAchievement${num}` as keyof Profile, achievement)
                                            }}
                                            placeholder={`Achievement ${num} description`}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Education */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Users className="h-5 w-5" />
                            <span>Education</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {profile.education?.map((edu, index) => (
                            <div key={index} className="border rounded-lg p-4">
                                <h4 className="font-medium mb-3">Education {index + 1}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor={`education${index}Degree`}>Degree</Label>
                                        <Input
                                            id={`education${index}Degree`}
                                            value={edu.degree}
                                            onChange={(e) => {
                                                const newEducation = [...(profile.education || [])]
                                                newEducation[index] = { ...edu, degree: e.target.value }
                                                handleInputChange('education', newEducation)
                                            }}
                                            placeholder="Degree name"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor={`education${index}Institution`}>Institution</Label>
                                        <Input
                                            id={`education${index}Institution`}
                                            value={edu.institution}
                                            onChange={(e) => {
                                                const newEducation = [...(profile.education || [])]
                                                newEducation[index] = { ...edu, institution: e.target.value }
                                                handleInputChange('education', newEducation)
                                            }}
                                            placeholder="Institution name"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor={`education${index}Period`}>Period</Label>
                                        <Input
                                            id={`education${index}Period`}
                                            value={edu.period || ''}
                                            onChange={(e) => {
                                                const newEducation = [...(profile.education || [])]
                                                newEducation[index] = { ...edu, period: e.target.value }
                                                handleInputChange('education', newEducation)
                                            }}
                                            placeholder="e.g., 2020-2024"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor={`education${index}Details`}>Details</Label>
                                        <Input
                                            id={`education${index}Details`}
                                            value={edu.details || ''}
                                            onChange={(e) => {
                                                const newEducation = [...(profile.education || [])]
                                                newEducation[index] = { ...edu, details: e.target.value }
                                                handleInputChange('education', newEducation)
                                            }}
                                            placeholder="e.g., CGPA: 3.86/4.00"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                const newEducation = [...(profile.education || []), { degree: '', institution: '', period: '', details: '' }]
                                handleInputChange('education', newEducation)
                            }}
                        >
                            Add Education
                        </Button>
                    </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Mail className="h-5 w-5" />
                            <span>Contact Information</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    value={profile.phone}
                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                    placeholder="+1 (555) 123-4567"
                                />
                            </div>
                            <div>
                                <Label htmlFor="website">Personal Website</Label>
                                <Input
                                    id="website"
                                    value={profile.website}
                                    onChange={(e) => handleInputChange('website', e.target.value)}
                                    placeholder="https://yourwebsite.com"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Social Media */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Globe className="h-5 w-5" />
                            <span>Social Media & Professional Links</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="linkedin">LinkedIn</Label>
                                <Input
                                    id="linkedin"
                                    value={profile.linkedin}
                                    onChange={(e) => handleInputChange('linkedin', e.target.value)}
                                    placeholder="https://linkedin.com/in/yourusername"
                                />
                            </div>
                            <div>
                                <Label htmlFor="github">GitHub</Label>
                                <Input
                                    id="github"
                                    value={profile.github}
                                    onChange={(e) => handleInputChange('github', e.target.value)}
                                    placeholder="https://github.com/yourusername"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="twitter">Twitter/X</Label>
                            <Input
                                id="twitter"
                                value={profile.twitter}
                                onChange={(e) => handleInputChange('twitter', e.target.value)}
                                placeholder="https://twitter.com/yourusername"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Profile Preview */}
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-6">
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                    {profile.fullName.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-slate-100">
                                        {profile.fullName || 'Your Name'}
                                    </h3>
                                    <p className="text-gray-600 dark:text-slate-400">
                                        {profile.title || 'Professional Title'}
                                    </p>
                                    {profile.location && (
                                        <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-slate-400 mt-1">
                                            <MapPin className="h-4 w-4" />
                                            <span>{profile.location}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {profile.bio && (
                                <p className="text-gray-700 dark:text-slate-300 mb-4">
                                    {profile.bio}
                                </p>
                            )}

                            {profile.additionalBio && (
                                <p className="text-gray-700 dark:text-slate-300 mb-4">
                                    {profile.additionalBio}
                                </p>
                            )}

                            {/* Stats */}
                            {(profile.experience || profile.projectsCount || profile.teamSize) && (
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    {profile.experience && (
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-blue-600">{profile.experience}</div>
                                            <div className="text-xs text-gray-500">Years Experience</div>
                                        </div>
                                    )}
                                    {profile.projectsCount && (
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-green-600">{profile.projectsCount}</div>
                                            <div className="text-xs text-gray-500">Projects</div>
                                        </div>
                                    )}
                                    {profile.teamSize && (
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-purple-600">{profile.teamSize}</div>
                                            <div className="text-xs text-gray-500">Team Size</div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Skills */}
                            {profile.skills && profile.skills.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Skills:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {profile.skills.map((skill, index) => (
                                            <Badge key={index} variant="outline" className="text-xs">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Social Links */}
                            <div className="flex flex-wrap gap-2">
                                {profile.linkedin && (
                                    <Badge variant="outline" className="flex items-center space-x-1">
                                        <Linkedin className="h-3 w-3" />
                                        <span>LinkedIn</span>
                                    </Badge>
                                )}
                                {profile.github && (
                                    <Badge variant="outline" className="flex items-center space-x-1">
                                        <Github className="h-3 w-3" />
                                        <span>GitHub</span>
                                    </Badge>
                                )}
                                {profile.twitter && (
                                    <Badge variant="outline" className="flex items-center space-x-1">
                                        <Twitter className="h-3 w-3" />
                                        <span>Twitter</span>
                                    </Badge>
                                )}
                                {profile.website && (
                                    <Badge variant="outline" className="flex items-center space-x-1">
                                        <Globe className="h-3 w-3" />
                                        <span>Website</span>
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Save Button */}
                <div className="flex justify-end">
                    <Button
                        type="submit"
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                        {saving ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                Save Profile
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    )
}
