"use client";

export default function AboutSection() {
  const stats = [
    { value: "250+", label: "Professional Staff Members Globally" },
    { value: "1000+", label: "Clients in the HLS Global Network" },
    {
      value: "35+",
      label: "Years of Experience Connecting Japan and the World",
    },
    { value: "15+", label: "Countries Covered With Our Alliance Network" },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24 2xl:py-28 overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-16 2xl:gap-24 items-start">
          <div className="flex-shrink-0 lg:w-36 xl:w-44 2xl:w-52">
            <div className="bg-slate-100 rounded-lg px-5 py-6 inline-block lg:block">
              <p className="text-[10px] font-black tracking-[0.22em] text-gray-600 uppercase leading-loose">
                ABOUT
                <br />
                FIRM
              </p>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-start sm:justify-end mb-6 lg:mb-8">
              <div className="flex items-stretch overflow-hidden border border-gray-200 text-[10px] sm:text-xs">
                <span className="px-3 sm:px-4 py-2 text-black font-semibold tracking-wider bg-[#FF7300] flex items-center rounded-l-md">
                  WE ARE LOCATED
                </span>
                <button className="bg-[#FF7300] hover:bg-[#d96a10] text-black px-3 sm:px-4 py-2 flex items-center gap-2 font-black tracking-wider border-none cursor-pointer transition-colors rounded-r-md">
                  INDIA
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5 7l5 5 5-5H5z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12 2xl:gap-16">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-gray-900 mb-4 leading-tight font-condensed">
                  HLS Global Group
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 leading-loose mb-8 sm:mb-10 max-w-2xl xl:max-w-none">
                  is an international accounting and business advisory firm with
                  a focus on providing superior services in the areas of
                  accounting, tax, audit, advisory, and consulting. Founded in
                  1990, we pride ourselves in delivering the highest levels of
                  quality and customer service while remaining cost-effective.
                  We have grown to more than 250 professionals serving clients
                  in the United States, Japan, Mexico, India, Germany, and UAE.
                  While catering to the business requirements of Japanese
                  subsidiaries operating in the United States, Mexico, India,
                  Germany, and UAE, we also provide comprehensive solutions to
                  non-Japanese multinational companies operating in Japan.
                </p>
                <div className="grid grid-cols-2 max-w-sm sm:max-w-md gap-x-4">
                  {stats.map((s, i) => (
                    <div
                      key={i}
                      className={`py-4 sm:py-5 ${i < 2 ? "border-b border-gray-200" : ""}`}
                    >
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-none mb-1.5 font-condensed">
                        {s.value}
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-400 leading-snug">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full xl:w-64 2xl:w-80 flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1652091796824-9b613be69906?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="HLS Global Office Building"
                  className="w-full h-52 sm:h-72 xl:h-full max-h-[420px] object-cover rounded shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
