import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

interface ContactSubmission {
    name: string
    email: string
    subject?: string
    message: string
    status: 'unread' | 'read' | 'archived'
    createdAt: Date
    updatedAt: Date
}

async function sendToDiscord(contactData: ContactSubmission) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL

    if (!webhookUrl) {
        console.warn('Discord webhook URL not configured')
        return false
    }

    try {
        const embed = {
            title: '🆕 New Contact Form Submission',
            color: 0x00ff00, // Green color
            fields: [
                {
                    name: '👤 Name',
                    value: contactData.name,
                    inline: true
                },
                {
                    name: '📧 Email',
                    value: contactData.email,
                    inline: true
                },
                ...(contactData.subject ? [{
                    name: '📝 Subject',
                    value: contactData.subject,
                    inline: false
                }] : []),
                {
                    name: '💬 Message',
                    value: contactData.message.length > 1024
                        ? contactData.message.substring(0, 1021) + '...'
                        : contactData.message,
                    inline: false
                },
                {
                    name: '⏰ Received At',
                    value: new Date().toLocaleString('en-US', {
                        timeZone: 'UTC',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    }),
                    inline: false
                }
            ],
            footer: {
                text: 'Portfolio Contact Form'
            },
            timestamp: new Date().toISOString()
        }

        const payload = {
            embeds: [embed],
            username: 'Portfolio Bot',
            avatar_url: 'https://cdn.discordapp.com/emojis/1234567890.png' // You can customize this
        }

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })

        return response.ok
    } catch (error) {
        console.error('Error sending to Discord:', error)
        return false
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { name, email, subject, message } = body

        // Basic validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 }
            )
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Please enter a valid email address' },
                { status: 400 }
            )
        }

        const client = await clientPromise
        const db = client.db('portfolio')

        // Create message document
        const messageDoc: ContactSubmission = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject?.trim() || 'Contact Form Message',
            message: message.trim(),
            status: 'unread' as const,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        // Store in messages collection (same as admin messages)
        const result = await db.collection('messages').insertOne(messageDoc)

        // Send to Discord webhook
        const discordSuccess = await sendToDiscord(messageDoc)

        return NextResponse.json({
            message: 'Message sent successfully!',
            submissionId: result.insertedId,
            discordSent: discordSuccess
        })

    } catch (error) {
        console.error('Error processing contact submission:', error)
        return NextResponse.json(
            { error: 'Failed to send message. Please try again.' },
            { status: 500 }
        )
    }
}
