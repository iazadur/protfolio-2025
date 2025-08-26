export interface Profile {
    _id?: string
    fullName: string
    title: string
    bio: string
    email: string
    location: string
    avatar?: string
    socialLinks?: {
        github?: string
        linkedin?: string
        twitter?: string
        website?: string
    }
    createdAt: Date
    updatedAt: Date
}

export interface Project {
    _id?: string
    title: string
    description: string
    category: string
    technologies: string[]
    features?: string[]
    highlights?: string[]
    status: 'active' | 'completed' | 'archived' | 'in-progress'
    imageUrl?: string
    liveUrl?: string
    githubUrl?: string
    featured: boolean
    complexity: 'basic' | 'standard' | 'premium'
    color?: string
    startDate?: Date
    endDate?: Date
    client?: string
    budget?: number
    teamSize?: number
    achievements?: string[]
    challenges?: string[]
    solutions?: string[]
    testimonials?: {
        name: string
        role: string
        company: string
        text: string
        rating: number
    }[]
    metrics?: {
        performance?: string
        users?: string
        accuracy?: string
        satisfaction?: string
    }
    createdAt: Date
    updatedAt: Date
}

export interface Experience {
    _id?: string
    title: string
    company: string
    period: string
    location: string
    type: 'full-time' | 'part-time' | 'contract' | 'freelance'
    description: string
    achievements: string[]
    technologies: string[]
    startDate: Date
    endDate?: Date
    current: boolean
    createdAt: Date
    updatedAt: Date
}

export interface Skill {
    _id?: string
    name: string
    level: number
    createdAt?: Date
    updatedAt?: Date
}

export interface SkillCategory {
    _id?: string
    name: string
    skills: Skill[]
    createdAt?: Date
    updatedAt?: Date
}

export interface Message {
    _id?: string
    name: string
    email: string
    message: string
    status: 'unread' | 'read' | 'replied' | 'archived'
    priority: 'low' | 'medium' | 'high'
    createdAt: Date
    updatedAt: Date
}

export interface DashboardStats {
    totalViews: number
    totalMessages: number
    totalProjects: number
    totalSkills: number
    recentViews: { date: string; count: number }[]
    recentMessages: { date: string; count: number }[]
}

export interface AdminSettings {
    _id?: string
    profileVisibility: 'public' | 'private' | 'password-protected'
    contactFormEnabled: boolean
    analyticsEnabled: boolean
    emailNotifications: boolean
    newMessageAlerts: boolean
    portfolioViewUpdates: boolean
    weeklyReports: boolean
    createdAt: Date
    updatedAt: Date
}

export interface Contact {
    _id?: string
    title: string
    subtitle: string
    description: string
    contactInfo: {
        email: string
        phone: string
        location: string
    }
    socialLinks: {
        github: string
        linkedin: string
        twitter?: string
        website?: string
    }
    formSettings: {
        enabled: boolean
        fields: {
            name: boolean
            email: boolean
            subject: boolean
            message: boolean
        }
        submitButtonText: string
    }
    createdAt: Date
    updatedAt: Date
}

export interface ContactSubmission {
    _id?: string
    name: string
    email: string
    subject?: string
    message: string
    ip?: string
    userAgent?: string
    createdAt: Date
    status: 'unread' | 'read' | 'replied' | 'archived'
    priority: 'low' | 'medium' | 'high'
}


