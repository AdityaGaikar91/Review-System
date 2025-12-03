import { useState } from 'react'

function ReviewForm({ onAddReview }) {
  const [formData, setFormData] = useState({
    username: '',
    comment: '',
    rating: 0
  })

  const [hoveredRating, setHoveredRating] = useState(0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRatingClick = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.username.trim() || !formData.comment.trim() || formData.rating === 0) {
      alert('Please fill in all fields and select a rating')
      return
    }

    onAddReview(formData)
    
    // Reset form
    setFormData({
      username: '',
      comment: '',
      rating: 0
    })
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
      <h2 className="text-3xl font-bold text-white mb-6">Submit a Review</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Username Input */}
        <div>
          <label htmlFor="username" className="block text-white font-semibold mb-2">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
          />
        </div>

        {/* Comment Textarea */}
        <div>
          <label htmlFor="comment" className="block text-white font-semibold mb-2">
            Comment
          </label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Share your thoughts..."
            rows="5"
            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 resize-none"
          />
        </div>

        {/* Rating Input */}
        <div>
          <label className="block text-white font-semibold mb-3">
            Rating
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingClick(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="text-4xl transition-all duration-200 transform hover:scale-110 focus:outline-none"
              >
                <span className={`${
                  star <= (hoveredRating || formData.rating)
                    ? 'text-yellow-400 drop-shadow-lg'
                    : 'text-white/30'
                }`}>
                  ★
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          Submit Review
        </button>
      </form>
    </div>
  )
}

export default ReviewForm
