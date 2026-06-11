import { motion, } from "motion/react";
import type { Variants } from "motion/react";
import { useState, useEffect,  } from "react";
import { useNavigate, useParams } from "react-router-dom";
import imgi1 from "../assets/invest/imgi1.png";
import imgi2 from "../assets/invest/imgi2.png";
import imgi3 from "../assets/invest/imgi3.png";
import imgi4 from "../assets/invest/imgi4.png";
import imgi5 from "../assets/invest/imgi5.png";
import imgi6 from "../assets/invest/imgi6.png";
import Footer from "./Footer";
// ─── Types ────────────────────────────────────────────────────────────────────
interface Plan {
  name: string;
  amount: string;
  image: string;
  tagline: string;
  discount: string;
  stay: string;
  reward: string;
  accent: string;
  glow: string;
  text: string;
}

// ─── Per-plan rich content ────────────────────────────────────────────────────
const planDetails: Record<
  string,
  {
    heroLabel: string;
    badge: string;
    description: string;
    highlights: { icon: string; title: string; desc: string }[];
    perks: string[];
    investment: { label: string; value: string }[];
  }
> = {
  Silver: {
    heroLabel: "Gateway Membership",
    badge: "STARTER",
    description:
      "Your first step into the Bay Icon lifestyle. The Silver membership grants you access to curated hotel benefits, complimentary stays, and an exclusive network of hospitality privileges — all at an accessible entry point.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Complimentary Stay",
        desc: "01 night per year at Bay Icon Hotel",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Personal Discount",
        desc: "45% off on all hotel services & dining",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Referral Reward",
        desc: "Earn 5% on every referred member",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=104810&format=png&color=343474&font-weight=bold",
        title: "Welcome Package",
        desc: "Exclusive Bay Icon welcome hamper on arrival",
      },
    ],
    perks: [
      "Priority check-in & check-out",
      "Access to members-only lounge",
      "Seasonal promotions & flash offers",
      "Dedicated member support line",
      "Digital membership card & certificate",
    ],
    investment: [
      { label: "Investment", value: "$300 USD" },
      { label: "Personal Discount", value: "45%" },
      { label: "Referral Reward", value: "5%" },
      { label: "Stay Entitlement", value: "1 Night / Year" },
    ],
  },
  Gold: {
    heroLabel: "Premium Membership",
    badge: "POPULAR",
    description:
      "Elevate your experience with the Gold tier. Designed for those who demand more from their hospitality investment — enhanced discounts, extended stays, and priority access to Bay Icon's premium services.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Extended Stay",
        desc: "02 complimentary nights per year",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Premium Discount",
        desc: "50% off across all Bay Icon outlets",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Referral Reward",
        desc: "7.5% reward on every referral",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=fQlQYA1QI9Ps&format=png&color=343474&font-weight=bold",
        title: "Upgrade Priority",
        desc: "First access to suite upgrades on availability",
      },
    ],
    perks: [
      "Room upgrade on every check-in (subject to availability)",
      "Exclusive Gold member dining events",
      "Personalised concierge service",
      "Early access to new property launches",
      "Annual membership renewal benefits",
    ],
    investment: [
      { label: "Investment", value: "$600 USD" },
      { label: "Personal Discount", value: "50%" },
      { label: "Referral Reward", value: "7.5%" },
      { label: "Stay Entitlement", value: "2 Nights / Year" },
    ],
  },
  Elite: {
    heroLabel: "Elite Membership",
    badge: "ELITE",
    description:
      "Step into a world of sophisticated privileges. The Elite membership is crafted for frequent travellers who expect nothing less than curated excellence — from priority bookings to bespoke concierge services.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Luxury Stays",
        desc: "03 complimentary nights annually",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Elite Discount",
        desc: "55% personal discount, always",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Referral Reward",
        desc: "10% on all successful referrals",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=fQlQYA1QI9Ps&format=png&color=343474&font-weight=bold",
        title: "Priority Access",
        desc: "Skip queues for bookings, dining & events",
      },
    ],
    perks: [
      "Dedicated Elite relationship manager",
      "Invitations to exclusive Bay Icon events",
      "Complimentary airport transfers",
      "Spa & wellness credits per stay",
      "Cross-property benefits at partner hotels",
    ],
    investment: [
      { label: "Investment", value: "$1,000 USD" },
      { label: "Personal Discount", value: "55%" },
      { label: "Referral Reward", value: "10%" },
      { label: "Stay Entitlement", value: "3 Nights / Year" },
    ],
  },
  Signature: {
    heroLabel: "Signature Membership",
    badge: "SIGNATURE",
    description:
      "The Signature tier is where exclusivity meets curation. Tailored experiences, bespoke travel arrangements, and a 60% personal discount make this the pinnacle of accessible luxury for the discerning investor.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Signature Stays",
        desc: "03 nights/year with suite preference",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Deep Discount",
        desc: "60% off everything, every time",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Referral Reward",
        desc: "12.5% — one of our highest rates",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=j0q5VbFlsoUV&format=png&color=343474&font-weight=bold",
        title: "Curated Experiences",
        desc: "Handcrafted itineraries & private events",
      },
    ],
    perks: [
      "Private dining reservations with chef consultation",
      "Helicopter transfer arrangements",
      "Bespoke gift on each anniversary",
      "Exclusive members-only property previews",
      "Complimentary F&B credits per stay",
    ],
    investment: [
      { label: "Investment", value: "$2,000 USD" },
      { label: "Personal Discount", value: "60%" },
      { label: "Referral Reward", value: "12.5%" },
      { label: "Stay Entitlement", value: "3 Nights / Year" },
    ],
  },
  Royal: {
    heroLabel: "Royal Membership",
    badge: "ROYAL",
    description:
      "Regal comfort, dedicated service, and an extraordinary 70% personal discount. The Royal membership offers the closest thing to private ownership — with all the privileges of Bay Icon's most prestigious tier.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Royal Stays",
        desc: "03 nights/year in premium suites",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Royal Discount",
        desc: "70% personal discount on all services",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Referral Reward",
        desc: "15% — maximum referral earning",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=Lf3JGCV6Qxgu&format=png&color=343474&font-weight=bold",
        title: "Royal Treatment",
        desc: "White-glove service from arrival to departure",
      },
    ],
    perks: [
      "24/7 personal butler on property",
      "Complimentary spa treatment each visit",
      "Priority limousine & yacht charters",
      "Annual luxury gift package",
      "Exclusive Royal Lounge access, all properties",
    ],
    investment: [
      { label: "Investment", value: "$3,000 USD" },
      { label: "Personal Discount", value: "70%" },
      { label: "Referral Reward", value: "15%" },
      { label: "Stay Entitlement", value: "3 Nights / Year" },
    ],
  },
  Icon: {
    heroLabel: "Icon Membership",
    badge: "PINNACLE",
    description:
      "The ultimate Bay Icon experience. Reserved for those who accept nothing but the absolute best — 80% personal discount, four stays per year, and an unmatched portfolio of bespoke privileges that redefine luxury hospitality investment.",
    highlights: [
      {
        icon: "https://img.icons8.com/?size=100&id=MB6OBKupl1nD&format=png&color=343474&font-weight=bold",
        title: "Icon Stays",
        desc: "03 nights × 04 times per year (12 nights)",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=42204&format=png&color=343474&font-weight=bold",
        title: "Maximum Discount",
        desc: "80% — the highest personal discount offered",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=101825&format=png&color=343474&font-weight=bold",
        title: "Top Referral Reward",
        desc: "15% on every referral, maximum tier",
      },
      {
        icon: "https://img.icons8.com/?size=100&id=2IdmnPWYZKdH&format=png&color=343474&font-weight=bold",
        title: "Icon Status",
        desc: "Lifetime recognition & legacy perks",
      },
    ],
    perks: [
      "Permanent presidential suite reservation rights",
      "Private jet co-ordination & arrangement",
      "Dedicated Icon concierge (24/7, global)",
      "Annual gala invitation for two",
      "Full F&B coverage per stay",
      "Custom nameplate in the Icon Members' Hall",
    ],
    investment: [
      { label: "Investment", value: "$5,000 USD" },
      { label: "Personal Discount", value: "80%" },
      { label: "Referral Reward", value: "15%" },
      { label: "Stay Entitlement", value: "3 Nights × 4 Times / Year" },
    ],
  },
};

