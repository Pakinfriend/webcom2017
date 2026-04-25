import {
  MapPinIcon,
  CalendarDaysIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

interface SearchBarProps {
  destination?: string;
  dates?: string;
  travelers?: string;
  onSearch?: () => void;
}

interface FieldProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function SearchField({ icon, label, value }: FieldProps) {
  return (
    <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 hover:border-blue-400 transition-colors cursor-pointer bg-[#ECEDF6]">
      <span className="w-5 h-5 shrink-0 text-primary">{icon}</span>
      <div className="flex flex-col">
        <span className="text-[12px] font-medium text-[#424753] tracking-wide">
          {label}
        </span>
        <span className="text-[14px] font-semibold text-[#191C22]">
          {value}
        </span>
      </div>
    </div>
  );
}

export default function SearchBar({
  destination = "Bali, Indonesia",
  dates = "Oct 12 - Oct 19",
  travelers = "2 Adults, 1 Room",
  onSearch,
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white shadow rounded-xl">
      <div className="flex-3">
        <SearchField
          icon={<MapPinIcon className="w-5 h-5" />}
          label="Destination"
          value={destination}
        />
      </div>

      <div className="flex-1">
        <SearchField
          icon={<CalendarDaysIcon className="w-5 h-5" />}
          label="Dates"
          value={dates}
        />
      </div>

      <div className="flex-1">
        <SearchField
          icon={<UsersIcon className="w-5 h-5" />}
          label="Travelers"
          value={travelers}
        />
      </div>

      <button
        onClick={onSearch}
        className="bg-primary hover:bg-primary-hover text-white text-[16px] font-normal px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
      >
        Update Search
      </button>
    </div>
  );
}
