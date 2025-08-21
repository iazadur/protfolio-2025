import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

export async function GET(request: NextRequest) {
    try {
        // For now, skip session check to test the API
        // const session = await getServerSession(authOptions)
        // if (!session) {
        //     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        // }

        const { searchParams } = new URL(request.url)
        const type = searchParams.get('type')

        const client = await clientPromise
        const db = client.db()

        switch (type) {
            case 'dashboard':
                return await getDashboardData(db)
            case 'quickStats':
                return await getQuickStats(db)
            case 'notifications':
                return await getNotificationCount(db)
            default:
                return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 })
        }
    } catch (error) {
        console.error('Admin API error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

async function getDashboardData(db: any) {
    try {
        // Get counts from different collections
        const [projects, skills, messages, profiles] = await Promise.all([
            db.collection('projects').countDocuments({}),
            db.collection('skills').countDocuments({}),
            db.collection('messages').countDocuments({}),
            db.collection('profiles').countDocuments({})
        ])

        // Get recent activities
        const recentActivities = await getRecentActivities(db)

        // Calculate trends (placeholder - you can implement real trend calculation)
        const stats = {
            views: Math.floor(Math.random() * 5000) + 1000, // Placeholder - implement real analytics
            viewsChange: '+12% from last month',
            viewsTrend: 'up',
            messages: messages,
            messagesChange: messages > 0 ? '+5% from last month' : 'No messages yet',
            messagesTrend: messages > 0 ? 'up' : 'neutral',
            projects: projects,
            projectsChange: projects > 0 ? '+2 new this month' : 'No projects yet',
            projectsTrend: projects > 0 ? 'up' : 'neutral',
            skills: skills,
            skillsChange: skills > 0 ? '+1 new this month' : 'No skills yet',
            skillsTrend: skills > 0 ? 'up' : 'neutral'
        }

        return NextResponse.json({
            stats,
            recentActivities
        })
    } catch (error) {
        console.error('Error getting dashboard data:', error)
        throw error
    }
}

async function getQuickStats(db: any) {
    try {
        const [projects, skills, messages] = await Promise.all([
            db.collection('projects').countDocuments({}),
            db.collection('skills').countDocuments({}),
            db.collection('messages').countDocuments({})
        ])

        return NextResponse.json({
            projects,
            skills,
            messages
        })
    } catch (error) {
        console.error('Error getting quick stats:', error)
        throw error
    }
}

async function getNotificationCount(db: any) {
    try {
        // Count unread messages and other notifications
        const unreadMessages = await db.collection('messages').countDocuments({ read: false })
        const count = unreadMessages

        return NextResponse.json({ count })
    } catch (error) {
        console.error('Error getting notification count:', error)
        throw error
    }
}

async function getRecentActivities(db: any) {
    try {
        const activities: Array<{
            type: string;
            text: string;
            time: string;
            priority: string;
            user?: string;
        }> = []

        // Get recent messages
        const recentMessages = await db.collection('messages')
            .find({})
            .sort({ createdAt: -1 })
            .limit(3)
            .toArray()

        recentMessages.forEach((msg: any) => {
            activities.push({
                type: 'message',
                text: `New message from ${msg.name || 'Anonymous'}`,
                time: getTimeAgo(msg.createdAt),
                priority: 'high',
                user: msg.name || 'Anonymous'
            })
        })

        // Get recent project updates
        const recentProjects = await db.collection('projects')
            .find({})
            .sort({ updatedAt: -1 })
            .limit(2)
            .toArray()

        recentProjects.forEach((project: any) => {
            activities.push({
                type: 'project',
                text: `Project updated: ${project.title}`,
                time: getTimeAgo(project.updatedAt || project.createdAt),
                priority: 'medium'
            })
        })

        // Get recent skill updates
        const recentSkills = await db.collection('skills')
            .find({})
            .sort({ updatedAt: -1 })
            .limit(2)
            .toArray()

        recentSkills.forEach((skill: any) => {
            activities.push({
                type: 'skill',
                text: `Skill updated: ${skill.name}`,
                time: getTimeAgo(skill.updatedAt || skill.createdAt),
                priority: 'low'
            })
        })

        // Sort by time and limit to 5 most recent
        return activities
            .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
            .slice(0, 5)
    } catch (error) {
        console.error('Error getting recent activities:', error)
        return []
    }
}

export async function PUT(request: NextRequest) {
    try {
        const body = await request.json()
        const { type, data, action } = body

        const client = await clientPromise
        const db = client.db('portfolio')

        switch (type) {
            case 'profile':
                const profileResult = await db.collection('profiles').updateOne(
                    {},
                    { $set: data },
                    { upsert: true }
                )
                return NextResponse.json({ success: true, result: profileResult })

            case 'settings':
                const settingsResult = await db.collection('adminSettings').updateOne(
                    {},
                    { $set: data },
                    { upsert: true }
                )
                return NextResponse.json({ success: true, result: settingsResult })

            case 'project':
                if (action === 'create') {
                    const projectData = { ...data, createdAt: new Date(), updatedAt: new Date() }
                    const projectResult = await db.collection('projects').insertOne(projectData)
                    return NextResponse.json({ success: true, result: projectResult })
                } else if (action === 'update') {
                    const projectResult = await db.collection('projects').updateOne(
                        { _id: new ObjectId(data._id) },
                        { $set: { ...data, updatedAt: new Date() } }
                    )
                    return NextResponse.json({ success: true, result: projectResult })
                }
                break

            case 'experience':
                if (action === 'create') {
                    const experienceData = { ...data, createdAt: new Date(), updatedAt: new Date() }
                    const experienceResult = await db.collection('experiences').insertOne(experienceData)
                    return NextResponse.json({ success: true, result: experienceResult })
                } else if (action === 'update') {
                    const experienceResult = await db.collection('experiences').updateOne(
                        { _id: new ObjectId(data._id) },
                        { $set: { ...data, updatedAt: new Date() } }
                    )
                    return NextResponse.json({ success: true, result: experienceResult })
                }
                break

            case 'skill':
                if (action === 'create') {
                    const skillData = { ...data, createdAt: new Date(), updatedAt: new Date() }
                    // Add skill to existing category
                    const skillResult = await db.collection('skills').updateOne(
                        { _id: new ObjectId(data.categoryId) },
                        { $push: { skills: skillData } }
                    )
                    return NextResponse.json({ success: true, result: skillResult })
                } else if (action === 'update') {
                    // Update skill within category
                    const skillResult = await db.collection('skills').updateOne(
                        {
                            _id: new ObjectId(data.categoryId),
                            'skills._id': new ObjectId(data._id)
                        },
                        {
                            $set: {
                                'skills.$.name': data.name,
                                'skills.$.level': data.level,
                                'skills.$.updatedAt': new Date()
                            }
                        }
                    )
                    return NextResponse.json({ success: true, result: skillResult })
                }
                break

            case 'message':
                if (action === 'update') {
                    const messageResult = await db.collection('messages').updateOne(
                        { _id: new ObjectId(data._id) },
                        { $set: { ...data, updatedAt: new Date() } }
                    )
                    return NextResponse.json({ success: true, result: messageResult })
                }
                break

            default:
                return NextResponse.json(
                    { error: 'Invalid update type' },
                    { status: 400 }
                )
        }

        return NextResponse.json(
            { error: 'Invalid action' },
            { status: 400 }
        )
    } catch (error) {
        console.error('Admin Update Error:', error)
        return NextResponse.json(
            { error: 'Failed to update data' },
            { status: 500 }
        )
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const type = searchParams.get('type')
        const id = searchParams.get('id')

        if (!type || !id) {
            return NextResponse.json(
                { error: 'Missing type or id parameter' },
                { status: 400 }
            )
        }

        const client = await clientPromise
        const db = client.db('portfolio')

        let result
        let isUpdateOperation = false

        switch (type) {
            case 'project':
                result = await db.collection('projects').deleteOne({ _id: new ObjectId(id) })
                break
            case 'experience':
                result = await db.collection('experiences').deleteOne({ _id: new ObjectId(id) })
                break
            case 'skill':
                const skillId = searchParams.get('skillId')
                if (!skillId) {
                    return NextResponse.json(
                        { error: 'Missing skillId parameter' },
                        { status: 400 }
                    )
                }
                result = await db.collection('skills').updateOne(
                    { _id: new ObjectId(id) },
                    { $pull: { skills: { _id: new ObjectId(skillId) } } } as any
                )
                isUpdateOperation = true
                break
            case 'message':
                result = await db.collection('messages').deleteOne({ _id: new ObjectId(id) })
                break
            default:
                return NextResponse.json(
                    { error: 'Invalid type parameter' },
                    { status: 400 }
                )
        }

        if (isUpdateOperation) {
            if ((result as any).modifiedCount === 0) {
                return NextResponse.json(
                    { error: 'Item not found' },
                    { status: 404 }
                )
            }
        } else {
            if ((result as any).deletedCount === 0) {
                return NextResponse.json(
                    { error: 'Item not found' },
                    { status: 404 }
                )
            }
        }

        return NextResponse.json({ success: true, result })
    } catch (error) {
        console.error('Admin Delete Error:', error)
        return NextResponse.json(
            { error: 'Failed to delete item' },
            { status: 500 }
        )
    }
}

// Helper functions
function getTimeAgo(date: Date | string): string {
    if (!date) return 'Unknown time'

    const now = new Date()
    const past = new Date(date)
    const diffInMs = now.getTime() - past.getTime()
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
    const diffInDays = Math.floor(diffInHours / 24)

    if (diffInDays > 0) {
        return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
    } else if (diffInHours > 0) {
        return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
    } else {
        return 'Just now'
    }
}

function formatDate(date: Date | string): string {
    if (!date) return 'Present'
    const d = new Date(date)
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}
