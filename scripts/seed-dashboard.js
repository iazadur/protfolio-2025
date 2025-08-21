const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

async function seedDashboard() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db();

        // Create collections if they don't exist
        const collections = ['projects', 'skills', 'messages', 'profiles'];

        for (const collectionName of collections) {
            if (!(await db.listCollections({ name: collectionName }).hasNext())) {
                await db.createCollection(collectionName);
                console.log(`Created collection: ${collectionName}`);
            }
        }

        // Seed projects
        const projectsCollection = db.collection('projects');
        const projectsCount = await projectsCollection.countDocuments();

        if (projectsCount === 0) {
            const projects = [
                {
                    title: 'Portfolio Website',
                    description: 'A modern portfolio website built with Next.js and Tailwind CSS',
                    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
                    status: 'active',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    title: 'AI Chat Application',
                    description: 'An AI-powered chat application using OpenAI API',
                    technologies: ['React', 'Node.js', 'OpenAI API', 'Socket.io'],
                    status: 'active',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    title: 'E-commerce Platform',
                    description: 'Full-stack e-commerce platform with payment integration',
                    technologies: ['Next.js', 'MongoDB', 'Stripe', 'Redux'],
                    status: 'active',
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ];

            await projectsCollection.insertMany(projects);
            console.log('Seeded projects collection');
        }

        // Seed skills
        const skillsCollection = db.collection('skills');
        const skillsCount = await skillsCollection.countDocuments();

        if (skillsCount === 0) {
            const skills = [
                {
                    name: 'JavaScript',
                    category: 'programming',
                    proficiency: 5,
                    description: 'Advanced JavaScript with ES6+ features',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    name: 'React',
                    category: 'framework',
                    proficiency: 5,
                    description: 'React with hooks and modern patterns',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    name: 'Node.js',
                    category: 'framework',
                    proficiency: 4,
                    description: 'Server-side JavaScript development',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    name: 'MongoDB',
                    category: 'database',
                    proficiency: 4,
                    description: 'NoSQL database design and management',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    name: 'TypeScript',
                    category: 'programming',
                    proficiency: 4,
                    description: 'Type-safe JavaScript development',
                    createdAt: new Date(),
                    updatedAt: new Date()
                }
            ];

            await skillsCollection.insertMany(skills);
            console.log('Seeded skills collection');
        }

        // Seed messages
        const messagesCollection = db.collection('messages');
        const messagesCount = await messagesCollection.countDocuments();

        if (messagesCount === 0) {
            const messages = [
                {
                    name: 'John Doe',
                    email: 'john@example.com',
                    message: 'I really like your portfolio! Can we discuss a potential collaboration?',
                    priority: 'high',
                    read: false,
                    status: 'unread',
                    createdAt: new Date(),
                    updatedAt: new Date()
                },
                {
                    name: 'Jane Smith',
                    email: 'jane@company.com',
                    message: 'Your AI projects look impressive. Are you available for freelance work?',
                    priority: 'medium',
                    read: false,
                    status: 'unread',
                    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
                },
                {
                    name: 'Mike Johnson',
                    email: 'mike@startup.com',
                    message: 'Great work on the e-commerce platform!',
                    priority: 'low',
                    read: true,
                    status: 'read',
                    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
                    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
                }
            ];

            await messagesCollection.insertMany(messages);
            console.log('Seeded messages collection');
        }

        // Seed profile
        const profilesCollection = db.collection('profiles');
        const profilesCount = await profilesCollection.countDocuments();

        if (profilesCount === 0) {
            const profile = {
                fullName: 'Azadur Rahman',
                email: 'iamazadur@gmail.com',
                title: 'AI Engineer & Full Stack Developer',
                location: 'Dhaka, Bangladesh',
                bio: 'Passionate AI engineer with expertise in modern web technologies and machine learning.',
                createdAt: new Date(),
                updatedAt: new Date()
            };

            await profilesCollection.insertOne(profile);
            console.log('Seeded profile collection');
        }

        console.log('Dashboard seeding completed successfully!');

    } catch (error) {
        console.error('Error seeding dashboard:', error);
    } finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}

seedDashboard();

