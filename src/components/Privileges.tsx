import { useState, useEffect } from "react";
interface Perk {
  icon: string;
  text: string;
}

interface PrivilegeItem {
  id: string;
  icon: string;
  keyword: string;
  accent: string;
  description: string;
  image: string;
  perks: Perk[];
}

interface ModalProps {
  item: PrivilegeItem;
  onClose: () => void;
}

interface PrivilegeCardProps {
  item: PrivilegeItem;
  onOpen: (item: PrivilegeItem) => void;
}
const privileges = [
  {
    id: "room",
    icon: "https://img.icons8.com/?size=100&id=73&format=png&color=000000",
    tabler: "ti-building",
    keyword: "Room Privileges",
    tagline: "Your home, elevated",
    color: "#C9A96E",
    accent: "#C9A96E",
    accentClass: "text-amber-400",
    borderHover: "hover:border-amber-400/50",
    bgHover: "hover:bg-amber-950/20",
    iconBg: "bg-amber-400/20",
    iconBorder: "border-amber-400/40",
    perkBg: "bg-amber-400/5",
    perkBorder: "border-amber-400/20",
    shadowHover: "hover:shadow-amber-400/10",
    description:
      "Experience unparalleled comfort with exclusive room privileges reserved for our most valued members.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    perks: [
      { icon: "ti-moon", text: "2–7 complimentary stay nights annually" },
      {
        icon: "ti-arrow-up",
        text: "Complimentary room upgrades (subject to availability)",
      },
      {
        icon: "ti-clock",
        text: "Early check-in and late check-out privileges",
      },
      { icon: "ti-crown", text: "Priority access to premium floors" },
    ],
  },
  {
    id: "dining",
    icon: "https://img.icons8.com/?size=100&id=6899&format=png&color=000000",
    tabler: "ti-tools-kitchen-2",
    keyword: "Dining Privileges",
    tagline: "Taste the extraordinary",
    color: "#E8876A",
    accent: "#E8876A",
    accentClass: "text-orange-400",
    borderHover: "hover:border-orange-400/50",
    bgHover: "hover:bg-orange-950/20",
    iconBg: "bg-orange-400/20",
    iconBorder: "border-orange-400/40",
    perkBg: "bg-orange-400/5",
    perkBorder: "border-orange-400/20",
    shadowHover: "hover:shadow-orange-400/10",
    description:
      "Indulge in world-class culinary experiences with exclusive dining privileges at Bay Icon Hotel.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    perks: [
      { icon: "ti-discount-2", text: "10%–20% discount at hotel restaurants" },
      { icon: "ti-coffee", text: "Complimentary breakfast daily" },
      { icon: "ti-star", text: "Exclusive access to VIP dining areas" },
      {
        icon: "ti-cake",
        text: "Birthday & celebration packages with cake or dinner",
      },
    ],
  },
  {
    id: "lifestyle",
    icon: "https://img.icons8.com/?size=100&id=101869&format=png&color=000000",
    tabler: "ti-swimming",
    keyword: "Lifestyle Privileges",
    tagline: "Wellness redefined",
    color: "#6EC4C9",
    accent: "#6EC4C9",
    accentClass: "text-cyan-400",
    borderHover: "hover:border-cyan-400/50",
    bgHover: "hover:bg-cyan-950/20",
    iconBg: "bg-cyan-400/20",
    iconBorder: "border-cyan-400/40",
    perkBg: "bg-cyan-400/5",
    perkBorder: "border-cyan-400/20",
    shadowHover: "hover:shadow-cyan-400/10",
    description:
      "Rejuvenate body and mind with exclusive access to world-class leisure and wellness facilities.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80",
    perks: [
      { icon: "ti-waves", text: "Unlimited swimming pool access" },
      { icon: "ti-barbell", text: "Complimentary gym & fitness center use" },
      {
        icon: "ti-building-skyscraper",
        text: "Exclusive rooftop lounge access",
      },
    ],
  },
  {
    id: "travel",
    icon: "https://img.icons8.com/?size=100&id=49507&format=png&color=000000",
    tabler: "ti-plane",
    keyword: "Travel & Transportation",
    tagline: "Journey in style",
    color: "#8FA8E8",
    accent: "#8FA8E8",
    accentClass: "text-blue-400",
    borderHover: "hover:border-blue-400/50",
    bgHover: "hover:bg-blue-950/20",
    iconBg: "bg-blue-400/20",
    iconBorder: "border-blue-400/40",
    perkBg: "bg-blue-400/5",
    perkBorder: "border-blue-400/20",
    shadowHover: "hover:shadow-blue-400/10",
    description:
      "From airport to adventure, every journey is handled with seamless VIP attention.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
    perks: [
      { icon: "ti-car", text: "Complimentary airport pick-up service" },
      { icon: "ti-map-2", text: "Discounts on tour packages" },
      {
        icon: "ti-sailboat",
        text: "Marine Drive & Saint Martin tour arrangements",
      },
      { icon: "ti-crown", text: "VIP transportation services" },
    ],
  },
  {
    id: "events",
    icon: "https://img.icons8.com/?size=100&id=iXMQdlWTyIp8&format=png&color=000000",
    tabler: "ti-confetti",
    keyword: "Event & Celebration Banefits",
    tagline: "Celebrate in grandeur",
    color: "#C96EB5",
    accent: "#C96EB5",
    accentClass: "text-purple-400",
    borderHover: "hover:border-purple-400/50",
    bgHover: "hover:bg-purple-950/20",
    iconBg: "bg-purple-400/20",
    iconBorder: "border-purple-400/40",
    perkBg: "bg-purple-400/5",
    perkBorder: "border-purple-400/20",
    shadowHover: "hover:shadow-purple-400/10",
    description:
      "Turn your special moments into unforgettable memories with exclusive event privileges.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80",
    perks: [
      {
        icon: "ti-heart",
        text: "Special discounts on wedding & event bookings",
      },
      {
        icon: "ti-presentation",
        text: "Reduced rates on conference hall reservations",
      },
      {
        icon: "ti-calendar-event",
        text: "Priority booking during peak seasons",
      },
    ],
  },
  {
    id: "exclusive",
    icon: "https://img.icons8.com/?size=100&id=7d0u9NUphp9d&format=png&color=000000",
    tabler: "ti-diamond",
    keyword: "Exclusive Member Experiences",
    tagline: "Beyond the ordinary",
    color: "#A8E88F",
    accent: "#A8E88F",
    accentClass: "text-ebg-blue",
    borderHover: "hover:border-ebg-blue/50",
    bgHover: "hover:bg-emerald-950/20",
    iconBg: "bg-ebg-blue/20",
    iconBorder: "border-ebg-blue/40",
    perkBg: "bg-ebg-blue/5",
    perkBorder: "border-ebg-blue/20",
    shadowHover: "hover:shadow-ebg-blue/10",
    description:
      "Access a world reserved for the elite few, with bespoke experiences crafted just for you.",
    image:
      "https://images.unsplash.com/photo-1590447306027-950700f6a895?w=600&q=80",
    perks: [
      { icon: "ti-armchair", text: "Access to the Premium Members' Lounge" },
      { icon: "ti-ticket", text: "Invitations to members-only events" },
      { icon: "ti-gift", text: "Welcome gift hamper on arrival" },
      {
        icon: "ti-ballpen",
        text: "Birthday & anniversary celebration packages",
      },
    ],
  },
  {
    id: "investment",
    icon: "https://img.icons8.com/?size=100&id=DEERgVR9o9rK&format=png&color=000000",
    tabler: "ti-trending-up",
    keyword: "Investment & Long-term Member Benefits",
    tagline: "Grow with us",
    color: "#E8D06A",
    accent: "#E8D06A",
    accentClass: "text-yellow-400",
    borderHover: "hover:border-yellow-400/50",
    bgHover: "hover:bg-yellow-950/20",
    iconBg: "bg-yellow-400/20",
    iconBorder: "border-yellow-400/40",
    perkBg: "bg-yellow-400/5",
    perkBorder: "border-yellow-400/20",
    shadowHover: "hover:shadow-yellow-400/10",
    description:
      "Your membership is more than luxury — it's an investment in an exclusive future with Bay Icon Hotel.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
    perks: [
      { icon: "ti-chart-line", text: "Profit-sharing opportunities" },
      {
        icon: "ti-building-bank",
        text: "Priority access to future investment projects",
      },
      { icon: "ti-rosette", text: "VIP recognition within Bay Icon Hotel" },
    ],
  },
];

