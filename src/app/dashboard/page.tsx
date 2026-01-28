'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { mockReviews, businessStats, type Review } from '@/lib/mock-data'

type ToneType = 'professional' | 'warm' | 'casual'
type LengthType = 'short' | 'medium' | 'long'

export default function DashboardPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews)
  const [filter, setFilter] = useState<'all' | 'unanswered' | 'negative'>('all')
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [generatedReply, setGeneratedReply] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [tone, setTone] = useState<ToneType>('warm')
  const [length, setLength] = useState<LengthType>('medium')
  const [showSettings, setShowSettings] = useState(false)
  const [businessName, setBusinessName] = useState('Mitt Företag')

  useEffect(() => {
    const stored = localStorage.getItem('svarify_business')
    if (stored) setBusinessName(stored)
  }, [])

  const filteredReviews = reviews.filter((review) => {
    if (filter === 'unanswered') return !review.replied
    if (filter === 'negative') return review.rating <= 2
    return true
  })

  const generateReply = async (review: Review) => {
    setSelectedReview(review)
    setIsGenerating(true)
    setGeneratedReply('')

    try {
      const response = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          review: review.text,
          rating: review.rating,
          authorName: review.author,
          businessName,
          tone,
          length,
        }),
      })

      const data = await response.json()
      setGeneratedReply(data.reply)
    } catch {
      setGeneratedReply('Kunde inte generera svar. Försök igen.')
    } finally {
      setIsGenerating(false)
    }
  }

  const approveReply = () => {
    if (!selectedReview) return

    setReviews((prev) =>
      prev.map((r) =>
        r.id === selectedReview.id
          ? { ...r, replied: true, reply: generatedReply, replyDate: new Date().toISOString().split('T')[0] }
          : r
      )
    )
    setSelectedReview(null)
    setGeneratedReply('')
  }

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= rating ? 'text-yellow-400' : 'text-gray-300'}
        >
          ★
        </span>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            Svarify
          </Link>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="text-gray-600 hover:text-gray-900"
            >
              ⚙️ Inställningar
            </button>
            <span className="text-gray-600">{businessName}</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Settings Modal */}
        {showSettings && (
          <div className="mb-6 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              AI-inställningar
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Företagsnamn
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value)
                    localStorage.setItem('svarify_business', e.target.value)
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ton
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as ToneType)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="professional">Professionell</option>
                  <option value="warm">Varm & personlig</option>
                  <option value="casual">Casual</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Längd
                </label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value as LengthType)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="short">Kort (2 meningar)</option>
                  <option value="medium">Medium (4-5 meningar)</option>
                  <option value="long">Utförligt</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Totala recensioner', value: businessStats.totalReviews },
            { label: 'Genomsnittligt betyg', value: `${businessStats.averageRating} ★` },
            { label: 'Svarsfrekvens', value: `${businessStats.responseRate}%` },
            { label: 'Snitt svarstid', value: businessStats.avgResponseTime },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-6">
          {[
            { key: 'all', label: 'Alla' },
            { key: 'unanswered', label: `Obesvarade (${reviews.filter(r => !r.replied).length})` },
            { key: 'negative', label: `Negativa (${reviews.filter(r => r.rating <= 2).length})` },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === f.key
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-medium">
                    {review.author[0]}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{review.author}</div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <StarRating rating={review.rating} />
                      <span>•</span>
                      <span>{review.date}</span>
                      <span>•</span>
                      <span className={review.source === 'google' ? 'text-blue-600' : 'text-blue-800'}>
                        {review.source === 'google' ? '🔍 Google' : '📘 Facebook'}
                      </span>
                    </div>
                  </div>
                </div>
                {review.replied ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    ✓ Besvarad
                  </span>
                ) : (
                  <button
                    onClick={() => generateReply(review)}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
                  >
                    🤖 Generera svar
                  </button>
                )}
              </div>

              <p className="text-gray-700 mb-4">{review.text}</p>

              {review.replied && review.reply && (
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-600">
                  <div className="text-sm text-gray-500 mb-1">Ditt svar • {review.replyDate}</div>
                  <p className="text-gray-700">{review.reply}</p>
                </div>
              )}

              {/* Reply Generation UI */}
              {selectedReview?.id === review.id && (
                <div className="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                  <div className="text-sm font-medium text-indigo-700 mb-2">
                    {isGenerating ? '🤖 Genererar svar...' : '✨ Föreslaget svar'}
                  </div>
                  {isGenerating ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                      <span className="text-gray-600">AI tänker...</span>
                    </div>
                  ) : (
                    <>
                      <textarea
                        value={generatedReply}
                        onChange={(e) => setGeneratedReply(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px]"
                      />
                      <div className="flex space-x-2 mt-3">
                        <button
                          onClick={approveReply}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          ✓ Godkänn & posta
                        </button>
                        <button
                          onClick={() => generateReply(review)}
                          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                        >
                          🔄 Generera nytt
                        </button>
                        <button
                          onClick={() => {
                            setSelectedReview(null)
                            setGeneratedReply('')
                          }}
                          className="px-4 py-2 text-gray-500 hover:text-gray-700 transition"
                        >
                          Avbryt
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Inga recensioner att visa med aktuellt filter.
          </div>
        )}
      </div>
    </div>
  )
}
