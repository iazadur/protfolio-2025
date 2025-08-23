import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

// GET contact information
export async function GET() {
    try {
        const client = await clientPromise
        const db = client.db('portfolio')

        const contact = await db.collection('contacts').findOne({})

        if (!contact) {
            // Return default contact data if none exists
            const defaultContact = {
                title: 'Get In Touch',
                subtitle: 'Touch',
                description: 'Ready to build AI-powered solutions? Let\'s discuss how we can leverage cutting-edge AI technologies to bring your innovative ideas to life.',
                contactInfo: {
                    email: 'iamazadur@gmail.com',
                    phone: '(+88) 01991666031',
                    location: 'Dhaka, Bangladesh'
                },
                socialLinks: {
                    github: 'https://github.com/iamazadur',
                    linkedin: 'https://linkedin.com/in/iamazadur',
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
                }
            }

            return NextResponse.json(defaultContact)
        }

        return NextResponse.json(contact)
    } catch (error) {
        console.error('Error fetching contact:', error)
        return NextResponse.json(
            { error: 'Failed to fetch contact information' },
            { status: 500 }
        )
    }
}

// PUT update contact information
export async function PUT(request: NextRequest) {
    try {
        const client = await clientPromise
        const db = client.db('portfolio')

        const body = await request.json()

        // If _id is provided, update specific contact, otherwise update first one
        let filter = {}
        if (body._id) {
            filter = { _id: body._id }
        }

        const updateData = {
            ...body,
            updatedAt: new Date()
        }

        // Remove _id from update data to avoid conflicts
        delete updateData._id

        const result = await db.collection('contacts').updateOne(
            filter,
            { $set: updateData },
            { upsert: true }
        )

        if (result.matchedCount === 0 && result.upsertedCount === 0) {
            return NextResponse.json(
                { error: 'Failed to update contact information' },
                { status: 500 }
            )
        }

        return NextResponse.json({
            message: 'Contact information updated successfully',
            updated: result.modifiedCount > 0,
            created: result.upsertedCount > 0
        })
    } catch (error) {
        console.error('Error updating contact:', error)
        return NextResponse.json(
            { error: 'Failed to update contact information' },
            { status: 500 }
        )
    }
}
