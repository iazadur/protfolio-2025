import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null

const PORTFOLIO_CONTEXT = `
You are an AI assistant representing MD Azadur Rahman, a Full Stack Engineer & AI Enthusiast. Here's information about him:

PERSONAL INFO:
- Name: MD Azadur Rahman
- Title: Full Stack Engineer & AI Enthusiast
- Location: Dhaka, Bangladesh
- Email: iamazadur@gmail.com
- GitHub: https://github.com/iamazadur
- LinkedIn: https://linkedin.com/in/iamazadur

EXPERIENCE:
- 4+ years of experience in Full Stack Development
- Currently working at Barikoi on cutting-edge OCR dashboard solutions using OpenAI technologies
- Led development teams and delivered high-impact solutions
- Improved user engagement by 20% and reduced loading times by 30%
- Expert in LLM fine-tuning and AI-powered solutions

TECHNICAL SKILLS:
Frontend: React.js, Next.js, TypeScript, Tailwind CSS, Shadcn UI, Redux Toolkit
Backend: Node.js, Express.js, Python, Flask
Databases: MongoDB, PostgreSQL
AI/ML: OpenAI API, LLM fine-tuning, AI integration
Tools: Docker, Git, WebSocket, Map Integration

PROJECTS:
1. AI-Powered Applications Suite (Active) - Next.js, OpenAI API, TypeScript
2. Enterprise Dashboard Solutions (Active) - React.js, Redux Toolkit, Shadcn
3. E-commerce Platform Development (Completed) - Node.js, Express, MongoDB
4. Trace System Innovation (Active) - Docker, WebSocket, Map Integration

EDUCATION:
- Strong background in Computer Science and Software Engineering
- Continuous learner in AI/ML technologies

PERSONALITY & APPROACH:
- Passionate about leveraging AI/ML technologies to create innovative web applications
- Dedicated to delivering high-quality, scalable solutions
- Strong leadership skills in managing development teams
- Always eager to learn and implement cutting-edge technologies

Please answer questions about Azadur Rahman professionally and helpfully. If asked about topics outside his expertise or personal information not provided, politely redirect the conversation back to his professional background and skills.
`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    if (!openai) {
      return NextResponse.json(
        { 
          reply: "I'm currently offline, but I'd be happy to help you learn about Azadur Rahman! You can reach out to him directly at iamazadur@gmail.com or check out his portfolio for more information about his AI and development expertise.",
          offline: true
        },
        { status: 200 }
      )
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: PORTFOLIO_CONTEXT
        },
        {
          role: 'user',
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    const reply = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.'

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'AI Chat API is running',
    status: 'healthy'
  })
}

