import ReviewCard from './ReviewCard'

function ReviewList({ reviews }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 h-full">
      <h2 className="text-3xl font-bold text-white mb-6">Reviews</h2>
      
      {reviews.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💬</div>
          <p className="text-white/70 text-lg">No reviews yet</p>
          <p className="text-white/50 text-sm mt-2">Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReviewList
