import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET contact submissions
export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = (page - 1) * limit

    // Build filter
    const filter: any = {}
    if (status && status !== 'all') {
      filter.status = status
    }

    // Get submissions with pagination
    const submissions = await db.collection('contact_submissions')
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray()

    // Get total count for pagination
    const total = await db.collection('contact_submissions').countDocuments(filter)

    return NextResponse.json({
      submissions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching contact submissions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch contact submissions' },
      { status: 500 }
    )
  }
}

// PUT update submission status
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { submissionId, status, priority } = body

    if (!submissionId || !status) {
      return NextResponse.json(
        { error: 'Submission ID and status are required' },
        { status: 400 }
      )
    }

    const updateData: any = { status }
    if (priority) {
      updateData.priority = priority
    }

    const result = await db.collection('contact_submissions').updateOne(
      { _id: new ObjectId(submissionId) },
      { $set: updateData }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Submission not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Status updated successfully' })
  } catch (error) {
    console.error('Error updating submission status:', error)
    return NextResponse.json(
      { error: 'Failed to update submission status' },
      { status: 500 }
    )
  }
}

// DELETE submission
export async function DELETE(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const { searchParams } = new URL(request.url)
    const submissionId = searchParams.get('id')

    if (!submissionId) {
      return NextResponse.json(
        { error: 'Submission ID is required' },
        { status: 400 }
      )
    }

    const result = await db.collection('contact_submissions').deleteOne({
      _id: new ObjectId(submissionId)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Submission not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Submission deleted successfully' })
  } catch (error) {
    console.error('Error deleting submission:', error)
    return NextResponse.json(
      { error: 'Failed to delete submission' },
      { status: 500 }
    )
  }
}
