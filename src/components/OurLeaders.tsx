import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import chairman from "../assets/leaders   /Syed Alinur Islam.jpg";
import md from "../assets/leaders   /MD. Hasebul Haque.jpg";
import dmd from "../assets/leaders   /julfikar ali sir .jpeg";
import df from "../assets/leaders   /Mohammad Mominul Islam.jpg";
import dp from "../assets/leaders   /redowan sir .jpeg";
import d1 from "../assets/leaders   /MD. Atikur Rahman Minto.jpeg";
import d2 from "../assets/leaders   /rana.jpeg";
import moin from "../assets/leaders   /moyenuddin.jpeg";
// ─── DATA ────────────────────────────────────────────────────────────────────
const leaders = [
  {
    id: 1,
    name: "Syed Alinur Islam",
    image: chairman,
    designation: "Chairman",
    contact: "01707-969696",
    email: "chairman@theBay Icon.com",
    initial: "SA",
    color: "#c9a84c",
    speech:
      "Our vision for Bay Icon is to set a new benchmark for luxury hospitality in Bangladesh. We are committed to creating a landmark that will stand the test of time — a symbol of excellence, elegance, and enduring prosperity.",
  },
  {
    id: 2,
    name: "Md. Hasebul Haque",
    image: md,
    designation: "Managing Director",
    contact: "01707-077862",
    email: "md@theBay Icon.com",
    initial: "MH",
    color: "#4a90d9",
    speech:
      "Bay Icon is born from a bold ambition: to elevate Bangladesh's hospitality to international shores. We did not build just another resort; we envisioned an architectural masterpiece that serves as a sanctuary for citizens and a fortress of wealth for our stakeholders. Welcome to a legacy where your lifestyle matches your financial wisdom.",
  },
  {
    id: 3,
    name: "Mohammad Julfiker Ali",
    image: dmd,
    designation: "Deputy Managing Director",
    contact: "07175-578056",
    email: "dmd@theBay Icon.com",
    initial: "MJ",
    color: "#7c5cbf",
    speech:
      "At Bay Icon, every detail is crafted with intention. From structural integrity to guest experience, we are building something that future generations will look up to with pride. This is not just a hotel — it is a promise to Bangladesh.",
  },
  {
    id: 4,
    name: "Md. Moyenuddin Khan",
    image: moin,
    designation: "Vice Chairman",
    contact: "01777-750948",
    email: "vc@theBay Icon.com",
    initial: "MM",
    color: "#2aab7f",
    speech:
      "We chose Kolatoli Marine Drive for its unparalleled natural beauty and strategic value. Bay Icon will transform this coastal gem into a world-class destination, attracting investors and guests from across the globe.",
  },
  {
    id: 5,
    name: "Mohammad Mominul Islam",
    image: df,
    designation: "Director – Finance",
    contact: "01820-144848",
    email: "finance@theBay Icon.com",
    initial: "MI",
    color: "#e67e3c",
    speech:
      "Sound financial architecture underpins every brick of Bay Icon. Our investment model is designed for long-term resilience and sustainable returns. Stakeholders can be confident that their trust is in the safest possible hands.",
  },
  {
    id: 6,
    name: "Mohammad Reduan",
    image: dp,
    designation: "Director – Procurement",
    contact: "01875-585760",
    email: "procurement@theBay Icon.com",
    initial: "MR",
    color: "#c0392b",
    speech:
      "Every material, every supplier, every process at Bay Icon meets the highest international standards. Our procurement philosophy is simple: quality is non-negotiable when building a legacy.",
  },
  {
    id: 7,
    name: "Mohammad Atikur Rahman",
    image: d1,
    designation: "Director",
    contact: "01711-870259",
    email: "director@theBay Icon.com",
    initial: "MA",
    color: "#1a7a8a",
    speech:
      "Bay Icon represents the collective ambition of a dedicated team. We are proud to be part of a project that will shape Cox's Bazar's skyline and elevate the nation's hospitality industry on the world stage.",
  },
  {
    id: 8,
    name: "Jahid Amir Dovash (Rana)",
    image: d2,
    designation: "Director",
    contact: "",
    email: "director2@theBay Icon.com",
    initial: "JA",
    color: "#8e6a1a",
    speech:
      "Our commitment goes beyond construction. Bay Icon is about creating jobs, building community, and inspiring a generation of Bangladeshis to dream bigger. This is our contribution to a brighter future.",
  },
];

// ─── QUOTE ICON ──────────────────────────────────────────────────────────────
const QuoteIcon = ({ color }: { color: string }) => (
  <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
    <path
      d="M0 24V14.4C0 10.56 1.04 7.28 3.12 4.56C5.28 1.84 8.24 0.24 12 0L13.44 2.64C11.04 3.28 9.12 4.56 7.68 6.48C6.32 8.32 5.68 10.4 5.76 12.72H11.52V24H0ZM18.48 24V14.4C18.48 10.56 19.52 7.28 21.6 4.56C23.76 1.84 26.72 0.24 30.48 0L31.92 2.64C29.52 3.28 27.6 4.56 26.16 6.48C24.8 8.32 24.16 10.4 24.24 12.72H30V24H18.48Z"
      fill={color}
      fillOpacity="0.4"
    />
  </svg>
);

