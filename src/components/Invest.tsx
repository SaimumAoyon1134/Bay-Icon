import { motion } from "motion/react";
import imgi1 from "../assets/invest/imgi1.png";
import imgi2 from "../assets/invest/imgi2.png";
import imgi3 from "../assets/invest/imgi3.png";
import imgi4 from "../assets/invest/imgi4.png";
import imgi5 from "../assets/invest/imgi5.png";
import imgi6 from "../assets/invest/imgi6.png";
import type { Variants } from "motion/react";
import { AnimatedStat } from "./AnimatedStat";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router-dom";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const plans = [
  {
    name: "Silver",
    amount: "300",
    image: imgi1,
    tagline: "Your Gateway to the Bay Icon Lifestyle",
    discount: "45%",
    stay: "02 Night / Year",
    reward: "5%",
    accent: "from-slate-200 via-slate-400 to-slate-600",
    glow: "shadow-slate-300/20",
    text: "text-slate-600",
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
    text: "text-[#8d6f19]",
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
    text: "text-[#20145c]",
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
    text: "text-purple-900",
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
    text: "text-blue-950",
  },
  {
    name: "Icon",
    amount: "5000",
    image: imgi6,
    tagline: "The Ultimate Pinnacle of Luxury",
    discount: "80%",
    stay: "03 Nights / Year, 04 Times",
    reward: "15%",
    accent: "from-zinc-200 via-zinc-700 to-black",
    glow: "shadow-white/15",
    text: "text-black",
  },
];

const stats = [
  { value: "6", label: "Membership Tiers" },
  { value: "80%", label: "Maximum Personal Discount" },
  { value: "40%", label: "Referral Discount" },
  { value: "15%", label: "Referral Reward" },
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const Invest = () => {
  const navigate = useNavigate();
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
    <section className="relative overflow-hidden bg-primary px-6 py-28 text-black md:px-10">
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-20 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#a7893f]/20 blur-[150px]"
      />
      <div className="absolute -left-32 top-20 h-[30rem] w-[30rem] rounded-full bg-[#343474]/20 " />

      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="relative mx-auto max-w-7xl"
      >
        <motion.div
          variants={fadeUp}
          className="mb-16 grid items-end gap-10 lg:grid-cols-[58%_42%]"
        >
          <div>
            <h2 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-bg-blue md:text-6xl">
              Premium Real-Estate
              <span className="block bg-gradient-to-r from-[#f4d98a] via-[#a7893f] to-[#f7e59b] bg-clip-text text-transparent">
                Membership Investment
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black">
              Choose your Bay Icon membership tier and unlock exclusive hotel
              lifestyle benefits, premium discounts, complimentary stays,
              referral rewards, and long-term hospitality investment value.
            </p>
          </div>

          <motion.div className="grid grid-cols-1 md:grid-cols-1  lg:min-w-[1000px] rounded-[2rem] border border-white/10 bg-white/5 p-4  md:grid-cols-4 lg:grid-cols-2">
            <motion.div className="grid grid-cols-2 gap-4 rounded-[2rem]  border border-white/10 bg-white/5 p-4 shadow-[0_25px_90px_rgba(0,0,0,0.28)] backdrop-blur-2xl md:grid-cols-4 lg:grid-cols-2">
              {stats.map((item) => (
                <AnimatedStat
                  key={item.label}
                  value={item.value}
                  label={item.label}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              whileHover={{ y: -10, scale: 1.008 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`group relative overflow-hidden rounded-xl border border-white/8 bg-white/3 shadow-lg backdrop-blur-md transition-all duration-500 hover:border-[#a7893f]/20 hover:bg-white/5 hover:shadow-[0_20px_60px_rgba(167,137,63,0.12)]`}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-50 bg-[radial-gradient(circle_at_top_right,rgba(167,137,63,0.08),transparent_50%)]" />

              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#a7893f]/30 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute -right-24 -top-24 h-40 w-40 rounded-full bg-[#a7893f]/10 blur-3xl opacity-0 transition duration-700 group-hover:opacity-60" />

              <div className="relative overflow-hidden p-3">
                <div className="overflow-hidden rounded-lg border border-white/8 bg-white/2">
                  <img
                    src={plan.image}
                    alt={`${plan.name} membership card`}
                    className="h-40 w-full object-cover transition duration-900 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="px-4 pb-4">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-bg-blue">
                      Membership
                    </p>
                    <h3 className={`mt-1 text-2xl font-bold ${plan.text}`}>
                      {plan.name}
                    </h3>
                  </div>

                  <div className="rounded-xl border border-[#a7893f]/15 bg-[#a7893f]/8 px-3 py-2 text-right backdrop-blur-md">
                    <p className="text-lg font-bold text-black">
                      {plan.amount}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/2 px-3 py- 1">
                    <span className="text-xs text-black">
                      Personal Discount
                    </span>
                    <span className="font-semibold text-black text-sm">
                      <CountNumber value={plan.discount} />
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/2 px-3 py-2">
                    <span className="text-xs text-black">
                      Complimentary Stay
                    </span>
                    <span className="font-semibold text-black text-sm">
                      {plan.stay}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/2 px-3 py-2">
                    <span className="text-xs text-black">Referral Reward</span>
                    <span className="font-semibold text-black text-sm">
                      <CountNumber value={plan.reward} />
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    console.log("Choose button clicked:", plan.name);
                    navigate(`/plan/${encodeURIComponent(plan.name)}`);
                  }}
                  className={`mt-4 w-full rounded-lg z-50 bg-gradient-to-r ${plan.accent} relative px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(167,137,63,0.2)] transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(167,137,63,0.3)]`}
                >
                  Choose {plan.name}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Invest;
