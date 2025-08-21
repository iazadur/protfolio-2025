import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

// GET all messages
export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const messages = await db.collection('messages')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json(messages)
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}

// POST new message (contact form submission)
export async function POST(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { name, email, subject, message } = body

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    const messageData = {
      name,
      email,
      subject: subject || 'Contact Form Submission',
      message,
      status: 'unread',
      priority: 'medium',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('messages').insertOne(messageData)

    return NextResponse.json(
      {
        message: 'Message sent successfully!',
        id: result.insertedId
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating message:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

// PUT update message (mark as read, replied, etc.)
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { _id, ...updateData } = body

    const result = await db.collection('messages').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    )

    return NextResponse.json({ message: 'Message updated successfully' })
  } catch (error) {
    console.error('Error updating message:', error)
    return NextResponse.json(
      { error: 'Failed to update message' },
      { status: 500 }
    )
  }
}

// DELETE message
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

    const result = await db.collection('messages').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Message deleted successfully' })
  } catch (error) {
    console.error('Error deleting message:', error)
    return NextResponse.json(
      { error: 'Failed to delete message' },
      { status: 500 }
    )
  }
}