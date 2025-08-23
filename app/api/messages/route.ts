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

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, message' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    const message = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      subject: body.subject?.trim() || 'Contact Form Message',
      message: body.message.trim(),
      status: 'unread',
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('messages').insertOne(message)

    // Send Discord notification if webhook URL is configured
    if (process.env.DISCORD_WEBHOOK_URL) {
      try {
        await sendDiscordNotification(message)
      } catch (discordError) {
        console.error('Discord notification failed:', discordError)
        // Don't fail the main request if Discord fails
      }
    }

    return NextResponse.json(
      {
        message: 'Message sent successfully',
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

// PUT update message (mark as read, archive, etc.)
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')

    const body = await request.json()
    const { _id, ...updateData } = body

    if (!_id) {
      return NextResponse.json(
        { error: 'Message ID is required' },
        { status: 400 }
      )
    }

    const result = await db.collection('messages').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      )
    }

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
        { error: 'Message ID is required' },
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

// Discord notification function
async function sendDiscordNotification(message: any) {
  if (!process.env.DISCORD_WEBHOOK_URL) return

  const webhookData = {
    embeds: [{
      title: '📧 New Contact Form Message',
      description: message.message.length > 200
        ? message.message.substring(0, 200) + '...'
        : message.message,
      color: 0x00b0f4, // Blue color
      fields: [
        {
          name: '👤 From',
          value: message.name,
          inline: true
        },
        {
          name: '📧 Email',
          value: message.email,
          inline: true
        },
        {
          name: '📅 Time',
          value: new Date().toLocaleString('en-US', {
            timeZone: 'Asia/Dhaka',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          }),
          inline: true
        }
      ],
      footer: {
        text: 'Portfolio Contact Form'
      },
      timestamp: new Date().toISOString()
    }]
  }

  await fetch(process.env.DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(webhookData)
  })
}