import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "motion/react";
export const AnimatedStat = ({
  value,
  label,
}: {
  value: string;
  label: string;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const stepTime = Math.max(duration / numericValue, 20);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);

      if (start >= numericValue) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, numericValue]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -6, scale: 1.05 }}
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl transition-all duration-500 hover:bg-white/10"
    >
      <h3 className="text-3xl font-black text-bg-blue">
        {count}
        {value.includes("%") && "%"}
      </h3>

      <p className="mt-2 text-xs font-medium uppercase tracking-wide">
        {label}
      </p>
    </motion.div>
  );
};