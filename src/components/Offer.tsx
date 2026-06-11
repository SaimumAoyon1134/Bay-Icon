import { useEffect, useMemo, useState } from "react";
import img1 from "../assets/img_gallery/imgg5.jpeg";
import img2 from "../assets/img_gallery/imgg7.jpeg";
import img3 from "../assets/img_gallery/imgg6.jpeg";

const offers = [
  {
    image: img1,
    title: "THE MAX SAVER",
    subtitle: "Lump Sum Plan",
    discount: "20% OFF",
    description: [
      "Discount: 20% off the total price",
      "Initial Payment: 60% down payment",
      "Payment Term: Remaining balance payable in 6 monthly installments",
    ],
  },
  {
    image: img2,
    title: "THE SMART INVESTOR",
    subtitle: "24 Months Plan",
    discount: "15% OFF",
    description: [
      "Discount: 15% off the total price",
      "Initial Payment: One-third (33.33%) down payment",
      "Payment Term: Remaining balance payable in 24 monthly installments",
    ],
  },
  {
    image: img3,
    title: "THE FLEXIBLE PLAN",
    subtitle: "36 Months Plan",
    discount: "10% OFF",
    description: [
      "Discount: 10% off the total price",
      "Initial Payment: One-third (33.33%) down payment",
      "Payment Term: Remaining balance payable in 36 monthly installments",
    ],
  },
];

const Offer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % offers.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeOffer = offers[activeIndex];

  const previewOffers = useMemo(() => {
    return offers.filter((_, index) => index !== activeIndex);
  }, [activeIndex]);

  return (
    <section className="relative overflow-hidden bg-primary text-black md:px-10">
      <div className="absolute -right-32 top-20 h-[30rem] w-[30rem] rounded-full bg-[#343474]/20 " />

      <div className="relative mx-auto max-w-7xl ">
        <div className="grid items-end gap-10 lg:grid-cols-[58%_42%] py-20">
          <h2 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-bg-blue md:text-6xl">
            Choose Your Premium
            <span className="block bg-gradient-to-r from-[#f4d98a] via-[#a7893f] to-[#f7e59b] bg-clip-text text-transparent">
              Bay Icon Plan
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-black font-bold">
            Explore flexible, secure and professionally structured ownership
            plans designed for smart hospitality investment.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative min-h-[590px]  overflow-hidden rounded-[2.8rem] border border-[#a7893f]/20 bg-white/70 p-4 shadow-2xl shadow-[#07140f]/15 backdrop-blur-xl transition duration-700 hover:-translate-y-2 hover:border-[#a7893f]/40 hover:shadow-[#a7893f]/20"
          >
            <div
              key={activeOffer.title}
              className="relative h-full min-h-[560p]  animate-[fadeSlide_750ms_ease] overflow-hidden rounded-[2.2rem]"
            >
              <img
                src={activeOffer.image}
                alt={activeOffer.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-110"
              />

              <div className="absolute left-6 top-6 flex flex-wrap items-center gap-3 ">
                <span className="rounded-full border  border-[#a7893f]/30 bg-bg-blue text-white px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-[#d6bb68] backdrop-blur-md">
                  Featured Plan
                </span>
                <span className="rounded-full bg-[#d6bb68] px-5 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#031f16] shadow-lg shadow-black/25">
                  {activeOffer.discount}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <div className="max-w-2xl rounded-[2rem] border border-[#d6bb68]/20 bg-[#343474]/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-8">
                  <p className="text-sm font-bold uppercase tracking-[0.3em] text-white">
                    {activeOffer.subtitle}
                  </p>

                  <h3 className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl">
                    {activeOffer.title}
                  </h3>

                  <div className="mt-6 space-y-1 t">
                    {activeOffer.description.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/40 text-black font-bold px-4 py-3"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d6bb68]"></span>
                        <p className="text-sm font-medium leading-7 md:text-base">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col gap-5">
            {previewOffers.map((offer) => {
              const originalIndex = offers.findIndex(
                (item) => item.title === offer.title,
              );

              return (
                <button
                  key={offer.title}
                  onClick={() => setActiveIndex(originalIndex)}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="group/item relative flex flex-1 gap-4 overflow-hidden rounded-[1.8rem] border border-[#a7893f]/15 bg-white/75 p-4 text-left shadow-xl shadow-[#07140f]/10 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#a7893f]/35 hover:bg-[#fffaf0] hover:shadow-[#a7893f]/15"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a7893f]/60 to-transparent opacity-0 transition group-hover/item:opacity-100"></div>

                  <div className="h-full w-60 shrink-0 overflow-hidden rounded-2xl border border-[#a7893f]/15">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="h-full w-full object-cover transition duration-700 group-hover/item:scale-110"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-[#a7893f]">
                      {offer.discount}
                    </p>
                    <h4 className="mt-2 text-xl font-black text-[#07140f] transition group-hover/item:text-[#a7893f]">
                      {offer.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#07140f]/55">
                      {offer.subtitle}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#07140f]/65">
                      {offer.description.join(" • ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0px) scale(1);
            filter: blur(0px);
          }
        }

        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default Offer;
