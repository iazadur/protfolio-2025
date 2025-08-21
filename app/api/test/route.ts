import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function GET() {
    try {
        const client = await clientPromise
        const db = client.db()

        // Test database connection
        const collections = await db.listCollections().toArray()

        return NextResponse.json({
            message: 'Backend connected successfully!',
            database: db.databaseName,
            collections: collections.map(col => col.name),
            timestamp: new Date().toISOString()
        })
    } catch (error) {
        console.error('Test API error:', error)
        return NextResponse.json({
            error: 'Failed to connect to database',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 })
    }
}

