import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'

// GET /api/projects - Fetch all projects
export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase()
    const projectsCollection = db.collection('projects')

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    const featured = searchParams.get('featured')
    const limit = parseInt(searchParams.get('limit') || '50')
    const page = parseInt(searchParams.get('page') || '1')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    // Build filter object
    const filter: any = {}

    if (category && category !== 'all') {
      filter.category = category
    }

    if (status && status !== 'all') {
      filter.status = status
    }

    if (featured) {
      filter.featured = featured === 'true'
    }

    // Build sort object
    const sort: any = {}
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1

    // Calculate skip value for pagination
    const skip = (page - 1) * limit

    // Get total count for pagination
    const totalCount = await projectsCollection.countDocuments(filter)

    // Fetch projects with pagination and sorting
    const projects = await projectsCollection
      .find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .toArray()

    // Calculate pagination info
    const totalPages = Math.ceil(totalCount / limit)
    const hasNextPage = page < totalPages
    const hasPrevPage = page > 1

    return NextResponse.json({
      success: true,
      data: projects,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNextPage,
        hasPrevPage,
        limit
      }
    })

  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase()
    const projectsCollection = db.collection('projects')

    const projectData = await request.json()

    // Validate required fields
    const requiredFields = ['title', 'description', 'category', 'technologies']
    for (const field of requiredFields) {
      if (!projectData[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Add timestamps
    const now = new Date()
    const newProject = {
      ...projectData,
      createdAt: now,
      updatedAt: now,
      // Set default values if not provided
      status: projectData.status || 'active',
      featured: projectData.featured || false,
      complexity: projectData.complexity || 'standard',
      color: projectData.color || 'from-blue-500 to-purple-500'
    }

    // Insert the project
    const result = await projectsCollection.insertOne(newProject)

    // Fetch the created project
    const createdProject = await projectsCollection.findOne({ _id: result.insertedId })

    return NextResponse.json({
      success: true,
      data: createdProject,
      message: 'Project created successfully'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
