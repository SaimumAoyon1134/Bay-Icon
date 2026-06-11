import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface QA {
  q: string;
  a: string | React.ReactNode;
}

interface Section {
  icon: string;
  label: string;
  title: string;
  qas: QA[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const SECTIONS: Section[] = [
  {
    icon: "https://img.icons8.com/?size=100&id=49623&format=png&color=000000",
    label: "Section 01",
    title: "Project Overview",
    qas: [
      {
        q: "What is the total project area?",
        a: "The project spans approximately 65,340 square feet — equivalent to around 150 decimals of land.",
      },
      {
        q: "How many luxury rooms will the project have?",
        a: "The development is planned to include approximately 522 luxury rooms.",
      },
      {
        q: "Where is the project located?",
        a: "The project is situated at Sugandha Point, Cox's Bazar — adjacent to Hotel Radisson's plot and opposite Hotel Jaltarang, at Bay Icon Sugandha.",
      },
    ],
  },
  {
    icon: "https://img.icons8.com/?size=100&id=5dCVpURWRngG&format=png&color=000000",
    label: "Section 02",
    title: "Sales & Ownership",
    qas: [
      {
        q: "How many shares will be available for sale?",
        a: "Out of the total 520,000 sq ft, the company will retain 51% ownership under its name, while the remaining 49% will be offered for sale.",
      },
      {
        q: "How many shares have been sold so far?",
        a: "Approximately 100,000 square feet have already been sold.",
      },
      {
        q: "What is the current price per square foot?",
        a: "The current price is BDT 40,000 per square foot.",
      },
      {
        q: "What is the registration cost?",
        a: "The registration fee is BDT 500 per square foot.",
      },
    ],
  },
  {
    icon: "https://img.icons8.com/?size=100&id=4911&format=png&color=000000",
    label: "Section 03",
    title: "Legal & Approvals",
    qas: [
      {
        q: "Have all required government and regulatory approvals been obtained?",
        a: "Initial approvals have already been secured and the project plan has been approved. An application for plan revision has been submitted, while the remaining approvals are currently under process.",
      },
      {
        q: "Are land ownership documents available?",
        a: "Yes. All relevant land ownership documents are available for review at our corporate office.",
      },
      {
        q: "What is the building category?",
        a: "The building is planned as B + G + 13 — Basement + Ground Floor + 13 Floors.",
      },
      {
        q: "When will project registration begin?",
        a: "Registration is expected to start in approximately six months.",
      },
      {
        q: "What documents will customers receive after registration?",
        a: (
          <span>
            Customers will receive:
            <ul className="mt-2 space-y-1">
              {["Deed documents", "Money receipts"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-4 h-px bg-[#C9A84C] inline-block flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <span className="block mt-2">
              The official registration will be completed after full payment is made.
            </span>
          </span>
        ),
      },
    ],
  },
  {
    icon: "https://img.icons8.com/?size=100&id=50561&format=png&color=000000",
    label: "Section 04",
    title: "Construction & Timeline",
    qas: [
      {
        q: "What percentage of land is allocated for construction vs. common spaces?",
        a: "Construction is planned on approximately 65% of the total project area, while the remaining 35% is reserved for common spaces and landscaped areas.",
      },
      {
        q: "When is piling work expected to begin?",
        a: "Piling work is expected to commence after approval of the revised project plan.",
      },
      {
        q: "When is project handover expected?",
        a: "Handover is projected to begin approximately five years after the start of piling work, subject to construction progress.",
      },
      {
        q: "Has the company completed and handed over any previous projects?",
        a: "The company's projects are currently under development. However, the company has successfully completed the registration process for all previously sold land-share projects.",
      },
      {
        q: "How much space will remain under company ownership?",
        a: "The company will retain 51% ownership of the total project space — approximately 265,200 sq ft.",
      },
    ],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function QAItem({ qa, delay }: { qa: QA; delay: number }) {
  return (
    <div
      className="pb-5 mb-5 border-b border-white/5 last:border-none last:pb-0 last:mb-0"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex gap-3 items-start mb-2">
        <span className="flex-shrink-0 mt-0.5 w-[22px] h-[22px] rounded-[3px] border border-[#C9A84C]/30 bg-[#C9A84C]/10 flex items-center justify-center text-[10px] font-semibold text-[#9C7A2E] tracking-widest">
          Q
        </span>
        <p className="font-serif text-[16px] font-medium text-[#E8C97A] leading-snug">
          {qa.q}
        </p>
      </div>
      <div className="pl-8 text-[13px] leading-relaxed text-[#B8C5D4]">{qa.a}</div>
    </div>
  );
}

function AccordionSection({
  section,
  index,
  isOpen,
  onToggle,
}: {
  section: Section;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={[
        "mb-4 rounded-[10px]  overflow-hidden border backdrop-blur-md",
        "bg-bg-blue transition-all duration-300",
        isOpen
          ? "border-[#C9A84C]/50 shadow-[0_8px_40px_rgba(0,0,0,0.3)] bg-bg-blue"
          : "border-[#C9A84C]/18 hover:border-[#C9A84C]/35 ",
      ].join(" ")}
      style={{
        animation: `fadeUp 0.6s ${0.25 + index * 0.07}s ease both`,
      }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className={[
          "w-full flex items-center gap-4 px-7 py-[22px] cursor-pointer text-left",
          "transition-colors duration-200",
          isOpen ? "bg-[rgba(201,168,76,0.06)]" : "hover:bg-[rgba(201,168,76,0.04)]",
        ].join(" ")}
      >
        {/* Icon circle */}
        <div
          className={[
            "w-20 h-20 rounded-full border flex items-center justify-center  flex-shrink-0 transition-all duration-300",
            isOpen
              ? "border-[#C9A84C] bg-secondary"
              : "border-[#C9A84C]/30 bg-white",
          ].join(" ")}
        >
         <img src={section.icon} alt="" className="h-15 w-15" />
        </div>

        {/* Text */}
        <div className="flex-1 text-left">
          <div className="text-[10px] tracking-[0.3em] uppercase font-medium text-[#C9A84C] mb-0.5">
            {section.label}
          </div>
          <div className="font-serif text-[20px] font-medium text-[#F5F0E8] tracking-tight">
            {section.title}
          </div>
        </div>

        {/* Chevron */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="2.5"
          strokeLinecap="round"
          className={`flex-shrink-0 transition-transform duration-[400ms] cubic-bezier(0.34,1.56,0.64,1) ${isOpen ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Panel */}
      <div
        className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ maxHeight: isOpen ? "2000px" : "0" }}
      >
        <div className="px-7 pb-7">
          {/* Divider */}
          <div
            className="w-full h-px mb-6"
            style={{
              background:
                "linear-gradient(90deg, #9C7A2E, rgba(201,168,76,0.2), transparent)",
            }}
          />
          {section.qas.map((qa, qi) => (
            <QAItem key={qi} qa={qa} delay={80 + qi * 50} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <style>{`
       
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeDown { animation: fadeDown 0.8s ease both; }
        .animate-fadeUp   { animation: fadeUp  0.6s ease both; }
      `}</style>

      <div
        className="min-h-screen   relative overflow-x-hidden"
      
      >
        {/* Background glow */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 20%, rgba(201,168,76,0.06) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(201,168,76,0.04) 0%, transparent 50%)
            `,
          }}
        />

        <div className="max-w-[860px] mx-auto px-6 py-12 pb-20 relative z-10">
          {/* ── Header ── */}
          <div className="text-center mb-14 animate-fadeDown">
            <div className="text-2xl tracking-[0.35em] uppercase font-medium text-[#C9A84C] mb-4">
              FAQ- Frequently Asked Questions about
            </div>
            <h1 className="font-serif text-4xl text-secondary leading-tight mb-2">
              Bay Icon{" "}
              <span className="text-black">Sugandha</span>
            </h1>
            <p className="text-[13px] tracking-wider text-bg-blue mt-2">
              Sugandha Point, Cox's Bazar
            </p>
            <div
              className="w-16 h-px mx-auto mt-5"
              style={{
                background: "linear-gradient(90deg, transparent, #C9A84C, transparent)",
              }}
            />
          </div>

      

          {/* ── Stats Bar ── */}
          <div
            className="grid grid-cols-3 gap-px rounded-[4px] overflow-hidden mb-10 border border-[rgba(201,168,76,0.15)]"
            style={{
            
              animation: "fadeUp 0.6s 0.2s ease both",
            }}
          >
            {[
              { val: "522", label: "Luxury Rooms" },
              { val: "65,340", label: "Sq Ft Land Area" },
              { val: "B+G+13", label: "Building Floors" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-bg-blue/90 py-5 px-4 text-center"
              >
                <span className="font-serif block  font-medium text-[#C9A84C] leading-none mb-1.5">
                  {s.val}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-white">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* ── Accordion Sections ── */}
          {SECTIONS.map((sec, i) => (
            <AccordionSection
              key={i}
              section={sec}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}

          {/* ── Footer Note ── */}
          <div
            className="mt-10 px-6 py-5 bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.12)] border-l-[3px] border-l-[#C9A84C] rounded-r-[4px] text-[12px] text-[#B8C5D4] leading-relaxed"
            style={{ animation: "fadeUp 0.6s 0.8s ease both" }}
          >
            <strong className="text-[#C9A84C] font-medium">Office Visit:</strong> For
            document verification including land deeds and approved plans, you are
            welcome to visit our corporate office.&nbsp;|&nbsp;
            <strong className="text-[#C9A84C] font-medium">Disclaimer:</strong> All
            information provided may be revised or updated according to company
            policies and decisions.
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;