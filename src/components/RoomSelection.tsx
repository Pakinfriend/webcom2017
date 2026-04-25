import {
  CheckCircleIcon,
  InformationCircleIcon,
  UserIcon,
  FaceSmileIcon,
} from "@heroicons/react/24/outline";

export default function RoomSelection() {
  return (
    <div className="bg-white">
      <p className="text-[16px] font-normal text-[#191C22] mb-4">
        Select Your Room
      </p>
      <div className="bg-[#eeeef6] rounded-2xl overflow-hidden w-full shadow">
        <div className="grid grid-cols-[2.5fr_0.8fr_1.4fr_1.4fr_110px] px-5 py-3.5 border-b border-[#d5d5e0]">
          <span className="text-[16px] font-bold text-[#424753]">
            Room Type
          </span>
          <span className="text-[16px] font-bold text-[#424753]">Sleeps</span>
          <span className="text-[16px] font-bold text-[#424753]">
            Today's Price
          </span>
          <span className="text-[16px] font-bold text-[#424753]">Options</span>
          <span></span>
        </div>
        <div className="grid grid-cols-[2.5fr_0.8fr_1.4fr_1.4fr_110px] px-5 py-5 border-b border-[#dddde8] border-l-[3px] border-l-blue-600 items-center bg-[#EFF6FF80]">
          <div>
            <div className="flex items-start gap-2 mb-1.5 flex-wrap">
              <span className="text-[16px] font-normal text-[#191C22] leading-snug">
                Presidential Sea Front <br /> Suite
              </span>
              <span className="bg-[#B61B4A] text-white text-[9px] font-bold px-2 py-0.5 rounded whitespace-nowrap tracking-wide">
                LIMITED TIME <br /> OFFER
              </span>
            </div>
            <p className="text-[14px] text-[#424753] mb-1.5">
              85m² • Panoramic Sea View • Infinity Pool Access
            </p>
            <a className="flex items-center gap-1 text-[14px] text-primary font-semibold cursor-pointer">
              <InformationCircleIcon className="w-4 h-4" />
              Room details
            </a>
          </div>

          {/* Sleeps */}
          <div className="flex gap-0.5">
            <UserIcon className="w-5 h-5 text-gray-500" />
            <UserIcon className="w-5 h-5 text-gray-500" />
            <UserIcon className="w-5 h-5 text-gray-500" />
            <UserIcon className="w-5 h-5 text-gray-500" />
          </div>

          {/* Price */}
          <div>
            <p className="text-[14px] text-[#424753] line-through">$1,295</p>
            <p className="text-[24px] font-bold text-[#B61B4A]">$862</p>
            <p className="text-[14px] text-[#424753]">Includes taxes & fees</p>
          </div>

          {/* Options — "Only 1 room left!" ย้ายมาอยู่ตรงนี้ */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                Free Airport Transfer
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                All-Inclusive Premium
              </span>
            </div>
            <p className="text-[13px] font-bold text-[#B61B4A] mt-0.5">
              Only 1 room left!
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <button className="bg-[#B61B4A] text-white rounded-lg px-6 py-2 text-[16px] whitespace-nowrap">
              Select
            </button>
          </div>
        </div>

        {/* ─── Row 2: Deluxe Garden View Room ─── */}
        <div className="grid grid-cols-[2.5fr_0.8fr_1.4fr_1.4fr_110px] px-5 py-5 border-b border-[#dddde8] items-center bg-white">
          {/* Room Type */}
          <div>
            <p className="text-[16px] text-[#191C22] mb-1.5">
              Deluxe Garden View Room
            </p>
            <p className="text-[14px] text-[#424753] mb-1.5">
              32m² • Balcony • Garden View • 1 King Bed
            </p>
            <a className="flex items-center gap-1 text-[14px] text-primary font-semibold cursor-pointer">
              <InformationCircleIcon className="w-4 h-4" />
              Room details
            </a>
          </div>
          {/* Sleeps */}
          <div className="flex gap-0.5">
            <UserIcon className="w-5 h-5 text-gray-500" />
            <UserIcon className="w-5 h-5 text-gray-500" />
          </div>
          {/* Price */}
          <div>
            <p className="ttext-[16px] text-[#424753] line-through font-normal">
              $345
            </p>

            <p className="text-[24px] font-bold text-[#191C22]">$264</p>
            <p className="text-[14px] text-[#424753]">Includes taxes & fees</p>
          </div>
          {/* Options */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                Free Cancellation
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                Breakfast Included
              </span>
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <button className="bg-primary text-white rounded-lg px-6 py-2 text-[16px] whitespace-nowrap">
              Select
            </button>
          </div>
        </div>

        {/* ─── Row 3: Junior Suite with Private Pool ─── */}
        <div className="grid grid-cols-[2.5fr_0.8fr_1.4fr_1.4fr_110px] px-5 py-5 items-center bg-white">
          {/* Room Type */}
          <div>
            <p className="text-[16px] text-[#191C22] mb-1.5">
              Junior Suite with Private Pool
            </p>
            <p className="text-[14px] text-[#424753] mb-1.5">
              45m² • Private Pool • Sea View • King Bed
            </p>
            <a className="flex items-center gap-1 text-[14px] text-primary font-semibold cursor-pointer">
              <InformationCircleIcon className="w-4 h-4" />
              Room details
            </a>
          </div>

          {/* Sleeps */}
          <div className="flex gap-0.5 items-center">
            <UserIcon className="w-5 h-5 text-gray-500" />
            <UserIcon className="w-5 h-5 text-gray-500" />
            <FaceSmileIcon className="w-5 h-5 text-gray-500" />
          </div>

          {/* Price */}
          <div>
            <p className="text-[14px] text-[#424753] line-through">$626</p>
            <p className="text-[24px] font-bold text-[#191C22]">$445</p>
            <p className="text-[14px] text-[#424753]">Includes taxes & fees</p>
          </div>

          {/* Options — "Only 2 rooms left!" ย้ายมาอยู่ตรงนี้ */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                Free Cancellation
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircleIcon className="w-4 h-4 text-green-600" />
              <span className="text-[13px] text-green-600 font-medium">
                All-Inclusive
              </span>
            </div>
            <p className="text-[13px] font-bold text-[#B61B4A] mt-0.5">
              Only 2 rooms left!
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <button className="bg-primary text-white rounded-lg px-6 py-2 text-[16px] whitespace-nowrap">
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
