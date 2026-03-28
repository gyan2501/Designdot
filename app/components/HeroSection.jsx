"use client";

export default function HeroSection() {
  const users = [
    "https://randomuser.me/api/portraits/men/64.jpg",
    "https://randomuser.me/api/portraits/men/17.jpg",
    "https://randomuser.me/api/portraits/men/32.jpg",
  ];
  return (
    <section className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[600px] xl:min-h-[680px] 2xl:min-h-[720px] bg-[#1a3fa0] overflow-hidden pt-14 sm:pt-16">
      <div
        className="absolute inset-0 hidden sm:block bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          clipPath: "polygon(38% 0%, 100% 0%, 100% 100%, 65% 100%)",
        }}
      />
      <div
        className="absolute inset-0 hidden sm:block bg-[#1a3fa0]/20"
        style={{ clipPath: "polygon(38% 0%, 100% 0%, 100% 100%, 65% 100%)" }}
      />
      <div
        className="absolute top-14 right-0 w-1/2 h-48 sm:hidden bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          opacity: 0.35,
        }}
      />
      <div className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 flex flex-col justify-center min-h-[456px] sm:min-h-[516px] lg:min-h-[540px] xl:min-h-[616px] py-10 sm:py-0">
        <div className="max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
          <p className="text-[9px] sm:text-[10px] lg:text-xs font-semibold tracking-[0.22em] text-blue-200 mb-3 uppercase">
            Accountants and Global Business Advisors
          </p>

          <h1 className="text-[44px] sm:text-6xl lg:text-7xl xl:text-[84px] 2xl:text-[96px] font-black text-white leading-[0.88] tracking-tight mb-5 sm:mb-6 uppercase font-condensed">
            EMPOWERED
            <br />
            <u>WORKPLACES</u>
          </h1>

          <p className="text-[11px] sm:text-sm text-blue-100 leading-relaxed mb-7 sm:mb-9 max-w-[260px] sm:max-w-sm">
            by fostering inclusivity, encouraging growth, promoting
            collaboration, valuing diversity, supporting innovation, and
            building trust for shared success.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-3 bg-[#FF7300] hover:bg-[#e37e2c] text-black text-[10px] sm:text-xs font-black tracking-widest px-5 sm:px-7 py-3 sm:py-3.5 transition-all duration-200 no-underline group active:scale-95"
          >
            <span className="group-hover:translate-x-1 transition-transform inline-block text-sm">
              →
            </span>
            LETS CONNECT
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-[#1a3fa0]  z-10">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 flex items-center justify-between h-14 sm:h-16 gap-4">
          <p className="hidden sm:block text-[9px] lg:text-[10px] font-semibold tracking-[0.14em] text-blue-200 uppercase leading-snug">
            Accounting, Taxation, &amp; Business Advisory Between India, Japan,
            and the World
          </p>

          <div className="flex items-center gap-3 ml-auto sm:ml-0 flex-shrink-0">
            <div className="flex -space-x-2.5">
              {users.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Team member ${i + 1}`}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[#1a3fa0] object-cover"
                />
              ))}
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[#1a3fa0] bg-[#FF7300] flex items-center justify-center text-[7px] font-black text-white -ml-2.5 select-none">
                MORE
              </div>
            </div>
            <div className="ml-1">
              <div className="text-white font-black text-base sm:text-lg leading-none">
                250+
              </div>
              <div className="text-[9px] text-blue-200 leading-tight mt-0.5">
                Enjoy Working
                <br />
                with Us
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
