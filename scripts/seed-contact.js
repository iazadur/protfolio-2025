const { MongoClient } = require('mongodb')

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017'
const dbName = 'portfolio'

async function seedContact() {
    const client = new MongoClient(uri)

    try {
        await client.connect()
        console.log('Connected to MongoDB')

        const db = client.db(dbName)
        const contactsCollection = db.collection('contacts')

        // Check if contact data already exists
        const existingContact = await contactsCollection.findOne({})
        if (existingContact) {
            console.log('Contact data already exists, skipping seed')
            return
        }

        // Default contact data
        const contactData = {
            title: 'Get In Touch',
            subtitle: 'Touch',
            description: 'Ready to build AI-powered solutions? Let\'s discuss how we can leverage cutting-edge AI technologies to bring your innovative ideas to life.',
            contactInfo: {
                email: 'iamazadur@gmail.com',
                phone: '(+88) 01991666031',
                location: 'Dhaka, Bangladesh'
            },
            socialLinks: {
                github: 'https://github.com/iamazadur',
                linkedin: 'https://linkedin.com/in/iamazadur',
                twitter: '',
                website: ''
            },
            formSettings: {
                enabled: true,
                fields: {
                    name: true,
                    email: true,
                    subject: true,
                    message: true
                },
                submitButtonText: 'Send Message'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        }

        // Insert contact data
        const result = await contactsCollection.insertOne(contactData)
        console.log(`Contact data seeded successfully with ID: ${result.insertedId}`)

    } catch (error) {
        console.error('Error seeding contact data:', error)
    } finally {
        await client.close()
        console.log('MongoDB connection closed')
    }
}

// Run the seed function
seedContact()
    .then(() => {
        console.log('Contact seeding completed')
        process.exit(0)
    })
    .catch((error) => {
        console.error('Contact seeding failed:', error)
        process.exit(1)
    })
