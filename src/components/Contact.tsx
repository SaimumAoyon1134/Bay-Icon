import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPhone,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail, MdLocationOn, MdOutlineSupportAgent } from "react-icons/md";

const contactInfo = [
  {
    label: "Phone",
    value: "+880 1616-661156",
    icon: <FaPhone />,
  },
  {
    label: "Hot Line",
    value: "+880 1616-661156",
    icon: <MdOutlineSupportAgent size={24} />,
  },
  {
    label: "E-mail",
    value: "theBay Icon@gmail.com",
    icon: <MdEmail size={22} />,
  },
  {
    label: "Address",
    value:
      "Lotus Kamal Tower-2 (Level-11), 59-61 Gulshan South Avenue, Gulshan-01, Dhaka, Bangladesh, 1212",
    icon: <MdLocationOn size={24} />,
  },
];

const socialLinks = [
  {
    icon: <FaXTwitter />,
    href: "https://x.com/BTM_BANGLADESH",
    label: "X",
  },
  {
    icon: <FaFacebookF />,
    href: "https://web.facebook.com/btmbd?_rdc=1&_rdr#",
    label: "Facebook",
  },
  {
    icon: <FaYoutube />,
    href: "https://www.youtube.com/@BusinessTechnologyMarketing",
    label: "YouTube",
  },
  {
    icon: <FaLinkedinIn />,
    href: "https://www.linkedin.com/in/business-technology-marketing2030",
    label: "LinkedIn",
  },
];

export const Contact = () => {
  const position: [number, number] = [23.743, 90.417];

  return (
    <section className="relative overflow-hidden bg-primary px-6 py-24  md:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(52,211,153,0.12),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.10),transparent_30%)]"></div>
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(110,231,183,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(110,231,183,0.10)_1px,transparent_1px)] [background-size:72px_72px]"></div>

      <div className="absolute left-0 top-20 h-[28rem] w-[28rem] animate-pulse rounded-full bg-bg-blue/20"></div>
      <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] animate-pulse rounded-full bg-bg-blue/20"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <h1 className="mt-6 text-4xl text-bg-blue font-black leading-tight ">
            Please Contact Us
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-black">
            Reach out to BTM for investment information, partnership support,
            project details, and professional hospitality guidance.
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-ebg-blue/15 bg-white/[0.05] p-6 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-bg-blue/30">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bg-blue/70 to-transparent"></div>
            <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition duration-700 group-hover:left-full group-hover:opacity-100"></div>
            <div className="absolute -right-20 -top-20 h-56 w-56 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a7893f]">
                Address Details
              </p>
              <h2 className="mt-3 text-3xl font-black text-bg-blue/90">
                Get In Touch
              </h2>

              <div className="mt-8 space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="group/item flex items-start gap-4 rounded-2xl border hover:text-bg-blue border-bg-blue/10 bg-bg-blue/60 p-4 transition duration-300 hover:-translate-y-1 hover:border-bg-blue/30 hover:bg-bg-blue/10"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bg-blue/15 text-xl ring-1 ring-ebg-blue/20 transition duration-300 group-hover/item:rotate-6 group-hover/item:scale-110 group-hover/item:bg-ebg-blue group-hover/item:text-[#02140f] ">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em]  hover:text-bg-blue">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-7  hover:text-bg-blue">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-ebg-blue/10 bg-bg-blue/60 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
                  Follow Us
                </p>

                <div className="mt-5 flex flex-wrap gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.label}
                      className="flex h-13 w-13 items-center justify-center rounded-2xl border border-ebg-blue/15 bg-bg-blue/70 text-xl text-[#a7893f] transition duration-300 hover:-translate-y-2 hover:border-ebg-blue/30 hover:bg-ebg-blue hover:text-white"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.5rem] border border-ebg-blue/15 bg-white/[0.05] p-4 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl">
            <div className="overflow-hidden rounded-[2rem] border border-ebg-blue/10">
              <MapContainer
                center={position}
                zoom={15}
                scrollWheelZoom={false}
                className="h-[700px] w-full "
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    Gemcon Business Center, New Circular Road, Dhaka – 1217
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="mt-8 group relative overflow-hidden rounded-[2.5rem] border border-ebg-blue/15 bg-white/[0.05] p-6 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-ebg-blue/30 md:p-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ebg-blue/70 to-transparent"></div>
        <div className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition duration-700 group-hover:left-full group-hover:opacity-100"></div>
        <div className="absolute -bottom-20 -right-20 h-72 w-72 animate-pulse rounded-full bg-ebg-blue/10 blur-3xl"></div>

        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#a7893f]">
            Send Message
          </p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
            Let’s Start a Conversation
          </h2>
          <p className="mt-5 text-sm leading-7 text-emerald-50/70">
            Fill out the form below and our professional team will contact you
            as soon as possible.
          </p>

          <form className="mt-10 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#a7893f]">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-ebg-blue/10 bg-[#031f16]/70 px-5 py-4 text-sm text-white outline-none backdrop-blur-md transition focus:border-ebg-blue/50 placeholder:text-emerald-50/35"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#a7893f]">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-ebg-blue/10 bg-[#031f16]/70 px-5 py-4 text-sm text-white outline-none backdrop-blur-md transition focus:border-ebg-blue/50 placeholder:text-emerald-50/35"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#a7893f]">
                Subject
              </label>
              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-2xl border border-ebg-blue/10 bg-[#031f16]/70 px-5 py-4 text-sm text-white outline-none backdrop-blur-md transition focus:border-ebg-blue/50 placeholder:text-emerald-50/35"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#a7893f]">
                Message
              </label>
              <textarea
                placeholder="Leave a message here"
                rows={8}
                className="w-full resize-none rounded-2xl border border-ebg-blue/10 bg-[#031f16]/70 px-5 py-4 text-sm text-white outline-none backdrop-blur-md transition focus:border-ebg-blue/50 placeholder:text-emerald-50/35"
              ></textarea>
            </div>

            <button
              type="button"
              className="w-full rounded-2xl bg-ebg-blue px-7 py-4 text-sm font-black uppercase tracking-[0.2em] text-[#02140f] shadow-xl shadow-emerald-950/30 transition duration-300 hover:-translate-y-1 hover:bg-ebg-blue"
            >
              Submit Message
            </button>
          </form>
        </div>
      </div> */}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};
