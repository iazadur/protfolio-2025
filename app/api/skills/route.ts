import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET all skills
export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const skills = await db.collection('skills')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json(skills)
  } catch (error) {
    console.error('Error fetching skills:', error)
    return NextResponse.json(
      { error: 'Failed to fetch skills' },
      { status: 500 }
    )
  }
}

// POST new skill category
export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const skill = {
      ...body,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('skills').insertOne(skill)

    return NextResponse.json(
      { message: 'Skill category created successfully', id: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating skill:', error)
    return NextResponse.json(
      { error: 'Failed to create skill' },
      { status: 500 }
    )
  }
}

// PUT update skill
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { _id, ...updateData } = body

    const result = await db.collection('skills').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    )

    return NextResponse.json({ message: 'Skill updated successfully' })
  } catch (error) {
    console.error('Error updating skill:', error)
    return NextResponse.json(
      { error: 'Failed to update skill' },
      { status: 500 }
    )
  }
}

// DELETE skill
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

    const result = await db.collection('skills').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Skill not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Skill deleted successfully' })
  } catch (error) {
    console.error('Error deleting skill:', error)
    return NextResponse.json(
      { error: 'Failed to delete skill' },
      { status: 500 }
    )
  }
}