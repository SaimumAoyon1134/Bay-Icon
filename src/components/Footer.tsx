import {
  FaFacebookF,
  FaLinkedinIn,
  FaPhone,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-bg-blue  px-6 py-16 text-white md:px-10">
      <div className="pointer-events-none absolute inset-0 "></div>

      <div className="absolute left-0 top-10 h-72 w-72 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>

      <div className="relative mx-auto  overflow-hidden rounded-[2.5rem] bg-white/[0.05] p-8 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl lg:p-10">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-ebg-blue/10 blur-3xl"></div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a7893f]">
              Contact Information
            </p>

            <h2 className="mt-3 text-3xl font-black leading-tight text-white">
              Get In Touch With Bay Icon
            </h2>

            <div className="mt-8 space-y-5">
              <div className="group/item flex items-start gap-4 rounded-2xl  bg-[#031f16]/60 p-4 transition hover:border-ebg-blue/30 hover:bg-ebg-blue/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ebg-blue/15 text-[#a7893f] transition group-hover/item:scale-110 group-hover/item:bg-secondary group-hover/item:text-white">
                  <FaPhone />
                </div>
                <div>
                  <p className="text-sm text-emerald-50/60">Mobile</p>
                  <h4 className="mt-1 font-semibold">+880 1616-661156</h4>
                  {/* <p className="mt-1 text-sm text-emerald-50/60">
                    Help Line: +880 1616-661156
                  </p> */}
                </div>
              </div>

              <div className="group/item flex items-start gap-4 rounded-2xl  bg-[#031f16]/60 p-4 transition hover:border-ebg-blue/30 hover:bg-ebg-blue/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ebg-blue/15 text-[#a7893f] transition group-hover/item:scale-110 group-hover/item:bg-secondary group-hover/item:text-white">
                  <MdEmail size={22} />
                </div>
                <div>
                  <p className="text-sm text-emerald-50/60">Email Address</p>
                  <h4 className="mt-1 font-semibold">theBay Icon@gmail.com</h4>
                </div>
              </div>

              <div className="group/item flex items-start gap-4 rounded-2xl  bg-[#031f16]/60 p-4 transition hover:border-ebg-blue/30 hover:bg-ebg-blue/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ebg-blue/15 text-[#a7893f] transition group-hover/item:scale-110 group-hover/item:bg-secondary group-hover/item:text-white">
                  <MdLocationOn size={24} />
                </div>
                <div>
                  <p className="text-sm text-emerald-50/60">Office Address</p>
                  <h4 className="mt-1 max-w-sm font-semibold leading-7">
                    Lotus Kamal Tower-2 (Level-11), 59-61 Gulshan South Avenue,
                    Gulshan-01, Dhaka, Bangladesh, 1212
                  </h4>
                </div>
              </div>
            </div>
          </div>

          <div className="relative border-y border-secondary py-8 lg:border-x lg:border-y-0 lg:px-8 lg:py-0">
            <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-ebg-blue/10 blur-3xl"></div>

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a7893f]">
                Navigation
              </p>

              <h2 className="mt-3 text-3xl font-black text-white">
                Quick Links
              </h2>

              <div className="mt-8 flex flex-col gap-4">
                {[
                  "About Us",
                  "Contact Us",
                  "Our Services",
                  "Investment Plans",
                  "Projects",
                ].map((link) => (
                  <div
                    key={link}
                    className="group/item rounded-2xl  bg-[#031f16]/60 px-5 py-4 transition duration-300 hover:translate-x-2  hover:bg-bg-blue/10"
                  >
                    <p className="font-semibold text-emerald-50/90">{link}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-ebg-blue/10 blur-3xl"></div>

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a7893f]">
                Stay Connected
              </p>

              <h2 className="mt-3 text-3xl font-black text-white">
                Never Miss an Update
              </h2>

              <p className="mt-5 text-sm leading-7 text-emerald-50/70">
                Subscribe for the latest announcements and helpful insights.
              </p>

              <div className="mt-8 flex items-center overflow-hidden rounded-2xl  bg-[#031f16]/70 backdrop-blur-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-5 py-4 text-sm text-white outline-none placeholder:text-emerald-50/40"
                />

                <button className="m-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-[#02140f] transition hover:scale-105 hover:bg-secondary/90 hover:text-white">
                  Subscribe
                </button>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://www.facebook.com/theBay Icon"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ebg-blue/15 bg-[#031f16]/60 text-xl text-[#a7893f] transition duration-300 hover:-translate-y-2 hover:bg-secondary hover:text-[#02140f]"
                >
                  <FaXTwitter />
                </a>

                <a
                  href="https://www.facebook.com/theBay Icon"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ebg-blue/15 bg-[#031f16]/60 text-xl text-[#a7893f] transition duration-300 hover:-translate-y-2  hover:bg-secondary hover:text-[#02140f]"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.facebook.com/theBay Icon"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ebg-blue/15 bg-[#031f16]/60 text-xl text-[#a7893f] transition duration-300 hover:-translate-y-2  hover:bg-secondary hover:text-[#02140f]"
                >
                  <FaYoutube />
                </a>

                <a
                  href="https://www.facebook.com/theBay Icon"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ebg-blue/15 bg-[#031f16]/60 text-xl text-[#a7893f] transition duration-300 hover:-translate-y-2  hover:bg-secondary hover:text-[#02140f]"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl border-t border-secondary pt-6 text-center">
        <p className="text-sm text-emerald-50/50">
          © 2026 BTM (Business Technology Marketing Limited). All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
