import { readFile, writeFile } from 'fs/promises'
import { join } from 'path'

export interface Reading {
  id: string
  student_id: string
  book_id: string
  timestamp: string
  text: string
  metadata?: any
  fluency_score?: number
  complexity_fit?: string
  feedback?: string
  created_at: string
  updated_at: string
}

const DATA_FILE = join(process.cwd(), 'data', 'readings.json')

// Garante que o arquivo existe
async function ensureDataFile() {
  const { existsSync, mkdirSync } = await import('fs')
  const dir = join(process.cwd(), 'data')
  
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  
  if (!existsSync(DATA_FILE)) {
    await writeFile(DATA_FILE, JSON.stringify([], null, 2), 'utf-8')
  }
}

export async function getAllReadings(): Promise<Reading[]> {
  await ensureDataFile()
  try {
    const data = await readFile(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export async function getReadingsByStudent(studentId: string): Promise<Reading[]> {
  const readings = await getAllReadings()
  return readings.filter(r => r.student_id === studentId)
}

export async function getReadingsByBook(bookId: string): Promise<Reading[]> {
  const readings = await getAllReadings()
  return readings.filter(r => r.book_id === bookId)
}

export async function createReading(data: {
  student_id: string
  book_id: string
  timestamp: string
  text: string
  metadata?: any
  fluency_score?: number
  complexity_fit?: string
  feedback?: string
}): Promise<Reading> {
  await ensureDataFile()
  
  const readings = await getAllReadings()
  const now = new Date().toISOString()
  
  const reading: Reading = {
    id: `reading_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    ...data,
    created_at: now,
    updated_at: now,
  }
  
  readings.push(reading)
  await writeFile(DATA_FILE, JSON.stringify(readings, null, 2), 'utf-8')
  
  return reading
}
