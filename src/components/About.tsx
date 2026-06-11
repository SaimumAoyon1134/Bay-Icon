import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import aboutImage from "../assets/The BayIcon.png";

// ── Animated counter ──────────────────────────────────────────────────────────
const CountUp = ({
  to,
  suffix = "",
  duration = 2200,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

// ── Membership tiers ──────────────────────────────────────────────────────────
const tiers = [
  { name: "Silver", discount: "45%", nights: 2, referral: "5%" },
  { name: "Gold", discount: "50%", nights: 2, referral: "7.5%" },
  { name: "Elite", discount: "55%", nights: 3, referral: "10%" },
  { name: "Signature", discount: "60%", nights: 6, referral: "12.5%" },
  { name: "Royal", discount: "70%", nights: 9, referral: "15%" },
  { name: "Icon", discount: "80%", nights: 12, referral: "15%" },
];

const tierColors: Record<string, string> = {
  Silver: "#a8b0b8",
  Gold: "#c9a84c",
  Elite: "#7c5cbf",
  Signature: "#2aab7f",
  Royal: "#4a90d9",
  Icon: "#e67e3c",
};

// ── Plans ─────────────────────────────────────────────────────────────────────
const plans = [
  {
    name: "Max Saver",
    subtitle: "Lump Sum",
    discount: "20%",
    down: "60%",
    installments: "6 Monthly",
    color: "#c9a84c",
  },
  {
    name: "Smart Investor",
    subtitle: "Best Value",
    discount: "15%",
    down: "1/3",
    installments: "24 Monthly",
    color: "#4a90d9",
  },
  {
    name: "Flexible Plan",
    subtitle: "Easy Entry",
    discount: "10%",
    down: "1/3",
    installments: "36 Monthly",
    color: "#2aab7f",
  },
];

// ── Stats ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: 662, suffix: "", label: "Guest Rooms", sub: "Largest in category" },
  { value: 181, suffix: "ft", label: "Tower Height", sub: "Tallest resort" },
  { value: 55, suffix: "%", label: "Green Space", sub: "Eco commitment" },
  { value: 98, suffix: "%", label: "Satisfaction", sub: "Target rate" },
];

// ── Decorative SVG wave ───────────────────────────────────────────────────────
const WaveAccent = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 120 12"
    className="w-24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 6 Q15 0 30 6 Q45 12 60 6 Q75 0 90 6 Q105 12 120 6"
      stroke={color}
      strokeWidth="1.5"
      fill="none"
      opacity="0.6"
    />
  </svg>
);

// ── Section label ─────────────────────────────────────────────────────────────
const SectionLabel = ({ text }: { text: string }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="flex items-center gap-3 mb-4"
  >
    <div className="w-6 h-px bg-[#c9a84c]" />
    <span
      className="uppercase tracking-[0.4em] text-[#c9a84c]"
      style={{ fontFamily: "'Jost', sans-serif" }}
    >
      {text}
    </span>
  </motion.div>
);

