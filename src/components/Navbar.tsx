import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import logo from "../assets/The BayIcon.png";

// ─── Data ──────────────────────────────────────────────────────────────────────
const navLinks = [{ name: "Home", path: "/" }];

const dropdowns: Record<string, { label: string; path: string }[]> = {
  "About Us": [
    { label: "Our Company", path: "/about" },
    { label: "Our Leaders", path: "/ourleader" },
  ],
  "Our Projects": [
    { label: "Bay Icon, Kolatoli", path: "/kolatoli" },
    { label: "Bay Icon, Sugandha", path: "/sugandha" },
  ],
};

// ─── Dropdown panel ────────────────────────────────────────────────────────────
const DropdownMenu = ({
  items,
}: {
  items: { label: string; path: string }[];
  accent: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 8, scale: 0.97 }}
    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    className="absolute left-1/2 top-[calc(100%+25px)] z-50 min-w-[220px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#a7893f]/25 bg-[#1a1850]/90 shadow-[0_16px_56px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
  >
    {/* top shimmer line */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a7893f]/60 to-transparent" />

    <ul className="p-2">
      {items.map((item, i) => (
        <li key={item.path}>
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#a7893f]/20 text-[#f4d98a]"
                  : "text-white/70 hover:bg-white/8 hover:text-white"
              }`
            }
          >
            {/* animated bullet */}
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#a7893f]/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-[#a7893f]" />
            {item.label}
          </NavLink>
          {i < items.length - 1 && <div className="mx-4 h-px bg-white/5" />}
        </li>
      ))}
    </ul>
  </motion.div>
);

// ─── Main Navbar ───────────────────────────────────────────────────────────────
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click-outside to close desktop dropdowns
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleDropdown = (name: string) =>
    setActiveDropdown((prev) => (prev === name ? null : name));

  const toggleMobile = (name: string) =>
    setMobileOpen((prev) => (prev === name ? null : name));

  const activeLink =
    "relative font-bold text-[#f4d98a] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-gradient-to-r after:from-[#f4d98a] after:to-[#a7893f]";

  const inactiveLink =
    "relative font-medium text-white/80 transition-all duration-300 hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gradient-to-r after:from-[#f4d98a] after:to-[#a7893f] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-[#a7893f]/20 bg-bg-blue/90 shadow-[0_4px_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl py-0"
          : "bg-[#343474] py-0 backdrop-blur-md"
      }`}
    >
      {/* Top gold accent line */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#a7893f] to-transparent opacity-60" />

      <div className="mx-auto flex items-center justify-between px-5 py-3 md:px-10">
        {/* ── Logo ── */}
        <motion.a
          href="/"
          whileHover={{ scale: 1.02 }}
          className="group relative flex items-center gap-3"
        >
          <div className="absolute -left-3 h-14 w-14 rounded-full bg-[#a7893f]/25 blur-2xl transition-all duration-500 group-hover:bg-[#a7893f]/45" />
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-[#a7893f]/30 transition-all duration-300 group-hover:ring-[#a7893f]/60 group-hover:shadow-[0_0_20px_rgba(167,137,63,0.35)]">
            <img
              src={logo}
              alt="Bay Icon Logo"
              className="h-full w-full object-contain bg-white rounded-2xl"
            />
          </div>
          <div>
            <h1
              className="bg-gradient-to-r from-white via-[#f4d98a] to-[#a7893f] bg-clip-text text-3xl font-extrabold tracking-wider text-transparent transition-all duration-500 group-hover:tracking-[0.22em]"
              style={{
                fontFamily: '"Cormorant Garamond", serif',
              
              }}
            >
              Bay Icon
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-white uppercase">
              International Hotel & Resort Lmited
            </p>
          </div>
        </motion.a>

        {/* ── Desktop Nav ── */}
        <ul className="hidden items-center gap-8 md:flex">
          <motion.li whileHover={{ y: -1.5 }}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? activeLink : inactiveLink
              }
            >
              Home
            </NavLink>
          </motion.li>
          {Object.entries(dropdowns).map(([name, items]) => (
            <li key={name} className="relative">
              <motion.button
                whileHover={{ y: -1.5 }}
                onClick={() => toggleDropdown(name)}
                className={`flex items-center gap-1.5 font-medium transition-all duration-300 ${
                  activeDropdown === name
                    ? "text-[#f4d98a]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {name}
                <motion.span
                  animate={{ rotate: activeDropdown === name ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block text-[10px] opacity-60"
                >
                  ▾
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {activeDropdown === name && (
                  <DropdownMenu items={items} accent="#a7893f" />
                )}
              </AnimatePresence>
            </li>
          ))}

          <motion.li whileHover={{ y: -1.5 }}>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? activeLink : inactiveLink
              }
            >
              Contact
            </NavLink>
          </motion.li>
        </ul>

        {/* ── Desktop CTA ── */}
        <div className="hidden md:flex items-center gap-3">
          {/* <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-[#a7893f]/50 px-5 py-2 text-sm font-semibold text-white/90 transition-all duration-300 hover:border-[#a7893f] hover:bg-[#a7893f]/10 hover:text-[#f4d98a] hover:shadow-[0_0_20px_rgba(167,137,63,0.2)]"
          >
            Sign In
          </motion.button> */}
          <motion.button
            whileHover={{ y: -2, boxShadow: "0 0 28px rgba(167,137,63,0.45)" }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#c9a947] to-[#a7893f] px-5 py-2 text-sm font-bold text-white shadow-[0_0_18px_rgba(167,137,63,0.3)] transition-all duration-300"
          >
            <span className="relative z-10">Get Started</span>
            <motion.div
              className="absolute inset-0 bg-white/10"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.button>
        </div>

        {/* ── Mobile hamburger ── */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          whileTap={{ scale: 0.93 }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#a7893f]/30 bg-[#a7893f]/10 text-white transition hover:bg-[#a7893f]/20 md:hidden"
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="text-lg leading-none"
              >
                ✕
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="text-lg leading-none"
              >
                ☰
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#a7893f]/15 bg-[#0f0e2a]/95 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              className="flex flex-col gap-1 px-4 pb-5 pt-3"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#a7893f]/20 text-[#f4d98a]"
                          : "text-white/75 hover:bg-white/6 hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              {/* Mobile dropdowns — exclusive open */}
              {Object.entries(dropdowns).map(([name, items]) => (
                <motion.div
                  key={name}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <button
                    onClick={() => toggleMobile(name)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      mobileOpen === name
                        ? "bg-[#a7893f]/15 text-[#f4d98a]"
                        : "text-white/75 hover:bg-white/6 hover:text-white"
                    }`}
                  >
                    {name}
                    <motion.span
                      animate={{ rotate: mobileOpen === name ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-[10px] opacity-60"
                    >
                      ▾
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {mobileOpen === name && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="ml-3 mt-1 overflow-hidden rounded-xl border border-[#a7893f]/15 bg-white/3"
                      >
                        {items.map((item, i) => (
                          <li key={item.path}>
                            <NavLink
                              to={item.path}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileOpen(null);
                              }}
                              className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                                  isActive
                                    ? "text-[#f4d98a]"
                                    : "text-white/60 hover:text-white"
                                }`
                              }
                            >
                              <span className="h-1 w-1 flex-shrink-0 rounded-full bg-[#a7893f]/60" />
                              {item.label}
                            </NavLink>
                            {i < items.length - 1 && (
                              <div className="mx-4 h-px bg-white/5" />
                            )}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <NavLink
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-[#a7893f]/20 text-[#f4d98a]"
                        : "text-white/75 hover:bg-white/6 hover:text-white"
                    }`
                  }
                >
                  Contact
                </NavLink>
              </motion.div>

              {/* Mobile CTA */}
              {/* <motion.div
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                className="mt-3 grid grid-cols-2 gap-3 border-t border-[#a7893f]/15 pt-4"
              >
                <button className="rounded-full border border-[#a7893f]/40 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-[#a7893f]/10 hover:text-[#f4d98a]">
                  Sign In
                </button>
                <button className="rounded-full bg-gradient-to-r from-[#c9a947] to-[#a7893f] px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_16px_rgba(167,137,63,0.3)]">
                  Get Started
                </button>
              </motion.div> */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
