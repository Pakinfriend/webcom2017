import { MapPinIcon, StarIcon } from "@heroicons/react/24/solid";
import { StarIcon as StarIconOutline } from "@heroicons/react/24/outline";
import { Hotel } from "./HotelList";
import Link from "next/link";

export default function HotelCard({
  image,
  name,
  stars,
  location,
  type,
  amenities,
  reviewScore,
  reviewLabel,
  reviewCount,
  price,
  note,
}: Hotel) {
  return (
    <div className="flex rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <img src={image} alt={name} className="w-55 shrink-0 object-cover" />
      <div className="flex flex-1 p-5 gap-4">
        <div className="flex flex-col flex-1 gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#191C22]">{name}</h2>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) =>
                i < stars ? (
                  <StarIcon key={i} className="w-4 h-4 text-amber-400" />
                ) : (
                  <StarIconOutline key={i} className="w-4 h-4 text-gray-300" />
                ),
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 text-[13px] text-gray-800">
            <MapPinIcon className="w-4 h-4 shrink-0" />
            <span>
              {location} • {type}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {amenities.map((amenity) => (
              <span
                key={amenity}
                className="text-[12px] text-gray-800 bg-gray-200 rounded px-3 py-1"
              >
                {amenity}
              </span>
            ))}
          </div>
          <p className="text-[12px] text-gray-800 mt-auto">{note}</p>
        </div>
        <div className="flex flex-col items-end justify-between min-w-30">
          <div className="bg-[#EEF4FF] rounded-lg px-3 py-2 text-right">
            <p className="text-[13px] font-semibold text-[#185FA5]">
              {reviewScore} {reviewLabel}
            </p>
            <p className="text-[11px] text-[#378ADD] mt-0.5">
              {reviewCount.toLocaleString()} reviews
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-[22px] font-bold text-[#C0183A]">
                ${price}
              </span>
              <span className="text-[12px] text-gray-800">/night</span>
            </div>
            <Link
              href="/hotels/mockup"
              className="bg-[#C0183A] hover:bg-[#a01230] text-white text-[13px] font-medium px-5 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
