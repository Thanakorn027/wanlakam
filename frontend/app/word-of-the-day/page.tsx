'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import Feedback from '@/components/Feedback'
import styles from '@/styles/word-of-the-day.module.css'

interface Word {
  id: string
  word: string
  definition: string
  example: string
}

interface ValidationResponse {
  score: number
  level: string
  suggestion: string
  corrected_sentence: string
}

export default function WordOfTheDayPage() {
  const [word, setWord] = useState<Word | null>(null)
  const [sentence, setSentence] = useState('')
  const [feedback, setFeedback] = useState<ValidationResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  useEffect(() => {
    fetchWord()
  }, [])

  const fetchWord = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:8000/api/word')
      setWord(response.data)
      setSentence('')
      setFeedback(null)
      setShowFeedback(false)
    } catch (error) {
      console.error('Error fetching word:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sentence.trim() || !word) return

    try {
      setSubmitting(true)
      const response = await axios.post('http://localhost:8000/api/validate-sentence', {
        word: word.word,
        sentence: sentence,
      })
      setFeedback(response.data)
      setShowFeedback(true)
    } catch (error) {
      console.error('Error validating sentence:', error)
      setFeedback({
        score: 0,
        level: 'Error',
        suggestion: 'An error occurred while validating your sentence.',
        corrected_sentence: sentence,
      })
      setShowFeedback(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className={styles.container}><p>Loading word...</p></div>
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>📝 Word of the Day</h1>
        <p>Practice creating sentences with today's word</p>
      </div>

      {word && (
        <div className={styles.content}>
          <div className={styles.wordCard}>
            <div className={styles.wordDisplay}>
              <h2>{word.word}</h2>
              <p className={styles.definition}>{word.definition}</p>
              <p className={styles.example}>
                <strong>Example:</strong> {word.example}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="sentence">Create a sentence using this word:</label>
              <textarea
                id="sentence"
                value={sentence}
                onChange={(e) => setSentence(e.target.value)}
                placeholder="Type your sentence here..."
                rows={4}
                disabled={submitting}
              />
            </div>

            <button
              type="submit"
              disabled={!sentence.trim() || submitting}
              className={styles.submitButton}
            >
              {submitting ? 'Checking...' : 'Check Sentence'}
            </button>
          </form>

          {showFeedback && feedback && (
            <Feedback feedback={feedback} />
          )}

          <button onClick={fetchWord} className={styles.nextButton}>
            Get Another Word
          </button>
        </div>
      )}
    </div>
  )
}
