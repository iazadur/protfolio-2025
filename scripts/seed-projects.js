const { MongoClient } = require('mongodb');

// MongoDB connection string from .env.local
const MONGODB_URI = 'mongodb://admin:password123@localhost:27017/portfolio?authSource=admin';

// Sample projects data
const projects = [
    {
        title: 'NotesGPT - AI Note Assistant',
        description: 'Intelligent note-taking assistant powered by GPT-4, featuring smart content generation, summarization, and contextual suggestions. Built with modern web technologies and AI integration.',
        category: 'AI/ML Projects',
        technologies: ['OpenAI API', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel AI SDK', 'MongoDB'],
        features: [
            'Smart Content Generation',
            'Contextual Summarization',
            'Voice-to-Text Integration',
            'Multi-language Support',
            'AI-powered Search',
            'Collaborative Editing'
        ],
        highlights: [
            '95% accuracy in content generation',
            'Real-time AI processing',
            'Multi-platform support'
        ],
        status: 'completed',
        featured: true,
        complexity: 'premium',
        color: 'from-purple-500 to-pink-500',
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-03-15'),
        client: 'Personal Project',
        budget: 5000,
        teamSize: 1,
        achievements: [
            'Successfully deployed to production',
            'Achieved 95% user satisfaction',
            'Integrated with OpenAI GPT-4 API'
        ],
        challenges: [
            'Real-time AI response optimization',
            'Multi-language support implementation',
            'Voice processing accuracy'
        ],
        solutions: [
            'Implemented streaming responses',
            'Used i18n for localization',
            'Integrated Web Speech API'
        ],
        liveUrl: 'https://notesgpt.vercel.app',
        githubUrl: 'https://github.com/iamazadur/notesgpt',
        metrics: {
            performance: '95%',
            users: '500+',
            accuracy: '95%',
            satisfaction: '4.8/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'TurboSeek - AI Search Engine',
        description: 'Advanced search engine using semantic understanding and natural language processing to deliver precise, context-aware results. Features real-time indexing and smart ranking algorithms.',
        category: 'AI/ML Projects',
        technologies: ['OpenAI Embeddings', 'Vector Database', 'Node.js', 'React', 'Elasticsearch', 'Redis'],
        features: [
            'Semantic Search',
            'Natural Language Queries',
            'Real-time Indexing',
            'Smart Ranking Algorithm',
            'Multi-source Integration',
            'Advanced Analytics'
        ],
        highlights: [
            '92% search precision',
            'Sub-500ms response time',
            'Scalable architecture'
        ],
        status: 'completed',
        featured: true,
        complexity: 'premium',
        color: 'from-blue-500 to-cyan-500',
        startDate: new Date('2023-11-01'),
        endDate: new Date('2024-02-28'),
        client: 'Tech Startup',
        budget: 8000,
        teamSize: 2,
        achievements: [
            'Processed 10K+ queries successfully',
            'Achieved 92% search precision',
            'Maintained sub-500ms response time'
        ],
        challenges: [
            'Real-time indexing performance',
            'Semantic search accuracy',
            'Scalability under load'
        ],
        solutions: [
            'Implemented Redis caching',
            'Used OpenAI embeddings for semantics',
            'Built microservices architecture'
        ],
        liveUrl: 'https://turboseek.vercel.app',
        githubUrl: 'https://github.com/iamazadur/turboseek',
        metrics: {
            performance: '92%',
            users: '10K+',
            accuracy: '92%',
            satisfaction: '4.7/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'PDFtoChat - Document AI',
        description: 'Interactive document analysis platform that transforms PDFs into conversational AI experiences with intelligent Q&A capabilities. Supports multiple document formats and provides detailed insights.',
        category: 'AI/ML Projects',
        technologies: ['OpenAI GPT-4', 'PDF.js', 'LangChain', 'Next.js', 'ChromaDB', 'Python'],
        features: [
            'PDF Processing',
            'Intelligent Q&A',
            'Document Summarization',
            'Multi-format Support',
            'Context-aware Responses',
            'Document Analytics'
        ],
        highlights: [
            '89% question accuracy',
            'Multi-format support',
            'Real-time processing'
        ],
        status: 'completed',
        featured: true,
        complexity: 'premium',
        color: 'from-green-500 to-emerald-500',
        startDate: new Date('2023-09-01'),
        endDate: new Date('2024-01-15'),
        client: 'Educational Institution',
        budget: 6000,
        teamSize: 1,
        achievements: [
            'Processed 1K+ documents',
            'Handled 5K+ questions',
            'Achieved 89% accuracy'
        ],
        challenges: [
            'PDF text extraction accuracy',
            'Context preservation in Q&A',
            'Large document processing'
        ],
        solutions: [
            'Used advanced PDF.js features',
            'Implemented chunking strategy',
            'Built efficient processing pipeline'
        ],
        liveUrl: 'https://pdftochat.vercel.app',
        githubUrl: 'https://github.com/iamazadur/pdftochat',
        metrics: {
            performance: '89%',
            users: '1K+',
            accuracy: '89%',
            satisfaction: '4.6/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'RateMyRoom - AI Evaluation',
        description: 'AI-driven room evaluation system using computer vision and machine learning to assess interior design and provide recommendations. Features style analysis and trend detection.',
        category: 'AI/ML Projects',
        technologies: ['OpenCV', 'TensorFlow', 'Python', 'FastAPI', 'React Native', 'PostgreSQL'],
        features: [
            'Computer Vision',
            'Design Analysis',
            'Style Recommendations',
            'Trend Detection',
            'Mobile App',
            'Real-time Processing'
        ],
        highlights: [
            '87% evaluation accuracy',
            'Mobile-first design',
            'Real-time analysis'
        ],
        status: 'completed',
        featured: true,
        complexity: 'premium',
        color: 'from-orange-500 to-red-500',
        startDate: new Date('2023-07-01'),
        endDate: new Date('2023-12-31'),
        client: 'Interior Design Company',
        budget: 7000,
        teamSize: 2,
        achievements: [
            'Evaluated 2K+ rooms',
            'Achieved 87% accuracy',
            'Built mobile app'
        ],
        challenges: [
            'Image processing accuracy',
            'Style classification',
            'Mobile performance'
        ],
        solutions: [
            'Used transfer learning',
            'Implemented model optimization',
            'Built efficient mobile pipeline'
        ],
        liveUrl: 'https://ratemyroom.vercel.app',
        githubUrl: 'https://github.com/iamazadur/ratemyroom',
        metrics: {
            performance: '87%',
            users: '2K+',
            accuracy: '87%',
            satisfaction: '4.8/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'JobMQ - Job Management System',
        description: 'Comprehensive job management and tracking system with real-time updates, automated workflows, and advanced analytics. Built for enterprise-level job processing.',
        category: 'Enterprise Applications',
        technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Socket.io', 'Redis'],
        features: [
            'Job Tracking',
            'Real-time Updates',
            'Workflow Automation',
            'Advanced Analytics',
            'User Management',
            'API Integration'
        ],
        highlights: [
            'Real-time processing',
            'Scalable architecture',
            'Enterprise features'
        ],
        status: 'completed',
        featured: false,
        complexity: 'premium',
        color: 'from-indigo-500 to-purple-500',
        startDate: new Date('2023-05-01'),
        endDate: new Date('2023-10-31'),
        client: 'Manufacturing Company',
        budget: 12000,
        teamSize: 3,
        achievements: [
            'Reduced job processing time by 40%',
            'Improved tracking accuracy to 98%',
            'Integrated with 5+ external systems'
        ],
        challenges: [
            'Real-time synchronization',
            'Large data processing',
            'System integration'
        ],
        solutions: [
            'Implemented WebSocket connections',
            'Built efficient data pipeline',
            'Created robust API layer'
        ],
        liveUrl: 'https://jobmq.vercel.app',
        githubUrl: 'https://github.com/iamazadur/jobmq',
        metrics: {
            performance: '98%',
            users: '500+',
            accuracy: '98%',
            satisfaction: '4.9/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        title: 'E-Commerce Platform',
        description: 'Full-featured e-commerce platform with payment integration, inventory management, and admin dashboard. Built with modern technologies and responsive design.',
        category: 'E-commerce Solutions',
        technologies: ['Next.js', 'Stripe', 'MongoDB', 'Node.js', 'Tailwind CSS', 'Redux'],
        features: [
            'Product Management',
            'Payment Integration',
            'Inventory Tracking',
            'User Authentication',
            'Admin Dashboard',
            'Mobile Responsive'
        ],
        highlights: [
            'Secure payments',
            'Real-time inventory',
            'Mobile optimized'
        ],
        status: 'completed',
        featured: false,
        complexity: 'premium',
        color: 'from-teal-500 to-green-500',
        startDate: new Date('2023-03-01'),
        endDate: new Date('2023-08-31'),
        client: 'Retail Business',
        budget: 9000,
        teamSize: 2,
        achievements: [
            'Integrated Stripe payment system',
            'Built comprehensive admin panel',
            'Achieved 99.9% uptime'
        ],
        challenges: [
            'Payment security',
            'Inventory synchronization',
            'Performance optimization'
        ],
        solutions: [
            'Implemented Stripe best practices',
            'Built real-time sync system',
            'Used Next.js optimization'
        ],
        liveUrl: 'https://ecommerce.vercel.app',
        githubUrl: 'https://github.com/iamazadur/ecommerce',
        metrics: {
            performance: '99.9%',
            users: '1K+',
            accuracy: '99.9%',
            satisfaction: '4.7/5'
        },
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

async function seedProjects() {
    const client = new MongoClient(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });

    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('portfolio');
        const projectsCollection = db.collection('projects');

        // Clear existing projects
        await projectsCollection.deleteMany({});
        console.log('Cleared existing projects');

        // Insert new projects
        const result = await projectsCollection.insertMany(projects);
        console.log(`Successfully seeded ${result.insertedCount} projects`);

        // Display seeded projects
        const seededProjects = await projectsCollection.find({}).toArray();
        console.log('\nSeeded Projects:');
        seededProjects.forEach((project, index) => {
            console.log(`${index + 1}. ${project.title} (${project.category})`);
        });

    } catch (error) {
        console.error('Error seeding projects:', error);
    } finally {
        await client.close();
        console.log('MongoDB connection closed');
    }
}

// Run the seeding function
seedProjects().catch(console.error);
