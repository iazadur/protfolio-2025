const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const experiences = [
  {
    title: 'AI Engineer & Full Stack Developer',
    company: 'Barikoi',
    location: 'On-site, Dhaka',
    period: 'December 2023 – Present',
    type: 'full-time',
    description: 'Leading AI integration initiatives and developing cutting-edge OCR dashboard solutions using OpenAI face detection APIs. Architecting intelligent web applications with advanced AI capabilities.',
    achievements: [
      'Implementing cutting-edge AI technologies for business automation',
      'Developing OCR solutions with 95% accuracy using OpenAI APIs',
      'Leading AI/ML technology adoption and integration',
      'Creating comprehensive technical documentation for AI systems'
    ],
    technologies: ['OpenAI API', 'React.js', 'Next.js', 'TypeScript', 'AI/ML', 'OCR', 'LLM Integration'],
    startDate: new Date('2023-12-01'),
    endDate: null,
    current: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Freelance Full Stack Developer',
    company: 'Fiverr & Upwork',
    location: 'Remote',
    period: 'July 2022 – Present',
    type: 'freelance',
    description: 'Completed 100+ projects including JobMQ, Employee Management systems. Maintained excellent client relationships with high ratings and repeat business.',
    achievements: [
      'Completed 100+ successful projects',
      'Maintained high client satisfaction ratings',
      'Collaborated with clients across various industries',
      'Demonstrated strong technical communication skills'
    ],
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js', 'TypeScript'],
    startDate: new Date('2022-07-01'),
    endDate: null,
    current: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Front-End React.js Developer',
    company: 'Enov Technologies',
    location: 'Remote',
    period: 'September 2022 – December 2023',
    type: 'full-time',
    description: 'Managed and mentored a team of 5 developers. Achieved 30% reduction in loading times through Redux optimization and 20% increase in user engagement.',
    achievements: [
      'Led and mentored a team of 5 developers',
      'Achieved 30% reduction in loading times',
      '20% increase in user engagement',
      'Spearheaded Next.js applications development'
    ],
    technologies: ['React.js', 'Next.js', 'Redux Toolkit', 'TypeScript', 'Team Leadership'],
    startDate: new Date('2022-09-01'),
    endDate: new Date('2023-12-01'),
    current: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Front-End Developer',
    company: 'Wavebox',
    location: 'On-site, Dhaka',
    period: 'November 2021 – August 2022',
    type: 'full-time',
    description: 'Led a team of 3 developers in web application development. Achieved 40% improvement in page load times and 15% increase in user satisfaction.',
    achievements: [
      'Led a team of 3 developers',
      '40% improvement in page load times',
      '15% increase in user satisfaction',
      'Successful API integration with cross-browser compatibility'
    ],
    technologies: ['React.js', 'JavaScript', 'REST API', 'Team Management', 'UX/UI'],
    startDate: new Date('2021-11-01'),
    endDate: new Date('2022-08-01'),
    current: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Software Developer (Internship)',
    company: 'Charles Technology Africa Ltd',
    location: 'Remote',
    period: 'August 2021 – October 2021',
    type: 'contract',
    description: 'Gained foundational experience in full-stack development. Contributed to successful project delivery through testing and development.',
    achievements: [
      'Gained foundational full-stack development experience',
      'Contributed to successful project delivery',
      'Learned industry best practices',
      'Participated in testing and development processes'
    ],
    technologies: ['JavaScript', 'React.js', 'Node.js', 'Testing', 'Full-stack Development'],
    startDate: new Date('2021-08-01'),
    endDate: new Date('2021-10-01'),
    current: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

async function seedExperiences() {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    
    const db = client.db('portfolio');
    const collection = db.collection('experiences');
    
    // Clear existing data
    await collection.deleteMany({});
    
    // Insert new data
    const result = await collection.insertMany(experiences);
    
    console.log(`✅ Successfully seeded ${result.insertedCount} experiences`);
    
    // Display the inserted experiences
    const insertedExperiences = await collection.find({}).toArray();
    console.log('\n📋 Inserted experiences:');
    insertedExperiences.forEach((exp, index) => {
      console.log(`${index + 1}. ${exp.title} at ${exp.company}`);
    });
    
    await client.close();
  } catch (error) {
    console.error('❌ Error seeding experiences:', error);
  }
}

seedExperiences();
