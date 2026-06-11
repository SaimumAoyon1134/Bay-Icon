import { motion } from "motion/react";
import type { Variants } from "motion/react";
import img1 from "../assets/img_gallery/imgg1.jpeg";
import img2 from "../assets/img_gallery/imgg2.jpeg";
import img3 from "../assets/img_gallery/imgg3.jpeg";
import img4 from "../assets/img_gallery/imgg4.jpeg";
import img5 from "../assets/img_gallery/imgg5.jpeg";
import img6 from "../assets/img_gallery/imgg6.jpeg";
import img7 from "../assets/img_gallery/imgg7.jpeg";

const images = [
  { src: img1, title: "Luxury Arrival", size: "md:col-span-2 md:row-span-2" },
  { src: img2, title: "Premium Suite", size: "" },
  { src: img3, title: "Resort Lifestyle", size: "" },
  { src: img4, title: "Elegant Interior", size: "md:col-span-2" },
  { src: img5, title: "Ocean Ambience", size: "" },
  { src: img6, title: "Grand Experience", size: "" },
  { src: img7, title: "Bay Icon Moments", size: "md:col-span-2" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15,
    },
  },
};

// Directional animation variants based on position
const getDirectionalVariants = (index: number): Variants => {
  const isLeftSide = index % 2 === 0; // Even indices (0, 2, 4, 6) are left side

  return {
    hidden: {
      opacity: 0,
      x: isLeftSide ? -80 : 80,
      y: 36,
      scale: 0.92,
      filter: "blur(16px)",
      rotateZ: isLeftSide ? -2 : 2,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      rotateZ: 0,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
};
const Img_gallery = () => {
  return (
    <section className="relative overflow-hidden bg-primary px-6 py-28  md:px-10">
      <div className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-secondary/20 " />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-[#a7893f]/20 blur-[120px]"
      />
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#a7893f]/20 blur-[130px]" />
      <div className="absolute -right-32 bottom-20 h-md w-md rounded-full bg-white/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="max-w-3xl text-4xl font-black tracking-tight text-bg-blue md:text-6xl">
              Explore The Bay Icon Experience
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-black font-bold md:text-base">
            A visual showcase of luxury, comfort, architecture, and premium
            hospitality crafted for modern coastal living.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid auto-rows-[230px] gap-5 md:grid-cols-4"
        >
          {images.map((image, index) => (
            <motion.div
              key={image.title}
              variants={getDirectionalVariants(index)}
              whileHover={{ y: -12, scale: 1.02, rotateZ: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className={`group relative overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-[0_25px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl ${image.size}`}
            >
              {/* Shimmer effect on hover */}
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="h-full w-1/4 bg-linear-to-r from-transparent via-white/50 to-transparent"
                />
              </motion.div>

              {/* Glow effect */}
              <div className="absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#a7893f]/30 blur-3xl" />
              </div>

              <motion.img
                src={image.src}
                alt={image.title}
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.6 }}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#343474]/90 via-[#343474]/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-95" />
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(167,137,63,0.22),transparent_55%)]" />

              {/* Text content with directional slide-in */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -30 : 30,
                  y: 20,
                }}
                whileHover={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 right-0 z-20 translate-y-4 p-6"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f4d98a]"
                >
                  Bay Icon
                </motion.p>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="mt-2 text-2xl font-bold text-white"
                >
                  {image.title}
                </motion.h3>
              </motion.div>

              {/* Arrow icon with spin effect */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -45 }}
                whileHover={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, type: "spring" }}
                className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-lg backdrop-blur-xl"
              >
                ↗
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-12 flex justify-center"
        >
          {/* <button className="rounded-full border border-[#a7893f]/40 bg-[#a7893f] px-8 py-4 text-sm font-bold text-white shadow-[0_0_40px_rgba(167,137,63,0.35)] transition-all duration-500 hover:-translate-y-1 hover:scale-105 hover:bg-[#f4d98a] hover:text-[#343474] hover:shadow-[0_0_60px_rgba(167,137,63,0.55)]">
            View Full Gallery
          </button> */}
        </motion.div>
      </div>
    </section>
  );
};

export default Img_gallery;
