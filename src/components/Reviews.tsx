import { StarIcon as StarSolid } from "@heroicons/react/24/solid";
import { StarIcon as StarOutline } from "@heroicons/react/24/outline";

const reviews = [
  {
    name: "Sophia Martinez",
    country: "United Kingdom",
    initials: "SM",
    date: "May 12, 2024",
    text: "An absolute paradise. The views from the Presidential Suite are unmatched. The service was impeccable from start to finish.",
    rating: 5,
    color: "#D7E2FF",
  },
  {
    name: "James Wilson",
    country: "United States",
    initials: "JW",
    date: "Apr 28, 2024",
    text: "Excellent facilities and great breakfast selection. The private beach is beautiful, though the city center is a bit of a walk.",
    rating: 4,
    color: "#FFD9DD",
  },
  {
    name: "Anna Kowalski",
    country: "Germany",
    initials: "AK",
    date: "Apr 15, 2024",
    text: "The spa treatments were heavenly. Truly a five-star experience. We will definitely be coming back next summer.",
    rating: 5,
    color: "#FFDCBD",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) =>
        i < count ? (
          <StarSolid key={i} className="w-4 h-4 text-yellow-400" />
        ) : (
          <StarOutline key={i} className="w-4 h-4 text-gray-300" />
        ),
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="border-2 border-gray-100 rounded-2xl p-6 flex flex-col justify-between">
      <div className="space-y-4">
        {/* top */}
        <div className="flex justify-between items-center">
          <Stars count={review.rating} />
          <span className="text-[16px] text-[#424753]">{review.date}</span>
        </div>

        {/* text */}
        <p className="text-[#191C22] text-[16px] leading-relaxed italic">
          "{review.text}"
        </p>
      </div>

      {/* user */}
      <div className="flex items-center gap-3 mt-6">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-gray-700"
          style={{ backgroundColor: review.color }}
        >
          {review.initials}
        </div>

        <div>
          <p className="text-sm font-medium text-gray-800">{review.name}</p>
          <p className="text-xs text-gray-500">{review.country}</p>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <div className="max-w-6xl mx-auto py-10">
      {/* header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[16px] font-normal text-[#191C22]">
          Guest Reviews
        </h2>
        <button className="text-primary text-[16px] font-semibold hover:underline">
          Read all 1,248 reviews
        </button>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <ReviewCard key={index} review={review} />
        ))}
      </div>
    </div>
  );
}
