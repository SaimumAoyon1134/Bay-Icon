import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import img1 from "../assets/img_gallery/imgg1.jpeg";
import img2 from "../assets/img_gallery/imgg2.jpeg";
import img3 from "../assets/img_gallery/imgg3.jpeg";
import img4 from "../assets/img_gallery/imgg4.jpeg";
import img5 from "../assets/img_gallery/imgg5.jpeg";
import img6 from "../assets/img_gallery/imgg6.jpeg";
import img7 from "../assets/img_gallery/imgg7.jpeg";

const images = [
  {
    src: img1,
    title: "Luxury Arrival",
    description: "Experience a grand welcome with world-class hospitality.",
  },
  {
    src: img2,
    title: "Premium Suite",
    description: "Elegant suites designed for comfort and sophistication.",
  },
  {
    src: img3,
    title: "Resort Lifestyle",
    description: "Enjoy leisure, relaxation, and unforgettable moments.",
  },
  {
    src: img4,
    title: "Elegant Interior",
    description: "Timeless architecture blended with modern luxury.",
  },
  {
    src: img5,
    title: "Ocean Ambience",
    description: "Breathtaking coastal views and tranquil surroundings.",
  },
  {
    src: img6,
    title: "Grand Experience",
    description: "Premium amenities crafted for exceptional living.",
  },
  {
    src: img7,
    title: "Bay Icon Moments",
    description: "Create memories that define luxury hospitality.",
  },
];

export const Home = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = window.setInterval(() => {
      setDirection("forward");
      setActiveImage((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoPlay, activeImage]);

  const handlePrevious = () => {
    setIsAutoPlay(false);
    setDirection("backward");
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setDirection("forward");
    setActiveImage((current) => (current + 1) % images.length);
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlay(false);
    setDirection(index > activeImage ? "forward" : "backward");
    setActiveImage(index);
  };

  const handleImageLoad = (index: number) => {
    setImageLoaded((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <section className="group relative min-h-[90vh] overflow-hidden bg-primary text-text-primary">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeImage}
          initial={{
            opacity: 0,
            x: direction === "forward" ? -150 : 150,
            scale: 0.85,
            rotateY: direction === "forward" ? -15 : 15,
            filter: "blur(30px)",
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
            rotateY: 0,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            x: direction === "forward" ? 150 : -150,
            scale: 0.85,
            rotateY: direction === "forward" ? 15 : -15,
            filter: "blur(30px)",
          }}
          transition={{
            duration: 0.95,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="absolute inset-0 perspective"
        >
          {/* Chromatic aberration effect layers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <img
              src={images[activeImage].src}
              alt={images[activeImage].title}
              loading="lazy"
              onLoad={() => handleImageLoad(activeImage)}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-70"
            />
            {/* Red channel offset */}
            <motion.div
              initial={{ opacity: 0, x: -3 }}
              animate={{ opacity: 0.15, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="absolute inset-0 bg-red-500/20 mix-blend-screen"
            />
            {/* Blue channel offset */}
            <motion.div
              initial={{ opacity: 0, x: 3 }}
              animate={{ opacity: 0.1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="absolute inset-0 bg-blue-500/15 mix-blend-screen"
            />
          </motion.div>

          {/* Directional shimmer effect */}
          <motion.div
            key={`shimmer-${activeImage}`}
            initial={{
              opacity: 0.8,
              x: direction === "forward" ? -500 : 500,
              skewX: direction === "forward" ? -20 : 20,
            }}
            animate={{
              opacity: 0,
              x: direction === "forward" ? 500 : -500,
              skewX: 0,
            }}
            transition={{
              duration: 1.4,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent"
          />

          {/* Vignette fade overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/20"
          />

          {!imageLoaded[activeImage] && (
            <div className="absolute inset-0 animate-pulse bg-black/30" />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />

      <div className="absolute inset-0 z-10 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/15 to-transparent opacity-80 transition-all duration-700 group-hover:from-black/70 group-hover:via-black/30" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-primary/65 via-primary/20 to-transparent" />

        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeImage}`}
            initial={{
              opacity: 0,
              x: direction === "forward" ? -150 : 150,
              filter: "blur(14px)",
              y: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              y: 0,
            }}
            exit={{
              opacity: 0,
              x: direction === "forward" ? 150 : -150,
              filter: "blur(14px)",
              y: -30,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ x: 12, scale: 1.025 }}
            className="absolute bottom-10 left-6 max-w-xl md:bottom-40 md:left-16"
          >
            <div className="relative overflow-hidden rounded-4xl border border-white/20 bg-[#343474] p-7 shadow-2xl transition-all duration-500 md:p-9">
              {/* Animated gradient border */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute inset-0 rounded-4xl bg-gradient-to-br from-secondary-light/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, x: -30, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 }}
                  className="mb-5 flex items-center gap-3"
                >
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="h-px w-12 bg-secondary-light origin-left"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-secondary-light">
                    Bay Icon Experience
                  </p>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, x: -45, y: 15 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.2 }}
                  className="text-4xl font-bold leading-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:text-6xl"
                >
                  {images[activeImage].title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, x: -35 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.32 }}
                  className="mt-5 max-w-lg text-base leading-8 text-white/85 md:text-lg"
                >
                  {images[activeImage].description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.42 }}
                  className="mt-7 flex items-center gap-4"
                >
                  <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-white/90 backdrop-blur-xl">
                    Discover
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-light/40 bg-secondary/20 text-secondary-light shadow-[0_0_30px_rgba(244,217,138,0.2)]">
                    ↗
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-y-0 left-0 z-20 flex items-center pl-4 md:pl-8">
        <motion.button
          whileHover={{ scale: 1.1, x: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrevious}
          className="group/arrow rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          aria-label="Previous slide"
        >
          <svg
            className="h-6 w-6 text-white transition-colors group-hover/arrow:text-secondary-light"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </motion.button>
      </div>

      <div className="absolute inset-y-0 right-0 z-20 flex items-center pr-4 md:pr-8">
        <motion.button
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="group/arrow rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          aria-label="Next slide"
        >
          <svg
            className="h-6 w-6 text-white transition-colors group-hover/arrow:text-secondary-light"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3"
      >
        {images.map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleDotClick(index)}
            className={`rounded-full transition-all duration-500 ${
              activeImage === index
                ? "h-2.5 w-10 bg-secondary-light shadow-[0_0_20px_rgba(244,217,138,0.6)]"
                : "h-2.5 w-2.5 bg-bg-blue hover:bg-white/70"
            }`}
            aria-label={`Show slide ${index + 1}`}
            aria-current={activeImage === index}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute right-8 top-8 z-20"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className="rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          aria-label={isAutoPlay ? "Pause autoplay" : "Play autoplay"}
        >
          {isAutoPlay ? (
            <svg
              className="h-5 w-5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute left-8 top-8 z-20 text-sm font-semibold text-white/70"
      >
        <span>{String(activeImage + 1).padStart(2, "0")}</span>
        <span className="mx-2 text-white/40">/</span>
        <span>{String(images.length).padStart(2, "0")}</span>
      </motion.div>

      {/* Taller gradient blending into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[11] h-[5rem] bg-gradient-to-b from-transparent via-primary/40 to-primary" />

      {/* Soft luxury blur layer */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[11] h-56 bg-primary/85 blur-[120px]" />
    </section>
  );
};

export default Home;