// ── Main Component ────────────────────────────────────────────────────────────
export const About = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      className="relative overflow-hidden bg-white text-black"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #c9a84c; }
      `}</style>

      {/* ── Global bg texture ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.025) 1px,transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* ════════════════════════════════════════════════════════════════════
          BLOCK 1 — HERO / ABOUT
      ════════════════════════════════════════════════════════════════════ */}
      <div
        ref={heroRef}
        className="relative bg-white z-10 max-w-7xl mx-auto px-6 md:px-14 py-24 md:py-32"
      >
      
          <div className="grid lg:grid-cols-2 gap-16 relative items-start">
  {/* Image column */}
  <motion.div
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    className="lg:sticky lg:top-24 self-start"
  >
            {/* Rotating ring behind image */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-[2.5rem]  border-3 border-dashed border-[#c9a84c]/20"
            />

          
         

            <motion.div
              style={{ y: imgY }}
              className="relative overflow-hidden rounded-[2rem] border border-[#c9a84c]/25"
            >
              {/* Corner accents */}
              {["tl", "tr", "bl", "br"].map((pos) => (
                <div
                  key={pos}
                  className="absolute z-20 w-5 h-5"
                  style={{
                    top: pos.startsWith("t") ? 16 : "auto",
                    bottom: pos.startsWith("b") ? 16 : "auto",
                    left: pos.endsWith("l") ? 16 : "auto",
                    right: pos.endsWith("r") ? 16 : "auto",
                    borderTop: pos.startsWith("t") ? "2px solid #c9a84c" : "none",
                    borderBottom: pos.startsWith("b") ? "2px solid #c9a84c" : "none",
                    borderLeft: pos.endsWith("l") ? "2px solid #c9a84c" : "none",
                    borderRight: pos.endsWith("r") ? "2px solid #c9a84c" : "none",
                  }}
                />
              ))}

              <img
                src={aboutImage}
                alt="Bay Icon Hotel"
                className="w-full object-cover lg:h-[560px]"
                
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-6 left-6 right-6 hidden md:flex items-center justify-between"
              >
                <div>
           
                  <div className="text-black text-lg font-light mt-0.5">
                    Cox's Bazar, Bangladesh
                  </div>
                </div>
                <div
                  className="px-4 py-2 border border-[#c9a84c]/50 text-[#c9a84c] text-xs uppercase tracking-widest"
                  style={{ fontFamily: "'Jost',sans-serif" }}
                >
                  5★
                </div>
              </motion.div>
            </motion.div>

            {/* Floating stat pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, type: "spring", stiffness: 200 }}
              className="absolute -right-6 top-1/3 -translate-y-1/2 bg-bg-blue hidden lg:block"
            >
              <div
                className="px-5 py-4 border border-[#c9a84c]/30 text-center"
                style={{
                 
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  className="text-3xl font-light text-[#c9a84c]"
                  style={{ fontFamily: "'Cormorant Garamond',serif" }}
                >
                  15%–25%
                </div>
                <div
                  className="text-[9px] uppercase tracking-[.25em] text-white mt-1"
                  style={{ fontFamily: "'Jost',sans-serif" }}
                >
                  Annual Returns
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel text="About Bay Icon" />

            <h2
              className="text-5xl md:text-6xl font-bold leading-tight mb-6"
              
            >
              Redefining Luxury<br />
              <em className="text-[#c9a84c] italic">Hospitality</em>
            </h2>

            <WaveAccent color="#c9a84c" />

            <p
              className="mt-6 text-xl leading-relaxed text-black"
              style={{ fontFamily: "'Jost',sans-serif", letterSpacing: ".02em" }}
            >
              BayIcon is a premium hospitality and investment destination designed to deliver world-class comfort, sophisticated lifestyle experiences, and long-term value for visionary investors — strategically located in the heart of Cox's Bazar.
            </p>

            {/* Vision & Mission cards */}
            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Our Vision",
                  text: "To establish the definitive pinnacle of ultra-luxury hospitality in South Asia—a landmark destination that redefines the Cox's Bazar skyline, where the breathtaking beauty of the coast seamlessly blends with world-class elegance, exceptional service, and unforgettable guest experiences.",
                },
                {
                  title: "Our Mission",
                  text: "To create a world-class, sensory-rich sanctuary for global travelers while delivering a secure, sustainable, and high-yield investment opportunity for our partners. Through architectural excellence, personalized hospitality, and a steadfast commitment to preserving 55% green space, we strive to set new standards in luxury, sustainability, and value creation, building upon the trusted legacy of Pushpodhara.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                  className="group relative pl-6 py-4 border-l-2 border-[#c9a84c]/40 hover:border-[#c9a84c] transition-colors duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg,rgba(201,168,76,0.04) 0%,transparent 80%)",
                  }}
                >
                  <h3
                    className="text-bg-blue mb-2 group-hover:text-[#c9a84c] transition-colors duration-300"
                    style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className=" leading-relaxed text-black"
              
                  >
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* MD Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 relative p-6 overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg,rgba(201,168,76,0.07) 0%,transparent 70%)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              <div
                className="absolute top-0 left-0 w-8 h-[2px] bg-[#c9a84c]"
              />
              <div
                className="absolute bottom-0 right-0 w-8 h-[2px] bg-[#c9a84c]"
              />
              {/* Quote mark */}
              <svg
                width="28"
                height="20"
                viewBox="0 0 32 24"
                fill="none"
                className="mb-3"
              >
                <path
                  d="M0 24V14.4C0 10.56 1.04 7.28 3.12 4.56C5.28 1.84 8.24.24 12 0L13.44 2.64C11.04 3.28 9.12 4.56 7.68 6.48C6.32 8.32 5.68 10.4 5.76 12.72H11.52V24H0ZM18.48 24V14.4C18.48 10.56 19.52 7.28 21.6 4.56C23.76 1.84 26.72.24 30.48 0L31.92 2.64C29.52 3.28 27.6 4.56 26.16 6.48C24.8 8.32 24.16 10.4 24.24 12.72H30V24H18.48Z"
                  fill="#c9a84c"
                  fillOpacity="0.45"
                />
              </svg>
              <p
                className=" leading-relaxed text-black text-xl italic"
                
              >
        Bay Icon is born from a bold ambition—to elevate Bangladesh’s hospitality industry to international standards. More than just a resort, Bay Icon is an architectural masterpiece designed to offer world-class comfort, luxury, and unforgettable experiences. It stands as a sanctuary for guests seeking relaxation and excellence, while creating sustainable value and long-term growth for our stakeholders. Welcome to a legacy where exceptional lifestyle experiences meet sound investment and visionary hospitality.
              </p>
              <div
                className="mt-3 font-extrabold text-[#c9a84c]"
            
              >
                — Md. Hasebul Haque, Managing Director
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          BLOCK 2 — STATS
      ════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10  border-y border-white/5 py-0">
        <div className="max-w-7xl mx-auto px-6 md:px-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="group relative bg-bg-blue/70 px-8 py-10 hover:bg-[#111] transition-colors duration-400 overflow-hidden"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center,rgba(201,168,76,0.06) 0%,transparent 70%)",
                  }}
                />
                <div className="absolute top-0 left-0 w-6 h-[2px] bg-[#c9a84c]" />
                <div className="absolute top-0 left-0 w-[2px] h-6 bg-[#c9a84c]" />

                <div
                  className="text-4xl md:text-5xl font-light text-[#c9a84c]"
                  style={{ fontFamily: "'Cormorant Garamond',serif" }}
                >
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div
                  className="mt-2 text-white font-light"
                
                >
                  {s.label}
                </div>
                <div
                  className="mt-1 text-white text-[10px] uppercase tracking-widest"
                  style={{ fontFamily: "'Jost',sans-serif" }}
                >
                  {s.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          BLOCK 3 — INVESTMENT CASE
      ════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <SectionLabel text="The Investment Case" />
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl  mb-4 leading-tight"
        
            >
              Engineered <em className="text-[#c9a84c] italic">Wealth</em>
            </motion.h2>
            <WaveAccent color="#c9a84c" />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6  leading-relaxed text-black"
          
            >
              Moving beyond traditional property ownership, Bay Icon offers a unique{" "}
              <span className="text-[#c9a84c]">"Hands-Free" Management Model</span> — allowing
              investors to enjoy the benefits of ownership without the challenges of day-to-day
              operations.
            </motion.p>

            {/* Key benefits */}
            {[
              {
                title: "Rental Pool Advantage",
                body: "With tourism expected to reach 1 crore annual visitors by 2030, our model is projected to generate 15%–25% yearly revenue returns for owners.",
                icon: "https://img.icons8.com/?size=100&id=ss7QHj6ZWzF2&format=png&color=000000",
              },
              {
                title: "Asset Security",
                body: "Your investment is backed by 100% authentic, government-allotted land deeds — a permanent, high-value asset you can pass down through generations.",
                icon: "https://img.icons8.com/?size=100&id=878&format=png&color=000000",
              },
              {
                title: "Unmatched Scale",
                body: "662 guest rooms across 181ft of height — the largest and tallest resort in the category, with 55% green-space coverage and minimal carbon footprint.",
                icon: "https://img.icons8.com/?size=100&id=57152&format=png&color=000000",
              },
              {
                title: "Spiritual Inclusion",
                body: "The first 5-star resort with dedicated prayer halls (220+ capacity) and private ablution facilities — an inclusive sanctuary for every guest.",
                icon: "https://img.icons8.com/?size=100&id=fTCRqxXo69RE&format=png&color=000000",
              },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * i + 0.3 }}
                className="group mt-5 flex gap-4 p-5 border border-white/5 hover:border-[#c9a84c]/30 transition-all duration-400"
                style={{
                  background:
                    "linear-gradient(135deg,rgba(255,255,255,0.02) 0%,transparent 100%)",
                }}
              >
               <div>
                <img src={b.icon} className="" alt="" />
               </div>
                <div>
                  <div
                    className="text-bg-blue font-bold  mb-1 group-hover:text-[#c9a84c] transition-colors duration-300"
                
                  >
                    {b.title}
                  </div>
                  <p
                    className="leading-relaxed text-black"
                    style={{ fontFamily: "'Jost',sans-serif" }}
                  >
                    {b.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right — Payment plans */}
          <div>
            <SectionLabel text="Flexible Ownership" />
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl  mb-4 leading-tight"
       
            >
              Payment <em className="text-[#c9a84c] italic">Plans</em>
            </motion.h2>
            <WaveAccent color="#c9a84c" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 mb-6 inline-flex items-center gap-2 px-4 py-2 border border-[#c9a84c]/30 text-bg-blue text-xl font-bold uppercase tracking-widest"
         
            >
              Price per SFT: 40,000 BDT
            </motion.div>

            <div className="space-y-4">
              {plans.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 * i + 0.3 }}
                  className="group relative overflow-hidden p-6 border border-white/8 hover:border-opacity-60 transition-all duration-500"
                  style={{
                    borderColor: `${p.color}20`,
                    background: `linear-gradient(135deg,${p.color}06 0%,transparent 70%)`,
                  }}
                >
                  {/* Hover fill */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg,${p.color}0d 0%,transparent 70%)`,
                    }}
                  />
                  <div
                    className="absolute top-0 left-0 h-full w-[2px] transition-all duration-300"
                    style={{ background: p.color }}
                  />

                  <div className="relative flex items-start justify-between flex-wrap gap-3">
                    <div>
                      <div
                        className="text-bg-blue text-xl "
                      
                      >
                        {p.name}
                      </div>
                      <div
                        className="uppercase tracking-[.25em] mt-0.5"
                        style={{ color: p.color, fontFamily: "'Jost',sans-serif" }}
                      >
                        {p.subtitle}
                      </div>
                    </div>
                    <div
                      className="text-3xl "
                      style={{ color: p.color, fontFamily: "'Cormorant Garamond',serif" }}
                    >
                      {p.discount}
                      <span
                        className="text-sm ml-1 opacity-70"
                        style={{ fontFamily: "'Jost',sans-serif" }}
                      >
                        off
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-4 flex gap-6 flex-wrap">
                    {[
                      { k: "Down Payment", v: p.down },
                      { k: "Installments", v: p.installments },
                    ].map((item) => (
                      <div key={item.k}>
                        <div
                          className=" uppercase tracking-widest text-bg-blue"
                          style={{ fontFamily: "'Jost',sans-serif" }}
                        >
                          {item.k}
                        </div>
                        <div
                          className="text-black text-sm mt-0.5"
                          style={{ fontFamily: "'Jost',sans-serif" }}
                        >
                          {item.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          BLOCK 4 — MEMBERSHIP TIERS
      ════════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 bg-primary border-t border-white/5 py-24 px-6 md:px-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel text="Exclusive Inner Circle" />
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5x"
             
            >
              Club Membership <em className="text-[#c9a84c] italic">Tiers</em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 text-black max-w-2xl mx-auto"
              style={{ fontFamily: "'Jost',sans-serif", lineHeight: 1.9 }}
            >
              Ownership grants access to our exclusive Inner Circle — personal discounts, complimentary stays, and referral rewards. Members also enjoy 20%–40% discounts across all Pushpodhara Group projects.
            </motion.p>
          </div>

          {/* Tier cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {tiers.map((t, i) => {
              const c = tierColors[t.name];
              return (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative p-5 text-center border transition-all duration-400 overflow-hidden cursor-default"
                  style={{
                    borderColor: `${c}30`,
                    background: `linear-gradient(160deg,${c}08 0%,transparent 60%)`,
                  }}
                >
                  {/* Top line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
                    style={{ background: c }}
                  />

                  {/* Glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%,${c}18 0%,transparent 65%)`,
                    }}
                  />

                  <div
                    className="text-base font-light mb-3 relative"
                    style={{ color: c, fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem" }}
                  >
                    {t.name}
                  </div>

                  <div
                    className="text-3xl font-bold relative"
                    style={{ color: c, fontFamily: "'Cormorant Garamond',serif" }}
                  >
                    {t.discount}
                  </div>
                  <div
                    className="text-[9px] uppercase tracking-widest text-black mt-0.5 mb-4"
                    style={{ fontFamily: "'Jost',sans-serif" }}
                  >
                    Personal Disc.
                  </div>

                  <div className="space-y-2 relative">
                    <div>
                      <div
                        className="text-black "
                        style={{ fontFamily: "'Cormorant Garamond',serif" }}
                      >
                        {t.nights} Nights
                      </div>
                      <div
                        className="text-[9px] text-black uppercase tracking-wider"
                        style={{ fontFamily: "'Jost',sans-serif" }}
                      >
                        Comp / Year
                      </div>
                    </div>
                    <div>
                      <div
                        className="text-black text-xl"
                       
                      >
                        {t.referral}
                      </div>
                      <div
                        className=" text-black uppercase tracking-wider"
                        style={{ fontFamily: "'Jost',sans-serif" }}
                      >
                        Referral
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default About;