import {
  AdjustmentsHorizontalIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

interface CheckboxGroupProps {
  title: string;
  options: string[];
}

const PROPERTY_TYPES = ["Hotels", "Resorts", "Apartments", "Villas"];
const FACILITIES = [
  "Free Wi-Fi",
  "Swimming Pool",
  "Fitness Center",
  "Spa",
  "Parking",
  "Pet Friendly",
];
const REVIEW_SCORES = ["Superb 9+", "Very Good 8+", "Good 7+"];
const NEIGHBORHOODS = ["Patong", "Karon", "Kata", "Kamala"];
const BED_TYPES = ["Single", "Double", "King"];

function Divider() {
  return <div className="my-4 border-t border-gray-100" />;
}

function CheckboxGroup({ title, options }: CheckboxGroupProps) {
  return (
    <div>
      <p className="text-[14px] font-semibold text-gray-700 mb-2">{title}</p>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <span className="text-[14px] font-normal text-gray-700 cursor-pointer">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function StarRating() {
  const stars = [5, 4];

  return (
    <div>
      <p className="text-[14px] font-semibold text-gray-700 mb-2">
        Star Rating
      </p>
      <div className="flex flex-col gap-2">
        {stars.map((count) => (
          <label key={count} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) =>
                i < count ? (
                  <StarIconSolid key={i} className="w-5 h-5 text-amber-400" />
                ) : (
                  <StarIcon key={i} className="w-5 h-5 text-gray-300" />
                ),
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

function PriceRange() {
  return (
    <div>
      <p className="text-[14px] font-semibold text-gray-700 mb-2">
        Price Range
      </p>
      <div className="flex justify-between text-[12px] text-[#424753] mb-1 font-medium">
        <span>$0</span>
        <span>$1000+</span>
      </div>
      <input
        type="range"
        min={0}
        max={1000}
        defaultValue={1000}
        className="w-full accent-primary cursor-pointer"
      />
    </div>
  );
}

export default function HotelFilters() {
  return (
    <div className="p-4 bg-white shadow rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <AdjustmentsHorizontalIcon className="w-5 h-5 text-primary" />
        <span className="text-[18px] font-normal text-gray-700">Filters</span>
      </div>

      <PriceRange />
      <Divider />
      <CheckboxGroup title="Property Type" options={PROPERTY_TYPES} />
      <Divider />
      <StarRating />
      <Divider />
      <CheckboxGroup title="Facilities" options={FACILITIES} />
      <Divider />
      <CheckboxGroup title="Review Score" options={REVIEW_SCORES} />
      <Divider />
      <CheckboxGroup title="Neighborhood" options={NEIGHBORHOODS} />
      <Divider />
      <CheckboxGroup title="Bed Type" options={BED_TYPES} />
    </div>
  );
}
