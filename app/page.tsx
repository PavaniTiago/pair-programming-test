'use client'

import { useState, useEffect } from 'react'

interface Reading {
  id: string
  student_id: string
  book_id: string
  timestamp: string
  text: string
  fluency_score: number
  complexity_fit: string
  feedback: string
  metadata?: any
}

export default function Home() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    student_id: '',
    book_id: '',
    timestamp: new Date().toISOString().slice(0, 16),
    text: '',
    metadata: JSON.stringify({ classroom: '' }),
  })

  const fetchReadings = async () => {
    try {
      const response = await fetch('/api/readings')
      const data = await response.json()
      setReadings(data.readings || [])
    } catch (error) {
      console.error('Error fetching readings:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReadings()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const metadata = JSON.parse(formData.metadata || '{}')
      const response = await fetch('/api/readings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: formData.student_id,
          book_id: formData.book_id,
          timestamp: new Date(formData.timestamp).toISOString(),
          text: formData.text,
          metadata,
        }),
      })

      if (response.ok) {
        // Reset form
        setFormData({
          student_id: '',
          book_id: '',
          timestamp: new Date().toISOString().slice(0, 16),
          text: '',
          metadata: JSON.stringify({ classroom: '' }),
        })
        // Refresh readings
        fetchReadings()
      } else {
        alert('Error creating reading')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Error creating reading')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR')
  }

  const getComplexityColor = (fit: string) => {
    switch (fit) {
      case 'acima':
        return 'text-green-800 bg-green-100 border-green-300'
      case 'adequado':
        return 'text-blue-800 bg-blue-100 border-blue-300'
      case 'abaixo':
        return 'text-orange-800 bg-orange-100 border-orange-300'
      default:
        return 'text-gray-800 bg-gray-100 border-gray-300'
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 pb-6 border-b-4 border-blue-500">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            📚 Sistema de Análise de Leituras
          </h1>
          <p className="text-gray-600 text-lg">
            Análise inteligente de leituras com IA
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-8 mb-8 border-2 border-blue-200">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b-2 border-blue-500 pb-3">
            ➕ Adicionar Nova Leitura
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  👤 ID do Aluno
                </label>
                <input
                  type="text"
                  required
                  value={formData.student_id}
                  onChange={(e) =>
                    setFormData({ ...formData, student_id: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 font-medium"
                  placeholder="Ex: abc123"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  📖 ID do Livro
                </label>
                <input
                  type="text"
                  required
                  value={formData.book_id}
                  onChange={(e) =>
                    setFormData({ ...formData, book_id: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 font-medium"
                  placeholder="Ex: xyz789"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                📝 Texto da Leitura
              </label>
              <textarea
                required
                rows={4}
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                placeholder="Digite a transcrição da leitura do aluno..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  📅 Data e Hora
                </label>
                <input
                  type="datetime-local"
                  required
                  value={formData.timestamp}
                  onChange={(e) =>
                    setFormData({ ...formData, timestamp: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  🏫 Sala de Aula
                </label>
                <input
                  type="text"
                  onChange={(e) => {
                    const metadata = { classroom: e.target.value }
                    setFormData({
                      ...formData,
                      metadata: JSON.stringify(metadata),
                    })
                  }}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 font-medium"
                  placeholder="Ex: 5A"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:from-blue-300 disabled:to-blue-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
            >
              {submitting ? '⏳ Enviando...' : '✅ Adicionar Leitura'}
            </button>
          </form>
        </div>

        {/* Readings List */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gray-200">
          <div className="mb-6 pb-4 border-b-2 border-gray-300">
            <h2 className="text-3xl font-bold text-gray-900">
              📊 Leituras Registradas
            </h2>
            <div className="mt-2 text-lg font-semibold text-blue-600">
              Total: {readings.length} {readings.length === 1 ? 'leitura' : 'leituras'}
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8 text-zinc-500">Carregando...</div>
          ) : readings.length === 0 ? (
            <div className="text-center py-8 text-zinc-500">
              Nenhuma leitura registrada ainda.
            </div>
          ) : (
            <div className="space-y-6">
              {readings.map((reading) => (
                <div
                  key={reading.id}
                  className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-lg hover:border-blue-300 transition-all bg-white"
                >
                  <div className="flex justify-between items-start mb-4 pb-3 border-b border-gray-200">
                    <div>
                      <span className="font-bold text-gray-900 text-lg">
                        Aluno: {reading.student_id}
                      </span>
                      <span className="text-gray-500 mx-2">·</span>
                      <span className="text-gray-700 font-medium">Livro: {reading.book_id}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-600">
                      {formatDate(reading.timestamp)}
                    </div>
                  </div>

                  <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-gray-800 font-medium italic">
                      "{reading.text}"
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                      <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-2">
                        Fluência
                      </div>
                      <div className="text-3xl font-bold text-blue-700">
                        {(reading.fluency_score * 100).toFixed(0)}%
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                      <div className="text-xs font-semibold text-purple-700 uppercase tracking-wide mb-2">
                        Complexidade
                      </div>
                      <span
                        className={`inline-block px-4 py-2 rounded-full text-sm font-bold border-2 ${getComplexityColor(
                          reading.complexity_fit
                        )}`}
                      >
                        {reading.complexity_fit}
                      </span>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                      <div className="text-xs font-semibold text-indigo-700 uppercase tracking-wide mb-2">
                        Feedback da IA
                      </div>
                      <div className="text-sm text-gray-800 leading-relaxed">
                        {reading.feedback}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
