import {
  TagIcon,
  LifebuoyIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function Features() {
  const items = [
    {
      title: "Best Price Guarantee",
      desc: "Find a lower price? We'll match it and give you a voucher for your next trip.",
      icon: TagIcon,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "24/7 Global Support",
      desc: "Our world-class support team is here to help you anywhere, anytime in 40+ languages.",
      icon: LifebuoyIcon,
      color: "bg-pink-100 text-pink-600",
    },
    {
      title: "Flexible Booking",
      desc: "Life happens. Most of our properties offer free cancellation for peace of mind.",
      icon: CalendarDaysIcon,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="flex gap-6 mt-16">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <div key={i} className="bg-gray-100 rounded-2xl p-6 text-center">
            <div
              className={clsx(
                item.color,
                "w-14 h-14 mx-auto flex items-center justify-center rounded-full",
              )}
            >
              <Icon className="w-8 h-8" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-gray-800">
              {item.title}
            </h3>
            <p className="mt-2 text-gray-500 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
}
