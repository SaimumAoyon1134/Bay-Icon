import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "motion/react";
import BayIconImage from "../assets/img_gallery/imgg2.jpeg";
import advImage from "../assets/adv.png";

export const AtAGlance = () => {
  const position: [number, number] = [21.4138, 91.9836];

  return (
    <section className="relative overflow-hidden bg-primary px-6 py-24 md:px-10">
      {/* Background glows */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#a7893f]/15 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-black tracking-tight md:text-6xl text-secondary-light"
          >
            Bay Icon At A Glance
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/80"
          >
            Discover the essence of luxury hospitality at Kolatoli, Marine Drive
            Road, Cox's Bazar — where premium architecture meets world-class
            amenities.
          </motion.p>
        </motion.div>

        {/* Section 1: About Bay Icon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-16 grid items-center gap-8 md:grid-cols-2"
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
              src={BayIconImage}
              alt="Bay Icon Luxury"
              className="relative rounded-l-4xl border border-white/10 shadow-2xl h-96 object-cover w-full"
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">
                About Bay Icon
              </h3>
              <p className="text-white/80 leading-8">
                Bay Icon is a premium hospitality tower redefining luxury living
                on Cox's Bazar's most prestigious coastline. Our visionary
                design by Interspace Ltd combines architectural excellence with
                sustainable innovation, creating a landmark destination for
                discerning investors and travelers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#a7893f]/30 bg-[#a7893f]/10 p-5 backdrop-blur-md hover:bg-[#a7893f]/15 transition">
                <p className="text-sm text-white/70">Architectural Partner</p>
                <p className="font-bold text-[#f4d98a] mt-1">Interspace Ltd</p>
              </div>
              <div className="rounded-2xl border border-[#a7893f]/30 bg-[#a7893f]/10 p-5 backdrop-blur-md hover:bg-[#a7893f]/15 transition">
                <p className="text-sm text-white/70">Location Category</p>
                <p className="font-bold text-[#f4d98a] mt-1">
                  Beachfront Luxury
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Section 2: Location */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-16 grid items-center gap-8 md:grid-cols-2"
        >
          {/* Left: Location Info */}
          <motion.div
            initial={{ opacity: 0, x: -100, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 order-2 md:order-1"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">
                Prime Location
              </h3>
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#a7893f]/30 bg-[#a7893f]/10 p-6 backdrop-blur-md">
                  <p className="text-sm text-white/70 uppercase tracking-widest">
                    Address
                  </p>
                  <p className="font-bold text-white mt-2">
                    Kolatoli, Marine Drive Road
                  </p>
                  <p className="text-white/80 mt-1">Cox's Bazar, Bangladesh</p>
                </div>

                <div className="rounded-2xl border border-[#a7893f]/30 bg-[#a7893f]/10 p-6 backdrop-blur-md">
                  <p className="text-sm text-white/70 uppercase tracking-widest">
                    Coordinates
                  </p>
                  <p className="font-bold text-white mt-2">
                    21.4138°N, 91.9836°E
                  </p>
                  <p className="text-white/80 mt-1">Beachfront Peninsula</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Map */}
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

        {/* Section 3: Fixed Price & Plans */}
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
            <h3 className="text-3xl font-bold text-white">Investment Plans</h3>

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
                    className="inline-block px-3 py-1 rounded-full bg-[#f4d98a]/20 text-[#f4d98a] text-xs font-bold uppercase tracking-widest"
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
                  <p className="text-[#f4d98a] font-bold text-sm uppercase tracking-wider mb-1">
                    Price per SFT.
                  </p>
                  <p className="text-4xl font-black text-black">40,000 BDT</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="border-t border-white/10 pt-5"
                >
                  <p className="text-[#f4d98a] font-bold text-sm uppercase tracking-wider mb-1">
                    Booking Money
                  </p>
                  <p className="text-3xl font-black text-white">30%</p>
                  <p className="text-white/60 text-xs mt-2">
                    Secure your premium unit today
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Payment Plans */}
            <div className="space-y-4">
              {/* Plan 1 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md hover:bg-white/8 transition"
              >
                <h4 className="font-bold text-[#f4d98a] uppercase tracking-wider text-sm">
                  The Max Saver (Lump Sum)
                </h4>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  <p>
                    🎁 <span className="font-semibold">Discount:</span> 20% OFF
                    total price
                  </p>
                  <p>
                    💰 <span className="font-semibold">Upfront:</span> 60% Down
                    Payment
                  </p>
                  <p>
                    📅 <span className="font-semibold">Term:</span> 6 Monthly
                    Installments
                  </p>
                </div>
              </motion.div>

              {/* Plan 2 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md hover:bg-white/8 transition"
              >
                <h4 className="font-bold text-[#f4d98a] uppercase tracking-wider text-sm">
                  The Smart Investor (24 Months)
                </h4>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  <p>
                    🎁 <span className="font-semibold">Discount:</span> 15% OFF
                    total price
                  </p>
                  <p>
                    💰 <span className="font-semibold">Upfront:</span> 1/3 Down
                    Payment
                  </p>
                  <p>
                    📅 <span className="font-semibold">Term:</span> 24 Monthly
                    Installments
                  </p>
                </div>
              </motion.div>

              {/* Plan 3 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md hover:bg-white/8 transition"
              >
                <h4 className="font-bold text-[#f4d98a] uppercase tracking-wider text-sm">
                  The Flexible Plan (36 Months)
                </h4>
                <div className="mt-3 space-y-2 text-sm text-white/80">
                  <p>
                    🎁 <span className="font-semibold">Discount:</span> 10% OFF
                    total price
                  </p>
                  <p>
                    💰 <span className="font-semibold">Upfront:</span> 1/3 Down
                    Payment
                  </p>
                  <p>
                    📅 <span className="font-semibold">Term:</span> 36 Monthly
                    Installments
                  </p>
                </div>
              </motion.div>

              <p className="text-xs text-white/50 pt-4 border-t border-white/10">
                ⸻ Bay Icon reserves the right to change prices at any time.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AtAGlance;
