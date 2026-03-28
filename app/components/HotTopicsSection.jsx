"use client";

export default function HotTopicsSection() {
  const topics = [
    {
      id: 1,
      text: "Parliament Introduces Income Tax Bill to Reshape India's Direct Tax Landscape",
    },
    {
      id: 2,
      text: "Indian Export Earnings at Risk as U.S. Tariffs Double to 50%",
    },
    {
      id: 3,
      text: "India Eases Select BIS Norms While Tightening Overall Standards Enforcement",
    },
    {
      id: 4,
      text: "India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025",
    },
  ];

  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-5 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-stretch gap-0">
          <div className="flex items-center mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
            <span
              className="bg-[#FF7300] text-black text-[9px] sm:text-[10px] font-black tracking-[0.18em] uppercase py-2.5 pl-4 pr-6 inline-block whitespace-nowrap"
              style={{
                clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)",
              }}
            >
              HOT TOPICS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {topics.map((topic) => (
              <a
                key={topic.id}
                href="#"
                className="group flex flex-col justify-between gap-2 px-0 sm:px-4 lg:px-5 py-3 sm:py-0 no-underline"
              >
                <p className="text-[11px] sm:text-xs lg:text-[11px] xl:text-xs text-gray-700 group-hover:text-[#1a3fa0] leading-snug transition-colors duration-200 line-clamp-3">
                  {topic.text}
                </p>
                <span className="flex justify-end text-gray-400  group-hover:text-[#FF7300] transition-colors duration-200 text-sm font-medium">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
