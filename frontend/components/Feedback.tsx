'use client'

interface FeedbackProps {
  feedback: {
    score: number
    level: string
    suggestion: string
    corrected_sentence: string
  }
}

const Feedback = ({ feedback }: FeedbackProps) => {
  const scorePercentage = (feedback.score / 10) * 100
  const scoreColor = feedback.score >= 7 ? '#4CAF50' : feedback.score >= 5 ? '#ff9800' : '#f44336'

  return (
    <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginTop: '2rem' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#2c3e50', marginBottom: '1.5rem' }}>AI Feedback</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', background: `linear-gradient(135deg, ${scoreColor} 0%, ${scoreColor}dd 100%)` }}>
            <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>{feedback.score.toFixed(1)}</span>
            <span style={{ fontSize: '1rem', opacity: 0.8 }}>/10</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '1.3rem', fontWeight: 600, color: '#2c3e50', marginBottom: '0.75rem' }}>{feedback.level}</p>
            <div style={{ height: '8px', background: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, #4CAF50 0%, #45a049 100%)', borderRadius: '4px', transition: 'width 0.5s ease', width: `${scorePercentage}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#f0f8ff', borderLeft: '4px solid #3498db', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <h4 style={{ fontSize: '1.1rem', color: '#2c3e50', marginBottom: '0.5rem' }}>💡 Suggestion</h4>
        <p style={{ color: '#555', lineHeight: 1.6 }}>{feedback.suggestion}</p>
      </div>

      <div style={{ background: '#f0f9f0', borderLeft: '4px solid #4CAF50', padding: '1.5rem', borderRadius: '8px' }}>
        <h4 style={{ fontSize: '1.1rem', color: '#2c3e50', marginBottom: '0.5rem' }}>✏️ Corrected Sentence</h4>
        <p style={{ color: '#555', lineHeight: 1.6, fontStyle: 'italic' }}>{feedback.corrected_sentence}</p>
      </div>
    </div>
  )
}

export default Feedback
