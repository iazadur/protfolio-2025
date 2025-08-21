db = db.getSiblingDB('portfolio');

// Create collections
db.createCollection('profiles');
db.createCollection('projects');
db.createCollection('experiences');
db.createCollection('skills');
db.createCollection('messages');
db.createCollection('contacts');

// Seed profile data
db.profiles.insertOne({
  _id: ObjectId(),
  name: "MD Azadur Rahman",
  title: "Full Stack Engineer & AI Enthusiast",
  bio: "Dedicated Full Stack Developer with 4+ years of experience specializing in modern web applications and AI integration. Expert in React.js, Next.js, and Node.js ecosystems with proven expertise in LLM fine-tuning and AI-powered solutions.",
  email: "iamazadur@gmail.com",
  location: "Dhaka, Bangladesh",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  social: {
    github: "https://github.com/azadur",
    linkedin: "https://linkedin.com/in/azadur",
    twitter: "https://twitter.com/azadur"
  },
  createdAt: new Date(),
  updatedAt: new Date()
});

// Seed projects data
db.projects.insertMany([
  {
    _id: ObjectId(),
    title: "AI-Powered Applications Suite",
    description: "A comprehensive suite of AI-powered applications including chatbots, image recognition, and natural language processing tools.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
    status: "Active",
    tech: ["Next.js", "OpenAI API", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/azadur/ai-suite",
    live: "https://ai-suite.vercel.app",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    title: "Enterprise Dashboard Solutions",
    description: "Modern enterprise dashboard with real-time analytics, user management, and customizable widgets.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    status: "Active",
    tech: ["React.js", "Redux Toolkit", "Shadcn", "Node.js"],
    github: "https://github.com/azadur/enterprise-dashboard",
    live: "https://dashboard-demo.vercel.app",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    title: "E-commerce Platform Development",
    description: "Full-stack e-commerce platform with payment integration, inventory management, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    status: "Completed",
    tech: ["Node.js", "Express", "MongoDB", "React"],
    github: "https://github.com/azadur/ecommerce-platform",
    live: "https://ecommerce-demo.vercel.app",
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    title: "Trace System Innovation",
    description: "Advanced tracking system with real-time location updates, route optimization, and analytics dashboard.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    status: "Active",
    tech: ["Docker", "WebSocket", "Map Integration", "Python"],
    github: "https://github.com/azadur/trace-system",
    live: "https://trace-system.vercel.app",
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Seed experiences data
db.experiences.insertMany([
  {
    _id: ObjectId(),
    title: "AI Engineer & Full Stack Developer",
    company: "Barikoi",
    period: "December 2023 – Present",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    description: "Leading AI integration initiatives and developing cutting-edge OCR dashboard solutions using OpenAI face detection APIs.",
    achievements: [
      "AI/ML technology adoption",
      "OCR solutions with 95% accuracy",
      "Technical documentation"
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    title: "Software Engineer",
    company: "Previous Company",
    period: "January 2023 – November 2023",
    location: "Remote",
    type: "Full-time",
    description: "Developed web applications using modern technologies and best practices.",
    achievements: [
      "Web app development",
      "API integration",
      "Performance optimization"
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Seed skills data
db.skills.insertMany([
  {
    _id: ObjectId(),
    name: "React.js",
    category: "Frontend",
    level: 95,
    icon: "react",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Next.js",
    category: "Frontend",
    level: 90,
    icon: "nextjs",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Node.js",
    category: "Backend",
    level: 88,
    icon: "nodejs",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "TypeScript",
    category: "Language",
    level: 85,
    icon: "typescript",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "MongoDB",
    category: "Database",
    level: 80,
    icon: "mongodb",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Python",
    category: "Language",
    level: 75,
    icon: "python",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Docker",
    category: "DevOps",
    level: 70,
    icon: "docker",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Seed sample messages
db.messages.insertMany([
  {
    _id: ObjectId(),
    name: "John Doe",
    email: "john@example.com",
    message: "Hi Azad, I really liked your AI projects. Would love to discuss a potential collaboration.",
    time: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: "unread",
    priority: "high",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Sarah Wilson",
    email: "sarah@techcorp.com",
    message: "Your portfolio is impressive! We have an AI project that might interest you.",
    time: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    status: "read",
    priority: "medium",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Mike Johnson",
    email: "mike@startup.io",
    message: "Great work on the LLM integration. Looking for someone with your expertise.",
    time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: "read",
    priority: "high",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

print("Database initialized successfully!");
