const { MongoClient } = require('mongodb')

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017'
const dbName = 'portfolio'

async function seedSubmissions() {
    const client = new MongoClient(uri)

    try {
        await client.connect()
        console.log('Connected to MongoDB')

        const db = client.db(dbName)
        const submissionsCollection = db.collection('contact_submissions')

        // Check if submissions already exist
        const existingSubmissions = await submissionsCollection.countDocuments()
        if (existingSubmissions > 0) {
            console.log('Contact submissions already exist, skipping seed')
            return
        }

        // Sample contact submissions
        const sampleSubmissions = [
            {
                name: 'John Smith',
                email: 'john.smith@example.com',
                subject: 'Project Collaboration',
                message: 'Hi! I came across your portfolio and I\'m really impressed with your AI projects. I\'m working on a similar project and would love to discuss potential collaboration opportunities. Your expertise in machine learning and web development would be a great asset to our team.',
                ip: '192.168.1.100',
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                status: 'unread',
                priority: 'high'
            },
            {
                name: 'Sarah Johnson',
                email: 'sarah.j@techstartup.com',
                subject: 'Freelance Opportunity',
                message: 'Hello! I\'m the CTO at TechStartup and we\'re looking for a skilled developer to help us build an AI-powered dashboard. Your portfolio shows exactly the kind of experience we need. Are you available for freelance work?',
                ip: '203.45.67.89',
                userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
                createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
                status: 'read',
                priority: 'medium'
            },
            {
                name: 'Mike Chen',
                email: 'mike.chen@university.edu',
                subject: 'Guest Lecture Request',
                message: 'Dear Azad, I\'m a professor at the Computer Science department and I\'d love to have you give a guest lecture on AI and modern web development. Your practical experience would be invaluable to our students.',
                ip: '172.16.0.45',
                userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
                createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
                status: 'replied',
                priority: 'medium'
            },
            {
                name: 'Emily Rodriguez',
                email: 'emily.rodriguez@designstudio.com',
                subject: 'Portfolio Feedback',
                message: 'Your portfolio is absolutely stunning! The animations and user experience are top-notch. I\'m a UI/UX designer and I\'d love to get your thoughts on some of my recent work. Would you be interested in a design collaboration?',
                ip: '98.76.54.32',
                userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                status: 'read',
                priority: 'low'
            },
            {
                name: 'David Kim',
                email: 'david.kim@airesearch.org',
                subject: 'Research Partnership',
                message: 'I\'m leading a research team focused on AI ethics and responsible development. Your work on AI-powered solutions aligns perfectly with our mission. Would you be interested in joining our advisory board?',
                ip: '45.67.89.123',
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
                status: 'archived',
                priority: 'high'
            }
        ]

        // Insert sample submissions
        const result = await submissionsCollection.insertMany(sampleSubmissions)
        console.log(`${result.insertedCount} sample contact submissions created successfully`)

        // Create indexes for better performance
        await submissionsCollection.createIndex({ status: 1 })
        await submissionsCollection.createIndex({ createdAt: -1 })
        await submissionsCollection.createIndex({ priority: 1 })
        console.log('Database indexes created')

    } catch (error) {
        console.error('Error seeding submissions:', error)
    } finally {
        await client.close()
        console.log('MongoDB connection closed')
    }
}

// Run the seed function
seedSubmissions()
    .then(() => {
        console.log('Submissions seeding completed')
        process.exit(0)
    })
    .catch((error) => {
        console.error('Submissions seeding failed:', error)
        process.exit(1)
    })
