"use client";

import { useState } from "react";

export default function InsightsSection() {
  const [active, setActive] = useState(0);
  const data = [
    {
      title: "Pre-market Entry",
      cardTitle: "Pre-Market",
      subtitle:
        "Evaluating Supply Chain Readiness Before Committing Capital in Emerging Markets",
      description:
        "Pre-market entry means trading securities before regular market hours to react to overnight news, with lower liquidity and wider spreads.",
      image:
        "https://images.unsplash.com/photo-1707761918029-1295034aa31e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Market Entry",
      cardTitle: "Market Entry",
      subtitle: "Strategic Market Penetration and Competitive Positioning",
      description:
        "Research demand, assess competition, choose mode, localize offering, comply regulations, price strategically, partner locally, iterate learning.",
      image:
        "https://images.unsplash.com/photo-1773332598413-a6d5279d1ae8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Operations",
      cardTitle: "Operations",
      subtitle: "Operational Excellence Across Global Markets",
      description:
        "Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction.",
      image:
        "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Growth & Expansion",
      cardTitle: "Growth & Expansion",
      subtitle: "Sustainable Scaling and Revenue Diversification",
      description:
        "Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage.",
      image:
        "https://images.unsplash.com/photo-1637979910686-ef82f715361b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  return (
    <section className="bg-slate-50 py-12 sm:py-16 lg:py-20 xl:py-24 2xl:py-28">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-16 2xl:gap-24">
          <div className="flex-shrink-0 lg:w-36 xl:w-44 2xl:w-52">
            <div className="bg-gray-200 rounded-lg px-5 py-6 inline-block lg:block">
              <p className="text-[10px] font-black tracking-[0.22em] text-gray-600 uppercase leading-loose">
                INSPIRATION
                <br />
                &amp;
                <br />
                INSIGHTS
              </p>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-12 flex-1 min-w-0">
            <div className="flex-1 min-w-0">
              {data.map((item, i) => (
                <div
                  key={i}
                  className={`border-b border-gray-200 cursor-pointer group ${
                    i === 0 ? "border-t" : ""
                  }`}
                  onClick={() => setActive(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setActive(i)}
                  aria-expanded={active === i}
                >
                  <div className="py-4 sm:py-5">
                    <h3
                      className={`text-sm sm:text-base font-bold mb-1 transition-colors duration-200 ${
                        active === i
                          ? "text-[#1a3fa0]"
                          : "text-gray-800 group-hover:text-[#1a3fa0]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    {active === i && (
                      <div className="overflow-hidden">
                        <div className="h-0.5 bg-[#1a3fa0] w-full mb-3" />
                        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-lg">
                          {item.description}
                        </p>
                      </div>
                    )}
                    {active !== i && (
                      <p className="text-xs text-gray-400 leading-snug max-w-lg line-clamp-1">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-row gap-2 sm:gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 flex-shrink-0 lg:items-start">
              {data.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setActive(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setActive(i)}
                  aria-label={`View ${item.cardTitle}`}
                  className={`relative flex-shrink-0 cursor-pointer overflow-hidden rounded-sm transition-all duration-500 ease-in-out
                    h-48 sm:h-60 lg:h-72 xl:h-80
                    ${
                      active === i
                        ? "w-40 sm:w-48 lg:w-44 xl:w-52 2xl:w-60"
                        : "w-12 sm:w-14 lg:w-12 xl:w-14"
                    }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.cardTitle}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Active: bottom text */}
                  {active === i && (
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                      <p className="text-white font-bold text-xs sm:text-sm leading-snug mb-1">
                        {item.cardTitle}
                      </p>
                      <p className="text-gray-300 text-[10px] leading-snug line-clamp-3">
                        {item.subtitle}
                      </p>
                    </div>
                  )}

                  {/* Inactive: vertical text */}
                  {active !== i && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p
                        className="text-white text-[9px] font-bold tracking-wider whitespace-nowrap"
                        style={{
                          writingMode: "vertical-rl",
                          textOrientation: "mixed",
                        }}
                      >
                        {item.cardTitle}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
