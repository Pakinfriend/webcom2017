export default function TrendingDestinations() {
  const items = [
    {
      city: "Bangkok, Thailand",
      price: "$120",
      image: "/trend_image/bangkok.png",
    },
    {
      city: "Tokyo, Japan",
      price: "$250",
      image: "/trend_image/japan.png",
    },
    {
      city: "Paris, France",
      price: "$180",
      image: "/trend_image/paris.png",
    },
    {
      city: "London, UK",
      price: "$210",
      image: "/trend_image/london.png",
    },
  ];

  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Trending Destinations
          </h2>
          <p className="text-gray-500 text-sm">
            Handpicked favorites for your next adventure
          </p>
        </div>

        <button className="text-primary font-semibold">View all</button>
      </div>

      <div className="flex gap-6">
        {items.map((item, i) => (
          <div key={i} className="w-65">
            <div className="relative h-85 rounded-2xl overflow-hidden">
              <img
                src={item.image}
                alt={item.city}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="mt-3 font-bold text-gray-800">{item.city}</h3>
            <p className="text-sm text-gray-500">
              Starting from{" "}
              <span className="text-primary font-semibold">{item.price}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
