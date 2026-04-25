import Container from "@/components/Container";
import Reviews from "@/components/Reviews";
import RoomSelection from "@/components/RoomSelection";
import {
  ChevronDownIcon,
  HeartIcon,
  MapPinIcon,
  ShareIcon,
} from "@heroicons/react/24/outline";

interface Amenity {
  icon: React.ElementType;
  label: string;
}

interface Rating {
  label: string;
  score: number;
}

function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="py-2">
      <p className="text-sm text-gray-500 tracking-wide">
        Home {" > "} Greece {" > "} Crete Hotels {" > "}
        <span className="font-medium text-gray-900">
          Grand Azure Resort & Spa
        </span>
      </p>
    </nav>
  );
}

function Header() {
  return (
    <div className="flex justify-between items-start mt-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">
          Grand Azure Resort & Spa
        </h1>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPinIcon className="size-5 text-primary" />
          <p className="text-sm">
            Elounda Bay, Crete, 72053, Greece
            <span className="ml-2 font-semibold text-primary cursor-pointer hover:underline">
              Show on map
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
          <ShareIcon className="size-4" />
          Share
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
          <HeartIcon className="size-4" />
          Save
        </button>
        <button className="ml-2 px-6 py-2.5 text-sm font-bold text-white bg-[#B61B4A] rounded-lg hover:bg-[#a01841] transition shadow-md">
          Book Now
        </button>
      </div>
    </div>
  );
}

function OverviewSection() {
  const amenities: Amenity[] = [
    {
      icon: () => <img src="/icons/pool.png" alt="" className="size-6" />,
      label: "3 Outdoor Pools",
    },
    {
      icon: () => <img src="/icons/flower.png" alt="" className="size-6" />,
      label: "Full-service Spa",
    },
    {
      icon: () => <img src="/icons/food.png" alt="" className="size-6" />,
      label: "5 Restaurants",
    },
    {
      icon: () => <img src="/icons/gym.png" alt="" className="size-6" />,
      label: "Gym & Fitness",
    },
    {
      icon: () => <img src="/icons/wifi.png" alt="" className="size-6" />,
      label: "Free High-speed Wi-Fi",
    },
    {
      icon: () => <img src="/icons/beach.png" alt="" className="size-6" />,
      label: "Private Beach",
    },
  ];

  const ratings: Rating[] = [
    { label: "Cleanliness", score: 9.5 },
    { label: "Service", score: 9.2 },
    { label: "Location", score: 8.9 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12 mb-20">
      <div className="lg:col-span-2 space-y-10">
        <div>
          <h2 className="text-xl mb-4">Overview</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Experience unparalleled luxury at the Grand Azure Resort & Spa,
            nestled on the pristine shores of Elounda Bay. This architectural
            masterpiece blends traditional Cretan charm with ultra-modern
            design, offering guests breathtaking panoramic views of the
            Mediterranean. Whether you're seeking a romantic getaway or a
            rejuvenation retreat, our world-class amenities and personalized
            service ensure a stay that transcends the ordinary.
          </p>
        </div>

        <div>
          <h2 className="text-xl mb-6">Popular Amenities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-6">
            {amenities.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <item.icon className="size-6 text-primary" strokeWidth={1.5} />
                <span className="text-gray-700 font-medium">{item.label}</span>
              </div>
            ))}
          </div>
          <button className="mt-8 flex items-center gap-1 text-primary font-bold hover:text-blue-700 transition">
            See all 45 amenities{" "}
            <ChevronDownIcon className="size-4" strokeWidth={3} />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg">Excellent</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                1,248 verified reviews
              </p>
            </div>
            <div className="bg-primary text-white size-12 flex items-center justify-center rounded-xl font-bold text-xl">
              9.2
            </div>
          </div>

          <div className="space-y-5">
            {ratings.map((rate, index) => (
              <div key={index}>
                <div className="flex justify-between text-gray-800 mb-2">
                  <span>{rate.label}</span>
                  <span>{rate.score}</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-1000"
                    style={{ width: `${(rate.score / 10) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group cursor-pointer">
          <div className="h-40 bg-gray-200 relative overflow-hidden">
            <img
              src="/island.png"
              className="w-full h-full object-cover"
              alt="Map location"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="size-4 bg-red-500 rounded-full border-4 border-white shadow-xl animate-pulse" />
            </div>
          </div>
          <div className="p-4">
            <h4 className="font-bold text-gray-900">Near Spinalonga Island</h4>
            <p className="text-sm text-gray-500">15 min walk to city center</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Container>
      <Breadcrumb />
      <Header />

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-2 gap-4 mt-6 h-150">
        <div className="col-span-1 overflow-hidden rounded-2xl">
          <img
            src="/detail/1.png"
            className="w-full h-full object-cover"
            alt="Hotel exterior"
          />
        </div>

        <div className="col-span-1 grid grid-cols-2 grid-rows-2 gap-4">
          {[2, 3, 4, 5].map((i) => (
            <div key={i} className="overflow-hidden rounded-2xl">
              <img
                src={`/detail/${i}.png`}
                className="w-full h-full object-cover"
                alt={`Hotel view ${i}`}
              />
            </div>
          ))}
        </div>
      </div>
      <OverviewSection />
      <RoomSelection />
      <Reviews />
    </Container>
  );
}
