import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "motion/react";
import BayIconImage from "../assets/img_gallery/imgg2.jpeg";
import advImage from "../assets/img_gallery/imgg3.jpeg";
import mapIcon from "/Users/saimumislam/BayIcon /my-app/src/assets/icon/location.png";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const highlights = [
  { value: "15", label: "Storey Hospitality Tower" },

  { value: "360°", label: "Lifestyle Investment Value" },
];

const features = [
  "Premium hospitality tower in Cox's Bazar",
  "Architectural vision by Interspace Ltd",
  "High-value and low-risk investment focus",
  "Designed for luxury, comfort, and long-term brand value",
];

export const AtAGlance = () => {
  const position: [number, number] = [21.4138, 91.9836];
  const CountNumber = ({ value }: { value: string }) => {
    const { ref, inView } = useInView({
      triggerOnce: true,
      threshold: 0.4,
    });

    const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!inView) return;

      let start = 0;
      const timer = setInterval(() => {
        start++;
        setCount(start);

        if (start >= numericValue) clearInterval(timer);
      }, 2000 / numericValue);

      return () => clearInterval(timer);
    }, [inView, numericValue]);

    return (
      <span ref={ref}>
        {count}
        {value.includes("°") && "°"}
        {value.includes("%") && "%"}
      </span>
    );
  };
  return (
    <section className="relative overflow-hidden bg-primary px-6 py-28 text-white md:px-10">
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-secondary/20 " />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 grid gap-8 lg:grid-cols-[55%_45%] lg:items-end"
        >
          <div>
            <h2 className="max-w-4xl text-4xl text-bg-blue font-black leading-tight tracking-tight md:text-6xl">
              Bay Icon, Where Coastal Luxury Meets
              <span className="block bg-gradient-to-r from-secondary-light via-secondary to-secondary-light bg-clip-text text-transparent">
                Smart Investment
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-black font-boldlg:ml-auto">
            Discover a premium hospitality destination at Kolatoli, Marine Drive
            Road, Cox's Bazar — designed for refined living, memorable stays,
            and lasting investment value.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[48%_52%]">
          <motion.div
            initial={{ opacity: 0, x: -100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-l-4xl bg-linear-to-br from-[#a7893f]/20 via-transparent to-transparent" />
            <img
              src={BayIconImage}
              alt="Bay Icon Luxury"
              className="relative rounded-l-4xl border border-white/10 shadow-2xl h-full object-cover w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80, filter: "blur(18px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-7  md:p-8">
              <h3 className="text-3xl font-black text-bg-blue">
                About Bay Icon
              </h3>
              <p className="mt-5 leading-8 text-black">
                Bay Icon is a premium hospitality tower redefining luxury living
                on Cox's Bazar's prestigious coastline. Its visionary design by
                Interspace Ltd combines architectural excellence with
                sustainable innovation, creating a landmark destination for
                discerning investors and travelers.
              </p>

              <div className="mt-7 grid gap-4 text-black sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-2xl border border-white/10 bg-primary/50 p-4 text-sm leading-6 transition duration-500 hover:-translate-y-1 hover:border-secondary/40 bg-secondary/10"
                  >
                 
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 text-black sm:grid-cols-2">
              {highlights.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-6 text-center text-black shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl"
                >
                  <h4 className="text-3xl text-secondary ">
                    {" "}
                    <CountNumber value={item.value} />
                  </h4>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] ">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-10 grid gap-8 lg:grid-cols-[40%_60%]"
        >
          <div className="rounded-[2rem] border border-white/10  md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-bg-blue">
              <img
                src={mapIcon}
                alt="Location Icon"
                className="h-[50px] w-[50px] animate-pulse drop-shadow-[0_0_20px_rgba(167,137,63,0.8)]"
              />
              Prime Location
            </p>
            <h3 className="mt-4 text-3xl text-secondary font-black">
              Kolatoli, Marine Drive Road
            </h3>
            <p className="mt-4 leading-8 text-black">
              Located in Cox's Bazar, Bay Icon sits within one of Bangladesh's
              most desirable tourism and hospitality zones.
            </p>

            <div className="mt-6 rounded-2xl border border-secondary/25 bg-secondary/10 p-5">
              <p className="font-bold text-bg-blue">
                15-Storey Premium Hospitality Tower
              </p>
              <p className="mt-2 text-sm leading-7 text-black">
                Developed with a vision for modern luxury, sustainable design,
                and long-term investment confidence.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 md:order-2"
          >
            <div className="overflow-hidden rounded-4xl border border-white/10 shadow-2xl">
              <MapContainer
                center={position}
                zoom={15}
                scrollWheelZoom={false}
                className="h-96 w-full"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    Bay Icon - Kolatoli, Marine Drive Road, Cox's Bazar
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </motion.div>
        </motion.div>
        {/* 3rd Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid items-start gap-8 md:grid-cols-2"
        >
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-l-4xl bg-linear-to-br from-[#a7893f]/20 via-transparent to-transparent" />
            <img
              src={advImage}
              alt="Bay Icon Investment"
              className="relative rounded-l-4xl border border-white/10 shadow-2xl h-full min-h-96 object-cover w-full"
            />
          </motion.div>

          {/* Right: Pricing */}
          <motion.div
            initial={{ opacity: 0, x: 100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-bg-blue">
              Investment Plans
            </h3>

            {/* Highlighted Price Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                type: "spring",
                stiffness: 100,
              }}
              className="relative overflow-hidden rounded-3xl border-2 border-[#f4d98a] bg-gradient-to-br from-[#f4d98a]/20 via-[#a7893f]/10 to-transparent p-8 shadow-2xl"
            >
              {/* Spinning border effect */}
              <motion.div
                initial={{ rotate: 0 }}
                whileInView={{ rotate: 360 }}
                viewport={{ once: true }}
                transition={{ duration: 3, delay: 0.5 }}
                className="absolute inset-0 rounded-3xl border-2 border-transparent border-t-[#f4d98a] border-r-[#f4d98a]/50"
              />

              {/* Glow effect */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[#f4d98a]/20 via-transparent to-transparent blur-xl"
              />

              <div className="relative z-10">
                <div className="flex items-baseline gap-3 mb-4">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="inline-block px-3 py-1 rounded-full bg-[#f4d98a]/20 text-bg-blue text-xs font-bold uppercase tracking-widest"
                  >
                    Fixed Price
                  </motion.span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="mb-5"
                >
                  <p className="text-bg-blue font-bold text-sm uppercase tracking-wider mb-1">
                    Price per SFT.
                  </p>
                  <p className="text-4xl font-black text-black">
                    <CountNumber value="40" />
                    000 BDT
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="border-t border-white/10 pt-5"
                >
                  <p className="text-bg-blue font-bold text-sm uppercase tracking-wider mb-1">
                    Booking Money
                  </p>
                  <p className="text-3xl font-black text-black">
                    {" "}
                    <CountNumber value="30" />%
                  </p>
                  <p className="text-black text-xs mt-2">
                    Secure your premium unit today
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AtAGlance;
