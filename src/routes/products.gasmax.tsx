import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Flame,
  Gauge,
  Cpu,
  Wrench,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import productVaporizer from "@/assets/product-vaporizer.jpg";
import capabilityMachinery from "@/assets/capability-machinery.jpg";
import capFab from "@/assets/cap-fabrication.jpg";
import capTest from "@/assets/cap-testing.jpg";

export const Route = createFileRoute("/products/gasmax")({
  head: () => ({
    meta: [
      { title: "GasMax Vaporizer — SEPL" },
      {
        name: "description",
        content:
          "GasMax industrial LPG vaporizer — Standard, Pro and Ultra models. PESO-approved, engineered for continuous-duty vaporization from 50 to 6,000 kg/hr.",
      },
      { property: "og:title", content: "GasMax Vaporizer — SEPL" },
      {
        property: "og:description",
        content:
          "Choose your GasMax model. Standard, Pro and Ultra — engineered water-bath LPG vaporizers for industrial energy.",
      },
    ],
  }),
  component: GasMaxProductPage,
});

/* ==========================================================
   MODEL DATA
========================================================== */
type ModelId = "standard" | "pro" | "ultra";

type Model = {
  id: ModelId;
  name: string;
  tagline: string;
  priceFrom: string;
  emi: string;
  image: string;
  accent: string; // tailwind bg class for chip
  hero: { capacity: string; fuel: string; pressure: string; approval: string };
  keyFeatures: { icon: React.ElementType; title: string; body: string }[];
};

const MODELS: Model[] = [
  {
    id: "standard",
    name: "Gasmax Standard",
    tagline: "Reliable water-bath vaporization for industrial plants.",
    priceFrom: "From ₹ 75,000",
    emi: "From ₹ 8,900/mo. on approved finance",
    image: productVaporizer,
    accent: "bg-brand-soft",
    hero: {
      capacity: "50 – 5000 KG/HR",
      fuel: "Steam / Electric",
      pressure: "0.5 – 17.2 bar",
      approval: "PESO · IS 6044 · ASME BPVC SEC VIII",
    },
    keyFeatures: [
      {
        icon: Flame,
        title: "Ceramic grade internal coating",
        body: "Our vaporizers are 2X more durable than everything else in the market - Thanks to imported marine grade internal tank lining.",
      },
      {
        icon: ShieldCheck,
        title: "Raw material selection - as per ASME BPVC",
        body: "Best grade raw material selection - from Shell and tube, Ceramic coated heaters and electrical equipment. Durability ? Guaranteed !",
      },
      {
        icon: Gauge,
        title: "PESO Approved",
        body: "Full explosion-proof envelope certified for the most hazardous applications. Safety, Guaranteed.",
      },
    ],
  },
  {
    id: "pro",
    name: "Gasmax Pro",
    tagline: "All features on Standard + Liquid level sensor · Inbuilt vapor separator · Pressure switch",
    priceFrom: "From ₹ 95000",
    emi: "From ₹ 14,200/mo. on approved finance",
    image: capabilityMachinery,
    accent: "bg-brand/20",
    hero: {
      capacity: "50 – 5000 KG/HR",
      fuel: "Steam / Electric / Direct",
      pressure: "0.5 – 17.2 bar",
      approval: "PESO · IS 6044 · ASME BPVC SEC VIII",
    },
    keyFeatures: [
      {
        icon: Cpu,
        title: "Onboard PLC & HMI",
        body: "7-inch colour HMI with Modbus RTU / TCP — plugs into your SCADA in minutes.",
      },
      {
        icon: Flame,
        title: "Adaptive burn control",
        body: "Load-following logic modulates heat input to keep bath temperature within ±1 °C.",
      },
      {
        icon: ShieldCheck,
        title: "SIL-2 safety loop",
        body: "Independent safety controller with certified proof-tests for regulated industries.",
      },
      {
        icon: Wrench,
        title: "Predictive maintenance",
        body: "Vibration and temperature trending flags service windows before failure.",
      },
    ],
  },
  {
    id: "ultra",
    name: "Gasmax Ultra",
    tagline: "All features on Pro + Water level sensor ",
    priceFrom: "From ₹ 1,08,000",
    emi: "From ₹ 26,000/mo. on approved finance",
    image: capFab,
    accent: "bg-ink text-paper",
    hero: {
      capacity: "50 – 5000 KG/HR",
      fuel: "Steam / Electric / Direct / Hybrid",
      pressure: "0.5 – 17.2 bar",
      approval: "PESO · IS 6044 · ASME BPVC SEC VIII",
    },
    keyFeatures: [
      {
        icon: Cpu,
        title: "Ceramic grade internal coating",
        body: "Our vaporizers are 2X more durable than everything else in the market - Thanks to imported marine grade internal tank lining.",
      },
      {
        icon: Flame,
        title: "Raw material selection - as per ASME BPVC",
        body: "Best grade raw material selection - from Shell and tube, Ceramic coated heaters and electrical equipment. Durability ? Guaranteed !",
      },
      {
        icon: ShieldCheck,
        title: "PESO Approved",
        body: "Full explosion-proof envelope certified for the most hazardous applications. Safety, Guaranteed.",
      },
      {
        icon: Gauge,
        title: "Best in class safety interlocks",
        body: "Heater protection, pressure loops and liquid overflow — zero single-point safety failures.",
      },
      {
        icon: Wrench,
        title: "10-year shell warranty*",
        body: "Longest pressure-vessel warranty in the LPG industry.",
      },
    ],
  },
];

