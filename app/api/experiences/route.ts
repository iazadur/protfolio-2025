import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET all experiences
export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const experiences = await db.collection('experiences')
      .find({})
      .sort({ startDate: -1 })
      .toArray()

    return NextResponse.json(experiences)
  } catch (error) {
    console.error('Error fetching experiences:', error)
    return NextResponse.json(
      { error: 'Failed to fetch experiences' },
      { status: 500 }
    )
  }
}

// POST new experience
export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const experience = {
      ...body,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('experiences').insertOne(experience)

    return NextResponse.json(
      { message: 'Experience created successfully', id: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating experience:', error)
    return NextResponse.json(
      { error: 'Failed to create experience' },
      { status: 500 }
    )
  }
}

// PUT update experience
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { _id, ...updateData } = body

    const result = await db.collection('experiences').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    )

    return NextResponse.json({ message: 'Experience updated successfully' })
  } catch (error) {
    console.error('Error updating experience:', error)
    return NextResponse.json(
      { error: 'Failed to update experience' },
      { status: 500 }
    )
  }
}

// DELETE experience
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

    const result = await db.collection('experiences').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Experience not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Experience deleted successfully' })
  } catch (error) {
    console.error('Error deleting experience:', error)
    return NextResponse.json(
      { error: 'Failed to delete experience' },
      { status: 500 }
    )
  }
}