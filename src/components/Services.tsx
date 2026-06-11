import { useMemo, useState } from "react";

import room1 from "../assets/room_services/room1.jpg";
import room2 from "../assets/room_services/room2.jpg";
import room3 from "../assets/room_services/room3.jpg";
import room4 from "../assets/room_services/room4.jpg";
import room5 from "../assets/room_services/room5.jpg";
import room6 from "../assets/room_services/room6.jpg";

const rooms = [
  {
    image: room1,
    level: "Presidential Suite",
    price: "$450 / Night",
    desc: "Luxury Bengali-inspired suite with premium hospitality experience.",
    category: "Luxury",
  },
  {
    image: room2,
    level: "Executive Deluxe",
    price: "$320 / Night",
    desc: "Elegant executive room with panoramic sea-view ambience.",
    category: "Executive",
  },
  {
    image: room3,
    level: "Premium Ocean View",
    price: "$390 / Night",
    desc: "Modern premium suite designed for refined comfort.",
    category: "Premium",
  },
  {
    image: room4,
    level: "Family Deluxe",
    price: "$280 / Night",
    desc: "Spacious family room with luxury amenities and lounge area.",
    category: "Family",
  },
  {
    image: room5,
    level: "Royal Signature",
    price: "$520 / Night",
    desc: "Exclusive royal signature suite with sophisticated interior.",
    category: "Luxury",
  },
  {
    image: room6,
    level: "Standard Comfort",
    price: "$180 / Night",
    desc: "Affordable yet elegant room crafted for peaceful relaxation.",
    category: "Standard",
  },
];

const filters = ["All", "Luxury", "Executive", "Premium", "Family", "Standard"];

export const Services = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesSearch = room.level
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || room.category === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  return (
    <section className="relative overflow-hidden bg-[#02140f] px-6 py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(52,211,153,0.12),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.10),transparent_30%)]"></div>

      <div className="absolute left-0 top-16 h-72 w-72 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <p className="mx-auto inline-flex animate-[float_4s_ease-in-out_infinite] rounded-full border border-ebg-blue/20 bg-ebg-blue/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#a7893f] backdrop-blur-md">
            Premium Room Services
          </p>

          <h1 className="mt-6 text-4xl font-black md:text-6xl">
            Luxury Hospitality Experience
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-emerald-50/70">
            Explore our elegant room collections with premium comfort,
            breathtaking ambience, and world-class hospitality facilities.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 ${
                  activeFilter === filter
                    ? "border-ebg-blue bg-ebg-blue text-[#02140f] shadow-lg shadow-emerald-950/30"
                    : "border-ebg-blue/15 bg-[#031f16]/60 text-emerald-50/80 hover:-translate-y-1 hover:border-ebg-blue/30 hover:bg-ebg-blue/10"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-ebg-blue/15 bg-[#031f16]/70 backdrop-blur-md">
            <input
              type="text"
              placeholder="Search luxury rooms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent px-5 py-4 text-sm text-white outline-none placeholder:text-emerald-50/40"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredRooms.map((room, index) => (
            <div
              key={room.level}
              className="group relative overflow-hidden rounded-[2rem] border border-ebg-blue/15 bg-white/[0.05] shadow-2xl shadow-emerald-950/40 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-ebg-blue/30 hover:shadow-ebg-blue/10"
            >
              <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition duration-700 group-hover:left-full group-hover:opacity-100"></div>

              <div className="relative overflow-hidden rounded-b-[2rem]">
                <img
                  src={room.image}
                  alt={room.level}
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#02140f] via-[#02140f]/20 to-transparent"></div>

                <div className="absolute left-5 top-5 rounded-full border border-ebg-blue/20 bg-[#031f16]/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a7893f] backdrop-blur-md">
                  {room.category}
                </div>

                <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-ebg-blue/15 text-sm font-black text-[#a7893f] ring-1 ring-ebg-blue/20 transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-ebg-blue group-hover:text-[#02140f]">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="relative p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-white transition duration-300 group-hover:text-[#a7893f]">
                      {room.level}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-emerald-50/70">
                      {room.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ebg-blue/10 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-emerald-50/50">
                      Starting From
                    </p>
                    <h3 className="mt-1 text-2xl font-black text-[#a7893f]">
                      {room.price}
                    </h3>
                  </div>

                  {/* <button className="rounded-full bg-ebg-blue px-5 py-3 text-sm font-bold text-[#02140f] transition duration-300 hover:scale-105 hover:bg-ebg-blue">
                    Explore
                  </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </section>
  );
};