const COMPARE_ROWS: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Capacity range", values: ["50 – 5000 KG/HR", "50 – 5000 KG/HR", "50 – 5000 KG/HR"] },
  { label: "Design pressure", values: ["17.2 bar", "17.2 bar", "17.2 bar"] },
  { label: "PESO approval", values: [true, true, true] },
  { label: "Inbuilt liquid seperator with Level switch", values: [false, true, true] },
  { label: "Low water level heater safety", values: [false, false, true] },
  { label: "PLC + HMI integration (Optional)", values: [false, true, true] },
  { label: "SIL-2 safety loop", values: [false, true, true] },
  { label: "Cloud telemetry", values: [false, false, true] },
  { label: "Hybrid heat source", values: [false, false, true] },
  { label: "Warranty", values: ["1 Year", "1 Year", "1 Year"] },
];

const TECH_SPECS: [string, string][] = [
  ["Design code", "ASME Sec VIII Div 1"],
  ["Shell material", "SA 516 Gr. 70"],
  ["Tube material", "SA 179 / SS 316"],
  ["Radiography", "100% on longitudinal seams"],
  ["Hydrotest", "1.5× design pressure"],
  ["Bath medium", "Softened water + inhibitor"],
  ["Temperature control", "±5 °C "],
  ["Ambient rating", "-20 °C to +55 °C"],
  ["Ingress protection", "PESO Certified flameproof (electricals)"],
  ["Paint system", "Sa 2.5 blast + epoxy ceramic PU"],
  ["Connections", "ANSI B16.5 flanged"],
  ["Documentation", "GA drawing, WPS/PQR, MTC, IBR (opt.)"],
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "How do I choose between Standard, Pro and Ultra?",
    a: "Standard suits stable mid-load kitchens and small industrial plants up to 500 kg/hr. Pro is engineered for regulated industries (pharma, food, chemicals) that need PLC control and SIL-2 safety. Ultra is built for mega-plants, exports and hazardous-zone installations.",
  },
  {
    q: "Is GasMax approved under PESO in India?",
    a: "Yes. Every GasMax unit ships with PESO approval, IS 6044 test certificate, third-party inspection report and full material traceability.",
  },
  {
    q: "What is the typical delivery time?",
    a: "Standard: 6–8 weeks ex-works. Pro: 8–10 weeks. Ultra: 12–16 weeks depending on approval class and payload.",
  },
  {
    q: "Can GasMax integrate with my existing SCADA?",
    a: "Pro and Ultra ship with Modbus RTU and TCP as standard. Profibus, EtherNet/IP and OPC-UA gateways are available on request.",
  },
  {
    q: "Do you commission the vaporizer on site?",
    a: "Yes. Every project includes SEPL-supervised installation, hydrotest witnessing, PESO liaison and operator training as part of the turnkey scope.",
  },
];

