export default function PromoBanner() {
  return (
    <div className="mt-16">
      <div className="w-full h-80 bg-[#B61B4A] rounded-2xl flex overflow-hidden relative">
        <div className="w-1/2 p-10 flex flex-col justify-center text-white">
          <h2 className="text-4xl font-bold leading-tight">
            Summer Sales: Up to <br /> 40% Off!
          </h2>
          <p className="mt-4 text-white/90">
            Exclusive member deals on flights and luxury hotels for your next
            summer getaway. Valid until Oct 31st.
          </p>
          <div className="flex gap-4 mt-6">
            <button className="bg-white text-red-700 px-6 py-3 rounded-xl font-semibold">
              Explore Deals
            </button>
            <button className="border-2 border-white px-6 py-3 rounded-xl font-semibold">
              Join Club T-Goda
            </button>
          </div>
        </div>

        <div className="w-1/2 relative">
          <div className="absolute top-0 left-10 w-50 h-50 rounded-2xl overflow-hidden opacity-20">
            <img
              src="/icons/tag.png"
              alt="travel"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-16 right-10 w-75 h-60 rotate-3 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/tag_image.png"
              alt="beach"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
