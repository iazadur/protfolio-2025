import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

// GET profile
export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')
    
    const profile = await db.collection('profiles').findOne({})
    
    if (!profile) {
      return NextResponse.json(
        { error: 'Profile not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(profile)
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}

// PUT update profile
export async function PUT(request: NextRequest) {
  try {
    const client = await clientPromise
    const db = client.db('portfolio')
    
    const body = await request.json()
    const updateData = {
      ...body,
      updatedAt: new Date()
    }
    
    const result = await db.collection('profiles').updateOne(
      {},
      { $set: updateData },
      { upsert: true }
    )
    
    return NextResponse.json({ message: 'Profile updated successfully' })
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    )
  }
}
