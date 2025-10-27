import { NextRequest, NextResponse } from 'next/server'
import { analyzeReading } from '@/lib/ai-analysis'
import * as storage from '@/lib/storage'

// POST /api/readings - Create a new reading
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { student_id, book_id, timestamp, text, metadata } = body

    // Validate required fields
    if (!student_id || !book_id || !timestamp || !text) {
      return NextResponse.json(
        { error: 'Missing required fields: student_id, book_id, timestamp, text' },
        { status: 400 }
      )
    }

    // Generate AI analysis
    const analysis = await analyzeReading(text, student_id)

    // Create reading with AI analysis
    const reading = await storage.createReading({
      student_id,
      book_id,
      timestamp,
      text,
      metadata: metadata || null,
      fluency_score: analysis.fluency_score,
      complexity_fit: analysis.complexity_fit,
      feedback: analysis.feedback,
    })

    return NextResponse.json(reading, { status: 201 })
  } catch (error) {
    console.error('Error creating reading:', error)
    return NextResponse.json(
      { error: 'Failed to create reading' },
      { status: 500 }
    )
  }
}

// GET /api/readings - Get readings with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('student_id')
    const bookId = searchParams.get('book_id')
    const limit = parseInt(searchParams.get('limit') || '100')
    const offset = parseInt(searchParams.get('offset') || '0')

    let readings: any[] = []

    if (studentId) {
      readings = await storage.getReadingsByStudent(studentId)
    } else if (bookId) {
      readings = await storage.getReadingsByBook(bookId)
    } else {
      readings = await storage.getAllReadings()
    }

    // Ordenar por timestamp desc
    readings.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    const total = readings.length
    const paginated = readings.slice(offset, offset + limit)

    return NextResponse.json({
      readings: paginated,
      total,
      limit,
      offset,
    })
  } catch (error) {
    console.error('Error fetching readings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch readings' },
      { status: 500 }
    )
  }
}
