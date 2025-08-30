import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET all services
export async function GET() {
    try {
        const client = await clientPromise
        const db = client.db('portfolio')

        const services = await db.collection('services')
            .find({})
            .sort({ createdAt: -1 })
            .toArray()

        return NextResponse.json(services)
    } catch (error) {
        console.error('Error fetching services:', error)
        return NextResponse.json(
            { error: 'Failed to fetch services' },
            { status: 500 }
        )
    }
}

// POST new service
export async function POST(request: NextRequest) {
    try {
        const client = await clientPromise
        const db = client.db('portfolio')

        const body = await request.json()
        const service = {
            ...body,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const result = await db.collection('services').insertOne(service)

        return NextResponse.json(
            { message: 'Service created successfully', id: result.insertedId },
            { status: 201 }
        )
    } catch (error) {
        console.error('Error creating service:', error)
        return NextResponse.json(
            { error: 'Failed to create service' },
            { status: 500 }
        )
    }
}

// PUT update service
export async function PUT(request: NextRequest) {
    try {
        const client = await clientPromise
        const db = client.db('portfolio')

        const body = await request.json()
        const { _id, ...updateData } = body

        const result = await db.collection('services').updateOne(
            { _id: new ObjectId(_id) },
            { $set: { ...updateData, updatedAt: new Date() } }
        )

        return NextResponse.json({ message: 'Service updated successfully' })
    } catch (error) {
        console.error('Error updating service:', error)
        return NextResponse.json(
            { error: 'Failed to update service' },
            { status: 500 }
        )
    }
}

// DELETE service
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { error: 'Missing id parameter' },
                { status: 400 }
            )
        }

        const client = await clientPromise
        const db = client.db('portfolio')

        const result = await db.collection('services').deleteOne({
            _id: new ObjectId(id)
        })

        if (result.deletedCount === 0) {
            return NextResponse.json(
                { error: 'Service not found' },
                { status: 404 }
            )
        }

        return NextResponse.json({ message: 'Service deleted successfully' })
    } catch (error) {
        console.error('Error deleting service:', error)
        return NextResponse.json(
            { error: 'Failed to delete service' },
            { status: 500 }
        )
    }
}