type Coverage = "none" | "care" | "care-plus";
const COVERAGE: { id: Coverage; name: string; price: string; body: string; perks: string[] }[] = [
  {
    id: "none",
    name: "Standard Warranty",
    price: "Included",
    body: "Factory warranty covering pressure shell and control components for the model's default period.",
    perks: ["1 Year standard warranty", "Manufacturing defect cover", "Email + phone support"],
  },
  {
    id: "care",
    name: "SEPL Care",
    price: "+ ₹ 10,000 / YEAR",
    body: "Extends coverage to 5 years and adds two scheduled preventive-maintenance visits per year.",
    perks: [
      "5-year extended warranty",
      "2 preventive-maintenance visits/yr",
      "Priority 48-hr on-site response",
      "Genuine spares at cost",
    ],
  },
  {
    id: "care-plus",
    name: "SEPL Care+",
    price: "+ ₹ 25,000 / YEAR",
    body: "The complete uptime package — 8-year cover, unlimited callouts and remote monitoring included.",
    perks: [
      "8-year extended warranty",
      "Unlimited on-site callouts",
      "Quarterly PM + calibration",
      "24×7 remote monitoring (Ultra)",
      "Loaner unit on major repair",
    ],
  },
];

/* ==========================================================
   PAGE
========================================================== */
function GasMaxProductPage() {
  const [modelId, setModelId] = useState<ModelId>("pro");
  const [coverage, setCoverage] = useState<Coverage>("care");
  const model = useMemo(() => MODELS.find((m) => m.id === modelId)!, [modelId]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <TopBar />
      <BuyHero model={model} modelId={modelId} onSelect={setModelId} />
      <KeyFeatures model={model} />
      <Compare selected={modelId} onSelect={setModelId} />
      <Description />
      <TechSpecs />
      <Coverage coverage={coverage} setCoverage={setCoverage} />
      <FAQ />
      <BottomCta model={model} />
    </div>
  );
}

/* ---------- TOP BAR ---------- */
function TopBar() {
  return (
    <div className="sticky top-0 z-40 border-b hairline bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-3 md:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[12px] text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>SEPL</span>
          <span className="text-hairline">/</span>
          <span>Products</span>
          <span className="text-hairline">/</span>
          <span className="text-ink">GasMax Vaporizer</span>
        </Link>
        <div className="hidden items-center gap-4 text-[12px] text-ink-soft md:flex">
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#compare" className="hover:text-ink">Compare</a>
          <a href="#specs" className="hover:text-ink">Specs</a>
          <a href="#coverage" className="hover:text-ink">Coverage</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </div>
      </div>
    </div>
  );
}

