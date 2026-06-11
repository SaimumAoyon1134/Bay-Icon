import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import img1 from "../assets/img_gallery/imgg5.jpeg";
import img2 from "../assets/04.jpeg";
import FAQ from "./FAQ_Sugandha";
const highlights = [
  { label: "Name", value: "Bay Icon" },
  { label: "Type", value: "Commercial Space & 5 Star Luxury Hotel" },
  {
    label: "Address",
    value:
      "Plot No #03 & 04. Road #01, Sugandha point, Cox's Bazar, Bangladesh",
  },
  { label: "Land Area", value: "105 Decimal Land" },
  { label: "Land Orientation", value: "West Facing" },
  { label: "Architectural Consultant", value: "Inter Space Limited" },
  { label: "Structural Consultant", value: "Tarifur Rahman Siddique" },
  { label: "EME Consultant", value: "Abdullah Al Hossain Chowdhury (Rizvi)" },
  { label: "Front Road", value: "80-feet Wide Marine Drive Road" },
  { label: "Number of Floors", value: "B+G+13" },
];

const stats = [
  { value: "150", unit: "Decimals", label: "Prime Land" },
  { value: "5★", unit: "", label: "Star Luxury Hotel" },
  { value: "B+G+13", unit: "", label: "Floors" },
  { value: "80ft", unit: "", label: "Marine Drive Access" },
];

const features = [
  {
    icon: "https://img.icons8.com/?size=100&id=44HfKpSBCevn&format=png&color=000000",
    title: "Oceanfront Views",
    desc: "Sweeping panoramic vistas of the world's longest sea beach directly from every floor.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=VOdw2RRKWjOf&format=png&color=000000",
    title: "Government Land",
    desc: "205 decimals of rare government-allotted land—a secure and prestigious asset in Cox's Bazar.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=99366&format=png&color=000000",
    title: "Marine Drive Access",
    desc: "Exclusive frontage on the iconic Kolatoli Marine Drive with an 80-foot wide boulevard.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=118342&format=png&color=000000",
    title: "Investment Grade",
    desc: "A landmark hospitality project offering long-term value in Bangladesh's top tourist destination.",
  },
];

