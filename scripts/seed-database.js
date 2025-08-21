const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
const client = new MongoClient(uri);

async function seedDatabase() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('portfolio');

        // Clear existing collections
        await db.collection('profiles').deleteMany({});
        await db.collection('projects').deleteMany({});
        await db.collection('experiences').deleteMany({});
        await db.collection('skills').deleteMany({});
        await db.collection('services').deleteMany({});
        await db.collection('messages').deleteMany({});
        await db.collection('users').deleteMany({});

        // Seed admin user with bcrypt hashed password
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash('12345678', 12);

        await db.collection('users').insertOne({
            name: 'Azadur Rahman',
            email: 'iamazadur@gmail.com',
            password: hashedPassword,
            role: 'admin',
            avatar: 'https://avatars.githubusercontent.com/u/12345678',
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        // Seed profile
        await db.collection('profiles').insertOne({
            name: 'MD Azadur Rahman',
            title: 'AI Engineer & Full Stack Developer',
            email: 'iamazadur@gmail.com',
            location: 'Dhaka, Bangladesh',
            bio: 'Passionate AI engineer with 4+ years of experience in full-stack development, specializing in modern web technologies and AI integration.',
            additionalBio: 'I have demonstrated leadership in managing development teams and delivering high-impact AI solutions that improve user engagement by 20% and reduce loading times by 30%. Currently working on cutting-edge OCR dashboard solutions using OpenAI technologies at Barikoi.',
            experience: '4+',
            projectsCount: '100+',
            teamSize: '5+',
            phone: '+880 1234-567890',
            github: 'https://github.com/iamazadur',
            linkedin: 'https://linkedin.com/in/iamazadur',
            twitter: 'https://twitter.com/iamazadur',
            website: 'https://azadur.com',
            avatar: 'https://avatars.githubusercontent.com/u/12345678',
            skills: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'AI/ML', 'OpenAI API', 'LLM Integration', 'MongoDB', 'PostgreSQL'],
            education: [
                {
                    degree: 'Bachelor of Science in Computer Science and Engineering',
                    institution: 'Northern University of Business and Technology, Khulna',
                    period: '2020-2024'
                },
                {
                    degree: 'Diploma in Computer Technology',
                    institution: 'Satkhira Technical School & College',
                    details: 'CGPA: 3.86/4.00'
                }
            ],
            aiAchievement1: {
                title: 'LLM Integration Expert',
                description: 'Successfully integrated GPT-4 and other LLMs in production applications'
            },
            aiAchievement2: {
                title: 'AI-Powered Solutions',
                description: 'Built intelligent systems that improved user engagement by 20%'
            },
            aiAchievement3: {
                title: 'Performance Optimization',
                description: 'Reduced loading times by 30% through AI-driven optimizations'
            },
            aiAchievement4: {
                title: 'AI Development',
                description: 'Developed OCR solutions using OpenAI face detection APIs'
            },
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        // Seed projects
        const projects = [
            {
                title: 'AI-Powered Applications Suite',
                category: 'AI/ML Projects',
                description: 'A comprehensive suite of AI-powered applications demonstrating expertise in LLM integration, NLP, and conversational AI. Built with cutting-edge AI technologies for optimal user experience.',
                features: [
                    'NotesGPT: AI-powered note-taking assistant with intelligent content generation',
                    'TurboSeek: Intelligent search engine providing precise results for complex queries',
                    'PDFtoChat: Interactive document analysis platform using conversational AI',
                    'RateMyRoom: AI-driven room evaluation and recommendation system'
                ],
                technologies: ['Node.js', 'Express.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn', 'OpenAI API', 'AWS S3', 'LangChain', 'Vector DB'],
                highlights: ['LLM Integration', 'NLP Processing', 'AI-powered UX', '95% Accuracy'],
                color: 'from-purple-500 to-pink-500',
                liveUrl: 'https://ai-apps.example.com',
                githubUrl: 'https://github.com/iamazadur/ai-apps',
                image: '/projects/ai-apps.jpg',
                featured: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Enterprise Dashboard Solutions',
                category: 'Enterprise Applications',
                description: 'Comprehensive analytics platforms for major enterprises with complex data visualization and business intelligence.',
                features: [
                    'Retail Dashboards for JTI, Care Nutrition, and Polar BD',
                    'Barikoi Admin Dashboard with advanced business calculations',
                    'Real-time data visualization and insights',
                    'Actionable business intelligence reporting'
                ],
                technologies: ['React.js', 'Next.js 14', 'RTK Query', 'Redux Toolkit', 'Shadcn', 'Ant Design'],
                highlights: ['Enterprise Scale', 'Data Visualization', 'Business Intelligence'],
                color: 'from-blue-500 to-cyan-500',
                liveUrl: 'https://dashboards.example.com',
                githubUrl: 'https://github.com/iamazadur/dashboards',
                image: '/projects/dashboards.jpg',
                featured: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'E-commerce Platform Development',
                category: 'E-commerce Solutions',
                description: 'Three robust e-commerce platforms with intuitive navigation, secure transactions, and market-specific adaptations.',
                features: [
                    'Komdaam.com: Full-featured e-commerce platform',
                    'Bishworang.com.bd: Localized marketplace solution',
                    'Hatersodai.com: Specialized retail platform',
                    'Secure payment processing and user management'
                ],
                technologies: ['Node.js', 'Express', 'React.js', 'Next.js', 'Redux Toolkit', 'REST API'],
                highlights: ['Secure Transactions', 'User Experience', 'Market Adaptation'],
                color: 'from-green-500 to-emerald-500',
                liveUrl: 'https://ecommerce.example.com',
                githubUrl: 'https://github.com/iamazadur/ecommerce',
                image: '/projects/ecommerce.jpg',
                featured: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Trace System Innovation',
                category: 'Real-time Systems',
                description: 'Real-time user tracking system handling 20,000 users with geolocation-based monitoring and map visualization.',
                features: [
                    'Real-time tracking for 20,000+ concurrent users',
                    'Geolocation-based monitoring with map integration',
                    'Handles ~2,000 API requests/second using Docker replicas',
                    'Scalable architecture with WebSocket integration'
                ],
                technologies: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'WebSocket', 'Map Integration'],
                highlights: ['High Scalability', 'Real-time Processing', 'Geolocation'],
                color: 'from-orange-500 to-red-500',
                liveUrl: 'https://admin.trace.bmapsbd.com',
                githubUrl: 'https://github.com/iamazadur/trace',
                image: '/projects/trace.jpg',
                featured: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        ];

        await db.collection('projects').insertMany(projects);

        // Seed experiences
        const experiences = [
            {
                title: 'Senior AI Engineer',
                company: 'Barikoi',
                location: 'Dhaka, Bangladesh',
                startDate: new Date('2022-01-01'),
                endDate: null, // Current position
                current: true,
                description: 'Leading AI integration initiatives and developing OCR dashboard solutions using OpenAI technologies.',
                achievements: [
                    'Developed OCR dashboard with 95% accuracy for document processing',
                    'Integrated LLM capabilities for enhanced data extraction',
                    'Reduced processing time by 40% through AI-powered automation',
                    'Led a team of 5 engineers in delivering cutting-edge solutions'
                ],
                technologies: ['OpenAI API', 'Next.js', 'TypeScript', 'MongoDB', 'Docker'],
                type: 'Full-time',
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Full Stack Developer',
                company: 'Tech Innovations Inc.',
                location: 'Remote',
                startDate: new Date('2020-03-01'),
                endDate: new Date('2021-12-31'),
                current: false,
                description: 'Developed and maintained enterprise-level web applications with a focus on performance and scalability.',
                achievements: [
                    'Improved user engagement by 20% through UI/UX enhancements',
                    'Reduced loading times by 30% through code optimization',
                    'Implemented CI/CD pipelines for streamlined deployment',
                    'Developed RESTful APIs consumed by multiple client applications'
                ],
                technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'AWS'],
                type: 'Full-time',
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Frontend Developer',
                company: 'WebSolutions',
                location: 'Dhaka, Bangladesh',
                startDate: new Date('2019-01-01'),
                endDate: new Date('2020-02-28'),
                current: false,
                description: 'Specialized in creating responsive and interactive user interfaces for web applications.',
                achievements: [
                    'Developed 10+ responsive web applications from scratch',
                    'Implemented state management solutions using Redux',
                    'Created reusable component libraries for faster development',
                    'Collaborated with UX designers to implement pixel-perfect designs'
                ],
                technologies: ['React.js', 'JavaScript', 'HTML/CSS', 'SASS', 'Redux'],
                type: 'Full-time',
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        ];

        await db.collection('experiences').insertMany(experiences);

        // Seed skills
        const skills = [
            {
                name: 'Frontend',
                skills: [
                    { name: 'React.js', level: 90 },
                    { name: 'Next.js', level: 85 },
                    { name: 'TypeScript', level: 80 },
                    { name: 'Tailwind CSS', level: 95 },
                    { name: 'Framer Motion', level: 75 },
                    { name: 'Redux Toolkit', level: 85 },
                ],
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Backend',
                skills: [
                    { name: 'Node.js', level: 85 },
                    { name: 'Express.js', level: 90 },
                    { name: 'MongoDB', level: 80 },
                    { name: 'PostgreSQL', level: 75 },
                    { name: 'GraphQL', level: 70 },
                    { name: 'REST API', level: 95 },
                ],
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'AI/ML',
                skills: [
                    { name: 'OpenAI API', level: 90 },
                    { name: 'LangChain', level: 80 },
                    { name: 'Vector Databases', level: 75 },
                    { name: 'LLM Fine-tuning', level: 70 },
                    { name: 'Prompt Engineering', level: 85 },
                    { name: 'AI Integration', level: 90 },
                ],
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'DevOps',
                skills: [
                    { name: 'Docker', level: 85 },
                    { name: 'Git', level: 90 },
                    { name: 'CI/CD', level: 75 },
                    { name: 'AWS', level: 70 },
                    { name: 'Vercel', level: 85 },
                    { name: 'Linux', level: 80 },
                ],
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        ];

        await db.collection('skills').insertMany(skills);

        // Seed services
        const services = [
            {
                name: 'Full Stack Web Development',
                description: 'Complete web application development from frontend to backend with modern technologies',
                icon: 'Code',
                category: 'development',
                hourlyRate: 50,
                fixedPrice: 2500,
                features: [
                    'React.js / Next.js Frontend',
                    'Node.js / Express Backend',
                    'Database Design & Integration',
                    'API Development',
                    'Authentication System',
                    'Responsive Design',
                    'Performance Optimization',
                    'Deployment & Hosting'
                ],
                deliveryTime: '2-4 weeks',
                complexity: 'premium',
                popular: true,
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'AI Integration & Development',
                description: 'Integrate AI capabilities into your applications with OpenAI, LangChain, and custom AI solutions',
                icon: 'Bot',
                category: 'ai',
                hourlyRate: 75,
                fixedPrice: 3500,
                features: [
                    'OpenAI API Integration',
                    'Custom ChatBot Development',
                    'LLM Fine-tuning',
                    'Vector Database Setup',
                    'AI-Powered Features',
                    'Natural Language Processing',
                    'Machine Learning Models',
                    'AI Content Generation'
                ],
                deliveryTime: '2-3 weeks',
                complexity: 'premium',
                popular: true,
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'DevOps & Cloud Services',
                description: 'Complete DevOps setup with CI/CD, cloud deployment, and infrastructure management',
                icon: 'Cloud',
                category: 'devops',
                hourlyRate: 60,
                fixedPrice: 1800,
                features: [
                    'Docker Containerization',
                    'CI/CD Pipeline Setup',
                    'AWS/Azure Cloud Deployment',
                    'Server Configuration',
                    'Database Management',
                    'Monitoring & Logging',
                    'Security Implementation',
                    'Performance Optimization'
                ],
                deliveryTime: '1-2 weeks',
                complexity: 'standard',
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'N8N Workflow Automation',
                description: 'Automate your business processes with custom N8N workflows and integrations',
                icon: 'Zap',
                category: 'automation',
                hourlyRate: 45,
                fixedPrice: 1200,
                features: [
                    'Custom Workflow Design',
                    'API Integrations',
                    'Data Processing Automation',
                    'Email & Notification Systems',
                    'Database Synchronization',
                    'Third-party App Connections',
                    'Scheduled Tasks',
                    'Error Handling & Monitoring'
                ],
                deliveryTime: '1 week',
                complexity: 'standard',
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'E-commerce Development',
                description: 'Build powerful e-commerce platforms with payment integration and inventory management',
                icon: 'Globe',
                category: 'ecommerce',
                hourlyRate: 55,
                fixedPrice: 3000,
                features: [
                    'Custom E-commerce Platform',
                    'Payment Gateway Integration',
                    'Inventory Management',
                    'User Account System',
                    'Order Management',
                    'Admin Dashboard',
                    'Mobile Responsive',
                    'SEO Optimization'
                ],
                deliveryTime: '3-5 weeks',
                complexity: 'premium',
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'Database Design & Optimization',
                description: 'Design, implement, and optimize databases for maximum performance and scalability',
                icon: 'Database',
                category: 'database',
                hourlyRate: 40,
                fixedPrice: 800,
                features: [
                    'Database Schema Design',
                    'Query Optimization',
                    'Performance Tuning',
                    'Data Migration',
                    'Backup & Recovery Setup',
                    'Security Implementation',
                    'Monitoring Setup',
                    'Documentation'
                ],
                deliveryTime: '3-7 days',
                complexity: 'basic',
                enabled: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];

        await db.collection('services').insertMany(services);

        // Seed messages
        const messages = [
            {
                name: 'John Doe',
                email: 'john@example.com',
                subject: 'Project Inquiry',
                message: 'I\'m interested in discussing a potential AI project. Please contact me when you have a moment.',
                status: 'unread',
                priority: 'high',
                createdAt: new Date(),
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                subject: 'Collaboration Opportunity',
                message: 'I\'d like to discuss a potential collaboration on an e-commerce platform. Looking forward to hearing from you.',
                status: 'read',
                priority: 'medium',
                createdAt: new Date(Date.now() - 86400000), // 1 day ago
            },
            {
                name: 'Mike Johnson',
                email: 'mike@example.com',
                subject: 'Speaking Engagement',
                message: 'We would like to invite you to speak at our upcoming tech conference about AI integration in web applications.',
                status: 'replied',
                priority: 'medium',
                createdAt: new Date(Date.now() - 172800000), // 2 days ago
            }
        ];

        await db.collection('messages').insertMany(messages);

        console.log('Database seeded successfully');
    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await client.close();
    }
}

seedDatabase();