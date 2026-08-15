function Arrival() {
  return (
    <>
      <section className="container_1200 mx-auto px-4 py-10 sm:py-15 font-sans">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-5 h-10 bg-[#DB4444] rounded"></div>
          <span className="text-[#DB4444] font-semibold text-base">Featured</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black tracking-wider mb-8 sm:mb-15">
          New Arrival
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 md:h-[550px]">
          <div className="relative bg-black rounded overflow-hidden flex items-end p-6 sm:p-8 group h-[320px] sm:h-[400px] md:h-full">
            <img
              src="/public/imgs/ps2.png"
              alt="PlayStation 5"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="relative z-10 max-w-[242px] text-white">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-wide mb-2">
                PlayStation 5
              </h3>
              <p className="text-sm text-[#FAFAFA] font-light leading-relaxed mb-4">
                Black and White version of the PS5 coming out on sale.
              </p>
              <a
                href="#"
                className="inline-block font-medium border-b border-white/50 hover:border-white text-white transition-colors pb-1"
              >
                Shop Now
              </a>
            </div>
          </div>

          <div className="grid grid-rows-2 gap-5 sm:gap-8 md:h-full">
            <div className="relative bg-[#0D0D0D] rounded overflow-hidden flex items-end p-5 sm:p-6 h-[260px] sm:h-[300px] md:h-full">
              <img
                src="/public/imgs/women.png"
                alt="Women's Collections"
                className="absolute right-0 bottom-0 h-full object-contain object-right"
              />
              <div className="relative z-10 max-w-[255px] text-white">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-wide mb-2">
                  Women’s Collections
                </h3>
                <p className="text-sm text-[#FAFAFA] font-light leading-relaxed mb-4">
                  Featured woman collections that give you another vibe.
                </p>
                <a
                  href="#"
                  className="inline-block font-medium border-b border-white/50 hover:border-white text-white transition-colors pb-1"
                >
                  Shop Now
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:gap-8 md:h-full">
              <div className="relative bg-[#0D0D0D] rounded overflow-hidden flex items-end p-4 sm:p-6 h-[200px] sm:h-[260px] md:h-full">
                <img
                  src="/public/imgs/speaker.png"
                  alt="Speakers"
                  className="absolute inset-0 w-full h-full object-contain object-center p-3 sm:p-4"
                />
                <div className="relative z-10 text-white">
                  <h3 className="text-base sm:text-2xl font-semibold tracking-wide mb-1 sm:mb-2">
                    Speakers
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[#FAFAFA] font-light mb-2">
                    Amazon wireless speakers
                  </p>
                  <a
                    href="#"
                    className="inline-block text-xs sm:text-sm font-medium border-b border-white/50 hover:border-white text-white transition-colors pb-1"
                  >
                    Shop Now
                  </a>
                </div>
              </div>

              <div className="relative bg-[#0D0D0D] rounded overflow-hidden flex items-end p-4 sm:p-6 h-[200px] sm:h-[260px] md:h-full">
                <img
                  src="/public/imgs/parfume.png"
                  alt="Perfume"
                  className="absolute inset-0 w-full h-full object-contain object-center p-3 sm:p-4"
                />
                <div className="relative z-10 text-white">
                  <h3 className="text-base sm:text-2xl font-semibold tracking-wide mb-1 sm:mb-2">
                    Perfume
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[#FAFAFA] font-light mb-2">
                    GUCCI INTENSE OUD EDP
                  </p>
                  <a
                    href="#"
                    className="inline-block text-xs sm:text-sm font-medium border-b border-white/50 hover:border-white text-white transition-colors pb-1"
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Arrival;