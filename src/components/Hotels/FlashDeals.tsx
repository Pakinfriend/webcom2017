// // FlashDeals.tsx
// import clsx from "clsx";
// import { MapPinIcon, FireIcon, StarIcon } from "@heroicons/react/24/solid";

// interface Deal {
//   id: number;
//   image: string;
//   discount: number;
//   name: string;
//   stars: number;
//   location: string;
//   type: string;
//   originalPrice: number;
//   price: number;
// }

// const deals: Deal[] = [
//   {
//     id: 1,
//     image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
//     discount: 60,
//     name: "Mandala Sky Luxury Villas",
//     stars: 5,
//     location: "Uluwatu, Bali",
//     type: "Cliff-top view",
//     originalPrice: 1200,
//     price: 480,
//   },
//   {
//     id: 2,
//     image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&auto=format&fit=crop",
//     discount: 45,
//     name: "Emerald Jungle Retreat",
//     stars: 4,
//     location: "Ubud, Bali",
//     type: "Private Sanctuary",
//     originalPrice: 450,
//     price: 247,
//   },
//   {
//     id: 3,
//     image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&auto=format&fit=crop",
//     discount: 35,
//     name: "Seminyak Shores Club",
//     stars: 5,
//     location: "Seminyak, Bali",
//     type: "Beachfront Bliss",
//     originalPrice: 680,
//     price: 442,
//   },
// ];

// export default function FlashDeals() {
//   return (
//     <div className="rounded-2xl border-2 border-primary overflow-hidden">
//       <div className="flex items-center justify-between bg-[#FFF0F0] px-6 py-3">
//         <div className="flex items-center gap-2">
//           <FireIcon className="w-5 h-5 text-[#C0183A]" />
//           <span className="text-[16px] font-semibold text-[#C0183A]">Flash Deals for You</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-[13px] text-[#424753]">Ends in:</span>
//           <div className="flex items-center gap-1 bg-[#C0183A] text-white text-[14px] font-semibold px-3 py-1 rounded-lg tracking-widest">
//             <span>08</span>
//             <span>:</span>
//             <span>45</span>
//             <span>:</span>
//             <span>12</span>
//           </div>
//         </div>
//       </div>

//       {/* Body */}
//       <div className="flex bg-white">

//         {/* Images column */}
//         <div className="w-60 shrink-0 flex flex-col">
//           {deals.map((deal, i) => (
//             <div
//               key={deal.id}
//               className={clsx(
//                 "relative flex-1 overflow-hidden",
//                 i !== deals.length - 1 && "border-b border-white"
//               )}
//             >
//               <img
//                 src={deal.image}
//                 alt={deal.name}
//                 className="w-full h-full object-cover"
//               />
//               <span className="absolute top-3 left-3 bg-[#C0183A] text-white text-[12px] font-bold px-2.5 py-1 rounded-lg">
//                 {deal.discount}% OFF
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* Deals column */}
//         <div className="flex flex-col flex-1 divide-y divide-gray-100">
//           {deals.map((deal) => (
//             <div key={deal.id} className="flex items-center gap-4 px-6 py-5">

//               <div className="flex flex-col flex-1 gap-1.5">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[16px] font-semibold text-[#191C22]">{deal.name}</span>
//                   <div className="flex items-center gap-0.5">
//                     {[...Array(deal.stars)].map((_, i) => (
//                       <StarIcon key={i} className="w-[13px] h-[13px] text-amber-400" />
//                     ))}
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-1 text-[12px] text-[#424753]">
//                   <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
//                   <span>{deal.location} • {deal.type}</span>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4 shrink-0">
//                 <div className="text-right">
//                   <p className="text-[12px] text-[#424753] line-through">${deal.originalPrice}</p>
//                   <div className="flex items-baseline gap-1">
//                     <span className="text-[26px] font-bold text-[#C0183A]">${deal.price}</span>
//                     <span className="text-[12px] text-[#424753]">/night</span>
//                   </div>
//                 </div>
//                 <button className="bg-[#C0183A] hover:bg-[#a01230] text-white text-[13px] font-medium px-5 py-2 rounded-xl transition-colors">
//                   Claim
//                 </button>
//               </div>

//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

export default function FlashDeals() {
  return <div>FlashDeals</div>;
}
