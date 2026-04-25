import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import HotelCard from "./HotelCard";
import clsx from "clsx";

export interface Hotel {
  id: number;
  image: string;
  name: string;
  stars: number;
  location: string;
  type: string;
  amenities: string[];
  reviewScore: number;
  reviewLabel: string;
  reviewCount: number;
  price: number;
  note: string;
}

export const hotels: Hotel[] = [
  {
    id: 1,
    image: "/hotel_image/hotel1.png",
    name: "The Azure Serenity Resort",
    stars: 5,
    location: "Ubud, Bail",
    type: "2.5 km from center",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast"],
    reviewScore: 8.9,
    reviewLabel: "Excellent",
    reviewCount: 1240,
    price: 284,
    note: "Only 2 rooms left at this price!",
  },
  {
    id: 2,
    image: "/hotel_image/hotel2.png",
    name: "Lumina Beach Villas",
    stars: 4,
    location: "Seminyak, Bali",
    type: "Beachfront",
    amenities: ["Private Beach", "Spa"],
    reviewScore: 9.2,
    reviewLabel: "Exceptional",
    reviewCount: 856,
    price: 415,
    note: "Free cancellation before Oct 10",
  },
  {
    id: 3,
    image: "/hotel_image/hotel3.png",
    name: "The Palms Sanctuary",
    stars: 4,
    location: "Nusa Dua, Bali",
    type: "0.8 km from beach",
    amenities: ["Airport Shuttle", "Gym"],
    reviewScore: 8.4,
    reviewLabel: "Great",
    reviewCount: 2102,
    price: 189,
    note: "Breakfast + Dinner deal available",
  },
];

export default function HotelList() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-lg text-gray-800">245 properties in Bali</span>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Sort by:</span>
          <button className="flex items-center gap-1 font-medium text-primary">
            Recommended
            <ChevronDownIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} {...hotel} />
      ))}
      <div className="flex items-center justify-center gap-2 py-2">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-[#424753]">
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            className={clsx(
              "w-9 h-9 flex items-center justify-center rounded-lg",
              page === 1
                ? "bg-primary text-white font-medium"
                : "border border-gray-200 text-[#424753]",
            )}
          >
            {page}
          </button>
        ))}
        <span className="w-9 h-9 flex items-center justify-center text-[#424753]">
          ...
        </span>
        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-[#424753]">
          12
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-[#424753]">
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