const Modal = ({ item, onClose }: ModalProps) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-blue/10 backdrop-blur-sm animate-[fadeIn_0.2s_ease]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-bg-blue/80 rounded-[20px] w-full max-w-[560px] overflow-hidden animate-[slideUp_0.25s_cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          border: `1px solid ${item.accent}40`,
          boxShadow: `0 0 60px ${item.accent}20`,
        }}
      >
        {/* Image Header */}
        <div className="relative h-[200px] overflow-hidden">
          <img
            src={item.image}
            alt={item.keyword}
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a1612]" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 border border-white/20 cursor-pointer text-white text-sm hover:bg-black/70 transition-colors"
          >
            <i className="ti ti-x" />
          </button>
          <div className="absolute bottom-4 left-5">
            <div
              className="inline-block rounded-full px-3 py-0.5 text-[11px] tracking-widest uppercase mb-1.5"
              style={{
                background: `${item.accent}25`,
                border: `1px solid ${item.accent}60`,
                color: item.accent,
              }}
            >
              Premium Benefit
            </div>
            <div
              className="text-[22px] font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {item.keyword}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pt-5 pb-7">
          <p className="text-white font-bold text-sm leading-relaxed mb-5">
            {item.description}
          </p>
          <div className="flex flex-col gap-2.5">
            {item.perks.map((perk: Perk, i: number) => (
              <div
                key={i}
                className="flex items-start gap-3 px-3.5 py-2.5 rounded-[10px]"
                style={{
                  background: `${item.accent}08`,
                  border: `1px solid ${item.accent}20`,
                }}
              >
                <div
                  className="w-[30px] h-[30px] rounded-lg flex items-center justify-center flex-shrink-0 text-[15px]"
                  style={{
                    background: `${item.accent}20`,
                    color: item.accent,
                  }}
                >
                  <i className={`ti ${perk.icon}`} />
                </div>
                <span className="text-white text-sm leading-relaxed pt-0.5">
                  {perk.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.97) } to { opacity: 1; transform: none } }
      `}</style>
    </div>
  );
};

const PrivilegeCard = ({ item, onOpen }: PrivilegeCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(item)}
      className={`
        relative rounded-2xl p-6 cursor-pointer
     transition-all duration-300 ease-out overflow-hidden
        ${
          hovered
            ? " border border-opacity-50 -translate-y-1 shadow-2xl"
            : "border-[#2e2820] bg-white"
        }
      `}
      style={{
        background: hovered
          ? "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)"
          : undefined,
        borderColor: hovered ? `${item.accent}50` : undefined,
        boxShadow: hovered ? `0 12px 40px ${item.accent}18` : undefined,
      }}
    >
      {/* Icon */}
      <div
        className={`
           rounded-xl flex items-center justify-center text-xl mb-4
           transition-all duration-300
          
          ${hovered ? "scale-110" : "scale-100"}
        `}
        style={{ color: item.accent }}
      >
        <img src={item.icon} alt="" />
      </div>

      <div className=" text-bg-blue font-bold mb-3.5">{item.keyword}</div>

      <div
        className={`
          flex items-center gap-1.5 mt-4 text-xs transition-colors duration-300
          ${hovered ? "" : "text-[#3a3028]"}
        `}
        style={{ color: hovered ? item.accent : "secondary" }}
      >
        <span>View details</span>
        <i
          className={`ti ti-arrow-right text-[13px] transition-transform duration-300 ${hovered ? "translate-x-0.5" : ""}`}
        />
      </div>
    </div>
  );
};

const Privileges = () => {
  const [activeModal, setActiveModal] = useState<PrivilegeItem | null>(null);

  return (
    <div className="min-h-screen relative bg-primary  text-[#e8d8c8]">
      <div className="absolute -left-32 top-20 h-[30rem] w-[30rem] rounded-full bg-[#343474]/20 " />

      {/* Header */}

      <div className="mx-auto max-w-7xl grid my-20 items-end gap-10 lg:grid-cols-[58%_42%]">
        <h2 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-bg-blue md:text-6xl">
          Premium Member
          <span className="block bg-gradient-to-r from-[#f4d98a] via-[#a7893f] to-[#f7e59b] bg-clip-text text-transparent">
            Privileges
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-black font-bold">
          Hover over any category to preview — click to explore the full suite
          of exclusive benefits curated for our distinguished members.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4 px-8 pb-20 max-w-[1200px] mx-auto">
        {privileges.map((item) => (
          <PrivilegeCard key={item.id} item={item} onOpen={setActiveModal} />
        ))}
      </div>

      {activeModal && (
        <Modal item={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
};

export default Privileges;
