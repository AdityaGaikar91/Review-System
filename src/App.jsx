import { useState, useEffect } from 'react'
import ReviewForm from './components/ReviewForm'
import ReviewList from './components/ReviewList'

function App() {
  const [reviews, setReviews] = useState([])

  // Load reviews from localStorage on mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews')
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews))
      } catch (error) {
        console.error('Error loading reviews:', error)
      }
    }
  }, [])

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    if (reviews.length > 0) {
      localStorage.setItem('reviews', JSON.stringify(reviews))
    }
  }, [reviews])

  const handleAddReview = (newReview) => {
    const reviewWithId = {
      ...newReview,
      id: Date.now(),
      timestamp: new Date().toISOString()
    }
    setReviews([reviewWithId, ...reviews])
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-lg">
            Review System
          </h1>
          <p className="text-white/90 text-lg">
            Share your thoughts and read what others have to say
          </p>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Review Form */}
          <div className="animate-slide-up">
            <ReviewForm onAddReview={handleAddReview} />
          </div>

          {/* Right Side - Reviews List */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <ReviewList reviews={reviews} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