// ─── AVATAR ───────────────────────────────────────────────────────────────────
const Avatar = ({
  initial,
  color,
  image,
}: {
  initial: string;
  color: string;
  image?: string | null;
}) => (
  <div
    className="relative w-full aspect-square  mx-auto"
    style={{ fontFamily: "'Cormorant Garamond', serif" }}
  >
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 rounded-full"
      style={{
        border: `1.5px dashed ${color}40`,
        margin: "-8px",
      }}
    />

    <motion.div
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute inset-0 rounded-full"
      style={{
        boxShadow: `0 0 40px ${color}30`,
        border: `1px solid ${color}30`,
      }}
    />

    <div
      className="w-full h-full rounded-full flex items-center justify-center relative overflow-hidden"
      style={{
        background: `radial-gradient(135deg, ${color}22 0%, ${color}08 60%, #080808 100%)`,
        border: `1.5px solid ${color}50`,
      }}
    >
      {image ? (
<img

      src={image}

      alt={initial}

      className="w-full h-full object-contain"

    />
      ) : (
        <span
          className="text-6xl font-light relative z-10"
          style={{
            color,
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: ".05em",
          }}
        >
          {initial}
        </span>
      )}
    </div>
  </div>
);

// ─── LEADER CARD ─────────────────────────────────────────────────────────────
const LeaderCard = ({
  leader,
  index,
}: {
  leader: (typeof leaders)[number];
  index: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 1; // 0=right-from-right, 1=left-from-left, 2=right-from-right
  // picture left = comes from right; picture right = comes from left
  const imgSide = !isEven ? "left" : "right";

  const imgVariant: Variants = {
    hidden: { opacity: 0, x: imgSide === "left" ? 80 : -80, scale: 0.93 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const infoVariant: Variants = {
    hidden: { opacity: 0, x: imgSide === "left" ? -60 : 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div ref={ref} className="relative text-black py-16 md:py-24">
      {/* Subtle horizontal rule */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{
          background: `linear-gradient(to right, transparent, ${leader.color}40, transparent)`,
        }}
      />

      <div
        className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
          imgSide === "right" ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* ── IMAGE SIDE ── */}
        <motion.div
          variants={imgVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-2/5 flex-shrink-0"
        >
          <div className="relative max-w-[600px] mx-auto">
            {/* Index number watermark */}
            <Avatar
              initial={leader.initial}
              color={leader.color}
              image={leader.image}
            />
            {/* Name + designation below avatar */}
            <div className="text-center mt-5">
              <div className="md:text-2xl font-extrabold uppercase  text-bg-blue">
                {leader.name}
              </div>
              <div
                className=" uppercase tracking-widest  md:text-2xl font-bold  mt-1"
                style={{
                  color: leader.color,
                  fontFamily: "'Jost',sans-serif",
                  letterSpacing: ".25em",
                }}
              >
                {leader.designation}
              </div>
              {/* Color bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="h-px w-16 mx-auto mt-3 origin-center"
                style={{ background: leader.color }}
              />
            </div>
          </div>
        </motion.div>

        {/* ── INFO SIDE ── */}
        <motion.div
          variants={infoVariant}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="w-full md:w-3/5 space-y-6"
        >
          {/* Speech / quote */}
          <div
            className="relative p-6 md:p-8 rounded-sm overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${leader.color}0a 0%, transparent 70%)`,
              border: `1px solid ${leader.color}25`,
            }}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 left-0 w-8 h-[2px]"
              style={{ background: leader.color }}
            />
            <div
              className="absolute top-0 left-0 w-[2px] h-8"
              style={{ background: leader.color }}
            />
            <div
              className="absolute bottom-0 right-0 w-8 h-[2px]"
              style={{ background: leader.color }}
            />
            <div
              className="absolute bottom-0 right-0 w-[2px] h-8"
              style={{ background: leader.color }}
            />

            <QuoteIcon color={leader.color} />
            <p className="mt-4  md:text-basetleading-relaxed md:text-2xl text-black">
              {leader.speech}
            </p>
            <div className="mt-4 text-xl text-bg-blue italic">
              — {leader.name}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export const OurLeaders = () => {
  return (
    <div className="min-h-screen bg-primary text-black overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:#080808}
        ::-webkit-scrollbar-thumb{background:#c9a84c}
      `}</style>

      {/* ── HERO HEADER ── */}
      <div className="relative text-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.03) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(201,168,76,.07) 0%,transparent 65%)",
          }}
        />

        <div className="overflow-hidden relative">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text2xl md:text-5xl  text-bg-blue"
          >
            Our <em className="text-[#c9a84c] italic">Leaders</em>
          </motion.h1>
        </div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="w-20 h-px bg-[#c9a84c] mx-auto mt-6 mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="text-xl text-black max-w-xl mx-auto relative"
          style={{
            fontFamily: "'Jost',sans-serif",
            lineHeight: 1.9,
            letterSpacing: ".04em",
          }}
        >
          The visionaries and architects behind Bangladesh's most ambitious
          luxury hospitality project, united by a shared commitment to
          excellence.
        </motion.p>
      </div>

      {/* ── LEADER CARDS ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pb-24">
        {leaders.map((leader, i) => (
          <LeaderCard key={leader.id} leader={leader} index={i} />
        ))}
      </div>
    </div>
  );
};

export default OurLeaders;
