import { useState } from "react";
import { Star, Camera, ThumbsUp, ChevronDown } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  size: string;
  helpful: number;
  photos?: string[];
}

interface CustomerReviewsProps {
  productId: string;
  averageRating: number;
  totalReviews: number;
}

const MOCK_REVIEWS: Review[] = [
  { id: "r1", name: "Priya M.", rating: 5, date: "2 days ago", comment: "Absolutely gorgeous! The fabric quality is amazing and the embroidery is so detailed. Got so many compliments at my cousin's wedding.", size: "M", helpful: 24 },
  { id: "r2", name: "Rahul S.", rating: 4, date: "1 week ago", comment: "Great fit and quality. Color is exactly as shown. Delivery was fast too. Would recommend!", size: "L", helpful: 18 },
  { id: "r3", name: "Anita K.", rating: 5, date: "2 weeks ago", comment: "Perfect for festive occasions. The material is comfortable even in warm weather. Packaging was premium.", size: "S", helpful: 31 },
  { id: "r4", name: "Vikram P.", rating: 3, date: "3 weeks ago", comment: "Good product but sizing runs a bit large. I'd recommend ordering one size smaller. Quality is good though.", size: "XL", helpful: 12 },
  { id: "r5", name: "Sneha R.", rating: 5, date: "1 month ago", comment: "Second time buying from Shivam Kapad. Never disappoints! The craftsmanship is top-notch.", size: "M", helpful: 45 },
];

const CustomerReviews = ({ productId, averageRating, totalReviews }: CustomerReviewsProps) => {
  const [showAll, setShowAll] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [newName, setNewName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const displayReviews = showAll ? MOCK_REVIEWS : MOCK_REVIEWS.slice(0, 3);
  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: MOCK_REVIEWS.filter((r) => r.rating === star).length,
    pct: Math.round((MOCK_REVIEWS.filter((r) => r.rating === star).length / MOCK_REVIEWS.length) * 100),
  }));

  const handleSubmit = () => {
    if (!newRating || !newComment.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setNewRating(0);
      setNewComment("");
      setNewName("");
    }, 2000);
  };

  return (
    <section className="px-4 py-5 border-t">
      <h3 className="font-display text-base font-bold mb-4">Customer Reviews</h3>

      {/* Summary */}
      <div className="flex gap-5 mb-5">
        <div className="text-center">
          <p className="text-3xl font-bold">{averageRating}</p>
          <div className="flex gap-0.5 justify-center my-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={14} className={s <= Math.round(averageRating) ? "fill-gold text-gold" : "text-muted-foreground/30"} />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{totalReviews} reviews</p>
        </div>
        <div className="flex-1 space-y-1.5">
          {ratingBreakdown.map((r) => (
            <div key={r.star} className="flex items-center gap-2">
              <span className="text-xs w-3">{r.star}</span>
              <Star size={10} className="text-gold fill-gold" />
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${r.pct}%` }} />
              </div>
              <span className="text-xs text-muted-foreground w-6">{r.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full border border-primary text-primary rounded-xl py-2.5 text-sm font-semibold mb-4 flex items-center justify-center gap-2"
      >
        <Camera size={16} />
        Write a Review
      </button>

      {/* Review Form */}
      {showForm && (
        <div className="bg-muted rounded-xl p-4 mb-4 space-y-3">
          {submitted ? (
            <div className="text-center py-4">
              <p className="text-success font-semibold">✓ Review submitted!</p>
              <p className="text-xs text-muted-foreground mt-1">Thank you for your feedback</p>
            </div>
          ) : (
            <>
              <div>
                <p className="text-xs font-semibold mb-2">Your Rating</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      onMouseEnter={() => setHoverRating(s)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setNewRating(s)}
                    >
                      <Star size={24} className={s <= (hoverRating || newRating) ? "fill-gold text-gold" : "text-muted-foreground/30"} />
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                placeholder="Your name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm bg-background"
              />
              <textarea
                placeholder="Share your experience..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
                className="w-full border rounded-lg px-3 py-2 text-sm bg-background resize-none"
              />
              <button
                onClick={handleSubmit}
                disabled={!newRating || !newComment.trim()}
                className="w-full bg-primary text-primary-foreground py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40"
              >
                Submit Review
              </button>
            </>
          )}
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {displayReviews.map((review) => (
          <div key={review.id} className="border-b pb-4 last:border-0">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-[10px] text-muted-foreground">Size: {review.size} · {review.date}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={12} className={s <= review.rating ? "fill-gold text-gold" : "text-muted-foreground/30"} />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">{review.comment}</p>
            <button className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
              <ThumbsUp size={12} /> Helpful ({review.helpful})
            </button>
          </div>
        ))}
      </div>

      {MOCK_REVIEWS.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full text-center text-sm text-primary font-semibold mt-3 flex items-center justify-center gap-1"
        >
          {showAll ? "Show Less" : `View All ${MOCK_REVIEWS.length} Reviews`}
          <ChevronDown size={14} className={showAll ? "rotate-180" : ""} />
        </button>
      )}
    </section>
  );
};

export default CustomerReviews;
