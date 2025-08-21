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

    // Normalize the data to ensure consistency
    const normalizedExperiences = experiences.map(exp => ({
      ...exp,
      type: exp.type?.toLowerCase() || 'full-time',
      period: exp.period || generatePeriod(exp.startDate, exp.endDate, exp.current),
      technologies: exp.technologies || [],
      achievements: exp.achievements || []
    }))

    return NextResponse.json(normalizedExperiences)
  } catch (error) {
    console.error('Error fetching experiences:', error)
    return NextResponse.json(
      { error: 'Failed to fetch experiences' },
      { status: 500 }
    )
  }
}

// Helper function to generate period string
function generatePeriod(startDate: Date, endDate?: Date, current?: boolean): string {
  if (!startDate) return 'Unknown period'

  const start = new Date(startDate)
  const startStr = start.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  if (current || !endDate) {
    return `${startStr} – Present`
  }

  const end = new Date(endDate)
  const endStr = end.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return `${startStr} – ${endStr}`
}

// POST new experience
export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()

    // Validate required fields
    if (!body.title || !body.company || !body.description) {
      return NextResponse.json(
        { error: 'Missing required fields: title, company, description' },
        { status: 400 }
      )
    }

    const experience = {
      ...body,
      type: body.type?.toLowerCase() || 'full-time',
      period: body.period || generatePeriod(body.startDate, body.endDate, body.current),
      technologies: body.technologies || [],
      achievements: body.achievements || [],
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

    if (!_id) {
      return NextResponse.json(
        { error: 'Missing _id field' },
        { status: 400 }
      )
    }

    // Validate required fields
    if (!updateData.title || !updateData.company || !updateData.description) {
      return NextResponse.json(
        { error: 'Missing required fields: title, company, description' },
        { status: 400 }
      )
    }

    const normalizedUpdateData = {
      ...updateData,
      type: updateData.type?.toLowerCase() || 'full-time',
      period: updateData.period || generatePeriod(updateData.startDate, updateData.endDate, updateData.current),
      technologies: updateData.technologies || [],
      achievements: updateData.achievements || [],
      updatedAt: new Date()
    }

    const result = await db.collection('experiences').updateOne(
      { _id: new ObjectId(_id) },
      { $set: normalizedUpdateData }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Experience not found' },
        { status: 404 }
      )
    }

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