// ─── Variants ─────────────────────────────────────────────────────────────────
const pageEnter: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.45, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

// ─── Animated counter ─────────────────────────────────────────────────────────
const Counter = ({ value }: { value: string }) => {
  const numeric = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.ceil(numeric / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, numeric);
      setCount(current);
      if (current >= numeric) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [numeric]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};
const plans: Plan[] = [
  {
    name: "Silver",
    amount: "300",
    image: imgi1,
    tagline: "Your Gateway to the Bay Icon Lifestyle",
    discount: "45%",
    stay: "01 Night / Year",
    reward: "5%",
    accent: "from-slate-200 via-slate-400 to-slate-600",
    glow: "shadow-slate-300/20",
    text: "text-slate-300",
  },
  {
    name: "Gold",
    amount: "600",
    image: imgi2,
    tagline: "Enhanced Benefits & Premium Stays",
    discount: "50%",
    stay: "02 Nights / Year",
    reward: "7.5%",
    accent: "from-[#f7e59b] via-[#c9a947] to-[#8d6f19]",
    glow: "shadow-[#a7893f]/30",
    text: "text-[#f7e59b]",
  },
  {
    name: "Elite",
    amount: "1000",
    image: imgi3,
    tagline: "Sophisticated Rewards for Frequent Guests",
    discount: "55%",
    stay: "03 Nights / Year",
    reward: "10%",
    accent: "from-violet-300 via-indigo-500 to-[#20145c]",
    glow: "shadow-indigo-500/25",
    text: "text-violet-300",
  },
  {
    name: "Signature",
    amount: "2000",
    image: imgi4,
    tagline: "Curated Experiences & Special Access",
    discount: "60%",
    stay: "03 Nights / Year",
    reward: "12.5%",
    accent: "from-pink-400 via-fuchsia-600 to-purple-900",
    glow: "shadow-fuchsia-500/25",
    text: "text-pink-300",
  },
  {
    name: "Royal",
    amount: "3000",
    image: imgi5,
    tagline: "Regal Comfort & Dedicated Service",
    discount: "70%",
    stay: "03 Nights / Year",
    reward: "15%",
    accent: "from-cyan-300 via-sky-600 to-blue-950",
    glow: "shadow-cyan-500/25",
    text: "text-cyan-300",
  },
  {
    name: "Icon",
    amount: "5000",
    image: imgi6,
    tagline: "The Ultimate Pinnacle of Luxury",
    discount: "80%",
    stay: "03 Nights / Year, 04 Times",
    reward: "15%",
    accent: "from-zinc-200 via-zinc-500 to-zinc-900",
    glow: "shadow-white/15",
    text: "text-zinc-200",
  },
];
// ─── Main Component ────────────────────────────────────────────────────────────
const PlanDetail = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  const { planName } = useParams();

  const navigate = useNavigate();

  const plan = plans.find(
    (p) => p.name.toLowerCase() === planName?.toLowerCase(),
  );

  if (!plan) {
    return <div>Plan not found</div>;
  }

  const detail = planDetails[plan.name];

  const onBack = () => navigate(-1);

  return (
    <motion.div
      variants={pageEnter}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative min-h-screen overflow-hidden bg-primary font-[family-name:var(--font-body)] text-black"
      
    >
      
      {/* ── Ambient orbs ── */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/4 rounded-full blur-[160px] bg-gradient-to-br ${plan.accent} opacity-20`}
      />
      <div className="absolute -right-40 bottom-20 h-[28rem] w-[28rem] rounded-full bg-[#a7893f]/10 " />
       <div className="absolute -left-32 top-40 h-[30rem] w-[30rem] rounded-full bg-[#343474]/20 " />
      <div className="absolute -right-40 top-1/2 h-[28rem] w-[28rem] rounded-full bg-[#343474]/15 " />

      {/* Grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      <div className="relative z-20 mx-auto max-w-7xl px-5 py-10 md:px-10">
        {/* ── Back button ── */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          onClick={onBack}
          className="group mb-10 flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/70 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
        >
          <motion.span
            animate={{ x: 0 }}
            whileHover={{ x: -3 }}
            className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5"
          >
            ←
          </motion.span>
          Back to Memberships
        </motion.button>

        {/* ── Hero strip ── */}
        <div className="mb-14 grid gap-10 lg:grid-cols-[52%_48%] lg:gap-14">
          {/* Left — Image + badge */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/8">
              {/* shimmer placeholder */}
              {!imgLoaded && (
                <div
                  className={`absolute inset-0 animate-pulse bg-gradient-to-br ${plan.accent} opacity-20`}
                />
              )}
              <motion.img
                src={plan.image}
                alt={plan.name}
                onLoad={() => setImgLoaded(true)}
                initial={{ scale: 1.08, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-72 w-full object-cover md:h-[26rem]"
              />
              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08070a] via-[#08070a]/30 to-transparent" />

              {/* Badge */}
              <div className="absolute left-4 top-4">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.35 }}
                  className={`inline-block rounded-full bg-gradient-to-r ${plan.accent} px-4 py-1 text-[10px] font-bold tracking-[0.2em] text-white shadow-lg`}
                >
                  {detail.badge}
                </motion.span>
              </div>

              {/* Plan name overlay */}
              <div className="absolute bottom-5 left-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  {detail.heroLabel}
                </p>
                <h1
                  className={`mt-0.5 text-5xl font-bold leading-none ${plan.text}`}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {plan.name}
                </h1>
              </div>
            </div>

            {/* Investment pill row */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
            >
              {detail.investment.map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="rounded-xl border border-white/8 bg-white/4 p-3 text-center backdrop-blur-sm"
                >
                  <p className="text-xs text-black">{item.label}</p>
                  <p
                    className={`mt-1 text-base font-bold text-black`}
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.value.match(/^\d/) ? (
                      <Counter value={item.value} />
                    ) : (
                      item.value
                    )}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — copy */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center"
          >
            <motion.p
              variants={fadeUp}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a7893f]"
            >
              Bay Icon · {plan.name} Tier 
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mb-5 text-3xl font-bold leading-tight text-bg-blue md:text-4xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {plan.tagline}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mb-8 text-sm leading-8 text-black"
            >
              {detail.description} 
            </motion.p>

            {/* Highlights grid */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="grid gap-3 sm:grid-cols-1 md:grid-cols-2 "
            >
              {detail.highlights.map((h) => (
                <motion.div
                  key={h.title}
                  variants={fadeUp}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="group rounded-xl border border-white/8 bg-white/3 p-4 backdrop-blur-sm transition-all duration-300 hover:border-[#a7893f]/25 hover:bg-white/6"
                >
                  <div className="mb-2  flex justify-center text-white/80 ">
                   < img src={h.icon} alt={h.title} className="h-10 w-10 object-contain" />
                  </div>
                  <p className=" font-semibold text-secondary font-bold">
                    {h.title} 
                  </p>
                  <p className="mt-0.5  text-black leading-relaxed">
                    {h.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ── Perks section ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14"
        >
          <motion.h3
            variants={fadeUp}
            className="mb-6 text-center text-2xl font-bold text-bg-blue md:text-3xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Exclusive{" "}
            <span
              className={`bg-secondary bg-clip-text text-transparent`}
            >
              {plan.name}
            </span>{" "}
            Perks
          </motion.h3>

          <div className={`bg-secondary/5 rounded-2xl p-6 md:p-10 ${plan.accent} `} >
            {detail.perks.map((perk, ) => (
              <motion.div
                key={perk}
                variants={fadeUp}
                whileHover={{ scale: 1.02, transition: { duration: 0.18 } }}
                className="flex items-start gap-3 rounded-xl border my-1 bg-white/3 px-5 py-4 backdrop-blur-sm transition-colors duration-300 border-[#a7893f]/20 hover:bg-secondary "
              >
                <div>
                    <img src="https://img.icons8.com/?size=100&id=p90OKvX0D1vE&format=png&color=343474&font-weight=bold"  className="h-10 w-10 object-contain" alt="" />
                </div>
                <p className=" text-black leading-relaxed">{perk}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/3 p-8 text-center backdrop-blur-md md:p-12"
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${plan.accent} opacity-[0.06]`}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a7893f]/40 to-transparent" />

          <p className="relative mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a7893f]">
            Secure Your Membership
          </p>
          <h3
            className="relative mb-3 text-3xl font-bold text-black md:text-4xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Join the {plan.name} Tier Today
          </h3>
          <p className="relative mb-8 mx-auto max-w-lg text-sm text-black leading-relaxed">
            Lock in your {plan.discount} personal discount,{" "}
            {plan.stay.toLowerCase()} entitlement, and {plan.reward} referral
            reward — a single investment, lifetime privileges.
          </p>

          <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <motion.button
              whileHover={{
                y: -2,
                boxShadow: "0 0 40px rgba(167,137,63,0.35)",
              }}
              whileTap={{ scale: 0.97 }}
              className={`rounded-xl bg-secondary px-10 py-3.5 text-sm font-bold text-white hover:bg-bg-blue shadow-[0_0_24px_rgba(167,137,63,0.2)] transition-all duration-300`}
              onClick={(e) => {
                e.preventDefault();
                console.log('first');
                navigate(`/plan/${encodeURIComponent(plan.name)}`);
              }}
            >
              Purchase {plan.name} — ${plan.amount} USD
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBack}
              className="rounded-xl border border-white/12 bg-white/5 px-8 py-3.5 text-sm font-medium text-black backdrop-blur-md transition-all duration-300 hover:bg-bg-blue hover:text-white "
            >
              ← Back to Home
            </motion.button>
          </div>
        </motion.div>

        {/* Spacer */}
        <div className="h-16" />
    
      </div>
          <Footer />
    </motion.div>
  );
};

export default PlanDetail;