// Animated counter hook
function useCounter(target: number, duration = 2000, inView = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

function StatCard({
  value,
  unit,
  label,
  index,
}: {
  value: string;
  unit: string;
  label: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const isNumber = !isNaN(Number(value));
  const count = useCounter(isNumber ? Number(value) : 0, 2000, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true }}
      className="relative group"
    >
      <div className="relative border border-[#c9a84c]/30 bg-bg-blue/80 hover:bg-bg-blue/90 rounded m-1 p-8 overflow-hidden hover:border-[#c9a84c]/70 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-0 left-0 w-8 h-[2px] bg-[#c9a84c]" />
        <div className="absolute top-0 left-0 w-[2px] h-8 bg-[#c9a84c]" />
        <div className="absolute bottom-0 right-0 w-8 h-[2px] bg-[#c9a84c]" />
        <div className="absolute bottom-0 right-0 w-[2px] h-8 bg-[#c9a84c]" />
        <div
          className="md:text-4xl font-light text-[#c9a84c] tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {isNumber ? count : value} {unit}
        </div>
        <div className="text-white text-xs uppercase tracking-[0.3em] mt-3 font-light">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

function HighlightRow({
  label,
  value,
  index,
}: {
  label: string;
  value: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
      viewport={{ once: true }}
      className="group flex items-start py-5 border-b border-white/5 hover:border-[#c9a84c]/30 transition-all duration-300"
    >
      <div className="w-5/12 text-secondary   tracking-wide uppercase">
        {label}
      </div>
      <div className="w-1/12 text-black opacity-60">·</div>
      <div className="w-6/12 text-black font-bold group-hover:text-[#c9a84c] transition-colors duration-300">
        {value}
      </div>
    </motion.div>
  );
}

// Floating orb background
function OrbBg() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export const Home_Sugandha = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen  overflow-x-hidden">
      <style>{`
       
        body { margin: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #c9a84c; }
      `}</style>

      <OrbBg />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#080808]/98 z-40 flex flex-col items-center justify-center gap-8"
          >
            {["Overview", "Highlights", "Features", "Contact"].map(
              (item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-3xl font-light text-white/70 hover:text-[#c9a84c] transition-colors"
                >
                  {item}
                </motion.a>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {/* ──── MARQUEE BAND ──── */}
      <div className="relative z-10 py-8 bg-[#c9a84c] overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {Array(6)
            .fill(
              "BAY ICON · SUGANDHA MARINE DRIVE · COX'S BAZAR · LUXURY HOTEL · 5 STAR · ",
            )
            .map((text, i) => (
              <span
                key={i}
                className="text-[#080808] text-sm font-medium tracking-[0.2em] mr-8"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                {text}
              </span>
            ))}
        </motion.div>
      </div>

      {/* ──── HERO ──── */}
      <section
        id="overview"
        className="relative min-h-screen flex items-center shadow-2xl shadow-bg-blue justify-center overflow-hidden"
      >
        {/* Dynamic hero image background */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.16 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <img
            src={img1}
            alt="Bay Icon Kolatoli"
            className="w-full h-full object-cover "
          />
        </motion.div>

        {/* Premium dark overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-bg-blue/10 via-bg-blue/70 to-bg-blue" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-bg-blue/50 via-bg-primary/10 to-transparent" />

        {/* Architectural grid background */}
        <div
          className="absolute inset-0 z-[3]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Dynamic golden glow */}
        <motion.div
          animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[8%] top-[18%] z-[4] w-[280px] h-[280px] rounded-full blur-3xl bg-[#c9a84c]/20"
        />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-1/3 z-[5] w-px h-full bg-gradient-to-b from-transparent via-[#c9a84c]/25 to-transparent" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-8 max-w-5xl mx-auto"
        >
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.8em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-white font-bold text-[10px] uppercase mb-8 tracking-[0.4em]"
          >
            Sugandha Marine Drive · Cox's Bazar
          </motion.div>

          {/* Main title */}
          <div className="overflow-hidden mb-4 flex justify-center">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-7xl md:text-[120px] font-light text-white leading-none drop-shadow-[0_8px_40px_rgba(0,0,0,0.65)]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                letterSpacing: "-0.02em",
              }}
            >
              Bay
            </motion.h1>
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-7xl md:text-[120px] font-light italic text-[#c9a84c] leading-none drop-shadow-[0_8px_40px_rgba(0,0,0,0.65)]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                letterSpacing: "-0.02em",
              }}
            >
              Icon
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-24 h-px bg-[#c9a84c] mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-white text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          >
            A world-class 5-star luxury hotel where the unmatched charm of Cox's
            Bazar meets timeless elegance — set along the world's longest sea
            beach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <a
              href="#highlights"
              className="px-10 py-4 border border-[#c9a84c] text-[#c9a84c] text-xs uppercase tracking-[0.3em] bg-bg-blue/25 backdrop-blur-sm hover:bg-[#c9a84c] hover:text-[#080808] transition-all duration-500"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Explore Project
            </a>
            <a
              href="#features"
              className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white/75 text-xs uppercase tracking-[0.3em] hover:text-white hover:bg-secondary transition-all duration-500 border border-white/15"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              View Features
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom image card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute right-10 bottom-16 z-10 w-[260px] border border-[#c9a84c]/30 bg-bg-blue/50 backdrop-blur-md p-3"
        >
          <div className="relative overflow-hidden h-[160px]">
            <motion.img
              src={img1}
              alt="Kolatoli Marine Drive preview"
              className="w-full h-full object-cover"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-blue/80 to-transparent" />
            <div className="absolute left-4 bottom-4">
              <div
                className="text-[#c9a84c] text-[10px] uppercase tracking-[0.25em]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Marine Drive
              </div>
              <div className="text-white text-lg font-light">Sugandha</div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span
            className="text-white text-[9px] uppercase tracking-[0.4em]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-[#c9a84c]/70 to-transparent"
          />
        </motion.div>
      </section>

      {/* ──── STATS BAND ──── */}
      <section className="relative z-10 py-4 bg-white ">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px ">
            {stats.map((s, i) => (
              <StatCard key={i} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ──── INTRO SECTION ──── */}
      <section className="relative z-10 py-32 px-8 bg-primary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <div
              className="text-[#c9a84c] text-[10px] uppercase tracking-[0.4em] mb-6"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              — About the Project
            </div>
            <h2
              className="text-5xl md:text-6xl font-light text-bg-blue leading-tight mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Where Luxury
              <br />
              <em className="text-[#c9a84c]">Meets the Sea</em>
            </h2>
            <div className="w-16 h-2px bg-[#c9a84c]/50 mb-8" />
            <p
              className="text-black leading-relaxed text-base font-light"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Positioned in the heart of one of Bangladesh's most celebrated
              destinations, Bay Icon stands on 150 decimals of
              government-allotted land — a rare and valuable asset in a prime
              location.
            </p>
            <p
              className="text-black leading-relaxed text-base font-light mt-4"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              More than just a landmark hospitality project, it is a powerful
              investment opportunity in an area where demand, visibility, and
              long-term value continue to grow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Decorative architectural frame */}
            <div className="relative border  border-[#c9a84c]/20 p-10">
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#c9a84c]/10" />
              <div>
                <img src={img1} alt="" className="rounded-2xl " />
              </div>
            </div>
            {/* Corner decorations */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#c9a84c]" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#c9a84c]" />
          </motion.div>
        </div>
      </section>

      {/* ──── FEATURES ──── */}
      <section id="features" className="relative z-10 py-24 bg-primary">
        <div className="max-w-6xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="text-[#c9a84c]  uppercase tracking-[0.4em] mb-4">
              — Key Distinctions
            </div>
            <h2 className="text-5xl font-light text-bg-blue">
              Why Bay <em className="text-[#c9a84c]">Icon Sugandha</em>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-secondary/20 ">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="group  p-10 hover:bg-bg-blue/70 text-secondary transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute bottom-0 left-0 w-full h-px bg-[#c9a84c] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="text-3xl mb-6">
                  <img src={f.icon} alt="" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className=" text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── PROJECT HIGHLIGHTS ──── */}
      <section
        id="highlights"
        className="relative z-10 flex align-center bg-white py-32 md:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl text-bg-blue">
              Project <em className="text-[#c9a84c]">Highlights</em>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Left accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#c9a84c]/60 via-[#c9a84c]/20 to-transparent" />
            <div className="pl-8">
              {highlights.map((h, i) => (
                <HighlightRow key={i} {...h} index={i} />
              ))}
            </div>
          </div>
        </div>
        <div className="hidden lg:flex ">
          <img src={img2} alt="" className="w-[800px] rounded-3xl" />
        </div>
      </section>

      {/* ──── CONTACT / CTA ──── */}
      <section
        id="contact"
        className="relative z-10 py-32 px-8 bg-bg-blue text-center"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="text-[200px] font-light text-white/[0.02] select-none"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            ICON
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto"
        >
          <div
            className="text-[#c9a84c] text-[10px] uppercase tracking-[0.4em] mb-6"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            — Get In Touch
          </div>
          <h2
            className="text-5xl md:text-7xl font-light text-white mb-8 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Invest in
            <br />
            <em className="text-[#c9a84c]">Excellence</em>
          </h2>
          <p
            className="text-white/40 mb-12 text-lg font-light"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Secure your stake in Bangladesh's most prestigious coastal
            development.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:info@theBay Icon.com"
              className="px-12 py-5 bg-[#c9a84c] text-[#080808] text-xs uppercase tracking-[0.3em] hover:bg-[#e0bc60] transition-all duration-300 font-medium"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              info@theBay Icon.com
            </a>
            <a
              href="https://www.theBay Icon.com"
              className="px-12 py-5 border border-white/20 text-white/60 text-xs uppercase tracking-[0.3em] hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              www.theBay Icon.com
            </a>
          </div>
        </motion.div>
      </section>
      <FAQ />
      {/* ──── FOOTER ──── */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div
            className="text-white/20 text-xs tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            © 2025 Bay Icon · All Rights Reserved
          </div>
          <div className="flex items-center gap-2">
            <span
              className="text-[#c9a84c] text-lg font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Bay Icon
            </span>
            <span className="text-black text-xs">·</span>
            <span
              className="text-black text-xs tracking-widest uppercase"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Sugandha, Cox's Bazar
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home_Sugandha;