/* ---------- BUY HERO ---------- */
function BuyHero({
  model,
  modelId,
  onSelect,
}: {
  model: Model;
  modelId: ModelId;
  onSelect: (id: ModelId) => void;
}) {
  return (
    <section className="border-b hairline">
      <div className="mx-auto max-w-[1400px] px-6 pb-16 pt-14 md:px-12 md:pt-20">
        <div className="mb-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="min-w-0">
            <div className="text-eyebrow mb-3">Buy GasMax Vaporizer</div>
            <h1 className="text-display text-[10vw] leading-[0.95] md:text-[64px]">
              Engineered heat.<br />
              <span className="text-brand">On demand.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-ink-soft">
              From{" "}
              <span className="font-medium text-ink">{model.priceFrom}</span>{" "}
              — {model.emi}. PESO-approved, delivered nationwide with
              SEPL turnkey commissioning.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            <Pill>Free consultation</Pill>
            <Pill>Turnkey install</Pill>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper-soft md:aspect-[5/4]">
            <AnimatePresence mode="wait">
              <motion.img
                key={model.id}
                src={model.image}
                alt={model.name}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
              {(Object.entries(model.hero) as [string, string][]).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-full bg-paper/85 px-3 py-1.5 text-[11px] font-mono text-ink backdrop-blur-md"
                >
                  <span className="uppercase tracking-[0.14em] text-ink-soft">
                    {k}
                  </span>{" "}
                  · {v}
                </div>
              ))}
            </div>
          </div>

          {/* model selector */}
          <div>
            <div className="mb-4 text-[22px] font-semibold tracking-tight">
              Model. <span className="text-ink-soft">Which is right for you?</span>
            </div>
            <div className="flex flex-col gap-3">
              {MODELS.map((m) => {
                const active = m.id === modelId;
                return (
                  <button
                    key={m.id}
                    onClick={() => onSelect(m.id)}
                    className={`group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                      active
                        ? "border-ink bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]"
                        : "hairline bg-white/60 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-all ${
                        active ? "border-brand bg-brand" : "hairline"
                      }`}
                    >
                      {active && <span className="h-2 w-2 rounded-full bg-paper" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <div className="text-[17px] font-semibold tracking-tight">
                          {m.name}
                        </div>
                        <div className="text-[13px] font-medium text-ink">
                          {m.priceFrom}
                        </div>
                      </div>
                      <p className="mt-1 text-[13px] leading-[1.55] text-ink-soft">
                        {m.tagline}
                      </p>
                      <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                        {m.hero.capacity} · {m.hero.approval}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#coverage"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13px] font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                Configure & get quote <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full border hairline px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink"
              >
                Compare all models
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border hairline bg-paper px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-soft">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

/* ---------- KEY FEATURES (revealed per selected model) ---------- */
function KeyFeatures({ model }: { model: Model }) {
  return (
    <section id="features" className="border-b hairline bg-paper-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-4">Key features · {model.name}</div>
        <h2 className="text-display max-w-4xl text-[8vw] md:text-[4vw]">
          What you get with{" "}
          <span className="text-brand">{model.name.replace("GasMax ", "")}</span>.
        </h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {model.keyFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.5 }}
                className="group relative overflow-hidden rounded-[24px] border hairline bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.3)]"
              >
                <f.icon className="h-6 w-6 text-brand" strokeWidth={1.5} />
                <div className="mt-6 text-[20px] font-semibold tracking-tight">
                  {f.title}
                </div>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-soft">
                  {f.body}
                </p>
                <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- COMPARE ---------- */
function Compare({
  selected,
  onSelect,
}: {
  selected: ModelId;
  onSelect: (id: ModelId) => void;
}) {
  return (
    <section id="compare" className="border-b hairline py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-4">Compare</div>
        <h2 className="text-display text-[8vw] md:text-[4.2vw]">
          Which GasMax is right for you?
        </h2>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-ink-soft">
          Every model shares the same PESO-approved core. The differences are in
          intelligence, safety class and operating envelope.
        </p>

        <div className="mt-16 grid grid-cols-3 gap-4 md:gap-6">
          {MODELS.map((m, i) => (
            <div
              key={m.id}
              className={`group relative flex flex-col overflow-hidden rounded-[24px] border transition-all ${
                selected === m.id
                  ? "border-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.4)]"
                  : "hairline"
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-paper-soft">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 md:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-brand">
                    0{i + 1}
                  </span>
                  {selected === m.id && (
                    <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-paper">
                      Selected
                    </span>
                  )}
                </div>
                <div className="text-[16px] font-semibold tracking-tight md:text-[20px]">
                  {m.name}
                </div>
                <div className="text-[12px] leading-[1.55] text-ink-soft md:text-[13px]">
                  {m.tagline}
                </div>
                <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                  From {m.priceFrom}
                </div>
                <button
                  onClick={() => onSelect(m.id)}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] font-medium text-paper transition-colors hover:bg-brand"
                >
                  Select {m.name.replace("GasMax ", "")}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-16 overflow-hidden rounded-[24px] border hairline">
          <div className="grid grid-cols-4 items-center border-b hairline bg-paper-soft px-4 py-4 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-soft md:px-6">
            <div>Feature</div>
            {MODELS.map((m) => (
              <div
                key={m.id}
                className={`text-center ${selected === m.id ? "text-brand" : ""}`}
              >
                {m.name.replace("GasMax ", "")}
              </div>
            ))}
          </div>
          {COMPARE_ROWS.map((row, idx) => (
            <div
              key={row.label}
              className={`grid grid-cols-4 items-center px-4 py-4 text-[13px] md:px-6 ${
                idx % 2 === 1 ? "bg-paper-soft/50" : ""
              }`}
            >
              <div className="pr-3 text-ink">{row.label}</div>
              {row.values.map((v, i) => (
                <div
                  key={i}
                  className={`flex justify-center text-center ${
                    selected === MODELS[i].id ? "font-medium text-ink" : "text-ink-soft"
                  }`}
                >
                  {typeof v === "boolean" ? (
                    v ? (
                      <Check className="h-4 w-4 text-brand" strokeWidth={2.4} />
                    ) : (
                      <Minus className="h-4 w-4 text-hairline" />
                    )
                  ) : (
                    <span>{v}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- DESCRIPTION ---------- */
function Description() {
  return (
    <section className="border-b hairline bg-paper-soft py-28 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:px-12">
        <div>
          <div className="text-eyebrow mb-4">Product description</div>
          <h2 className="text-display text-[8vw] md:text-[3.6vw]">
            Built to run continuously.
            <br />
            <span className="text-ink-soft">Designed to be trusted.</span>
          </h2>
        </div>
        <div className="space-y-6 text-[15px] leading-[1.75] text-ink-soft">
          <p>
            <span className="font-medium text-ink">GasMax</span> is SEPL's
            flagship water-bath vaporizer platform — engineered from a single
            hydraulic core and scaled across three duty classes. Each unit is
            manufactured in our PESO-approved Faridabad facility, radiographed
            at every longitudinal seam and hydrotested at 1.5× design pressure
            before dispatch.
          </p>
          <p>
            The heat-transfer bath is engineered to keep vapour outlet
            temperature within a tight envelope even under swing loads — so
            downstream regulators, mixers and burners see clean, dry gas. Pro
            and Ultra variants add closed-loop PLC control, SIL-2 safety
            interlocks and, on Ultra, cloud telemetry for predictive uptime.
          </p>
          <p>
            Every GasMax ships with a complete engineering dossier: GA
            drawings, WPS/PQR, material test certificates, third-party
            inspection report and PESO liaison documentation. SEPL
            commissioning engineers handle installation, hydrotest witnessing
            and operator training as part of the turnkey scope.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- TECH SPECS ---------- */
function TechSpecs() {
  return (
    <section id="specs" className="border-b hairline py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-4">Technical specifications</div>
        <h2 className="text-display text-[8vw] md:text-[4vw]">
          The numbers behind the metal.
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2">
          {TECH_SPECS.map(([k, v]) => (
            <div
              key={k}
              className="grid grid-cols-[160px_1fr] items-baseline gap-6 border-b hairline py-5 md:grid-cols-[200px_1fr]"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                {k}
              </div>
              <div className="text-[14px] text-ink">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- COVERAGE ---------- */
function Coverage({
  coverage,
  setCoverage,
}: {
  coverage: Coverage;
  setCoverage: (c: Coverage) => void;
}) {
  return (
    <section id="coverage" className="border-b hairline bg-ink text-paper py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper/60 mb-4">
          SEPL Care · Coverage
        </div>
        <h2 className="text-display max-w-3xl text-[8vw] md:text-[4vw]">
          Extend your uptime.
          <br />
          <span className="text-brand">On your terms.</span>
        </h2>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-paper/70">
          Add SEPL Care to any GasMax model at checkout. Longer warranty,
          scheduled maintenance and priority response — engineered for the
          plants that cannot afford to stop.
        </p>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {COVERAGE.map((c) => {
            const active = coverage === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCoverage(c.id)}
                className={`group relative flex flex-col items-start gap-4 rounded-[24px] border p-7 text-left transition-all ${
                  active
                    ? "border-brand bg-white/[0.06] shadow-[0_30px_80px_-40px_rgba(255,120,60,0.6)]"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border ${
                      active ? "border-brand bg-brand" : "border-white/30"
                    }`}
                  >
                    {active && <span className="h-2 w-2 rounded-full bg-ink" />}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60">
                    {c.price}
                  </span>
                </div>
                <div className="text-[22px] font-semibold tracking-tight">
                  {c.name}
                </div>
                <p className="text-[13.5px] leading-[1.6] text-paper/70">
                  {c.body}
                </p>
                <ul className="mt-2 flex flex-col gap-2 text-[13px] text-paper/80">
                  {c.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b hairline py-28 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:px-12">
        <div>
          <div className="text-eyebrow mb-4">FAQ</div>
          <h2 className="text-display text-[8vw] md:text-[3.6vw]">
            Answers,
            <br />
            <span className="text-brand">engineered.</span>
          </h2>
        </div>
        <div className="divide-y divide-hairline border-y hairline">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full py-6 text-left"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="text-[17px] font-medium tracking-tight text-ink md:text-[19px]">
                    {f.q}
                  </div>
                  <span
                    className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
                      isOpen ? "border-brand bg-brand text-paper rotate-45" : "hairline text-ink-soft"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden pr-14 text-[14.5px] leading-[1.7] text-ink-soft"
                    >
                      <span className="mt-4 block">{f.a}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- BOTTOM CTA ---------- */
function BottomCta({ model }: { model: Model }) {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid gap-8 rounded-[32px] border hairline bg-paper-soft p-8 md:grid-cols-[1fr_auto] md:items-center md:p-14">
          <div>
            <div className="text-eyebrow mb-3">Ready when you are</div>
            <h3 className="text-display text-[7vw] md:text-[2.6vw]">
              Configure your {model.name} and get a quote in 24 hours.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[13px] font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              Request quote <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border hairline px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink"
            >
              Back to SEPL
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// keep unused imports referenced for tree-shaker sanity (no-op)
void ChevronLeft;
void ChevronRight;