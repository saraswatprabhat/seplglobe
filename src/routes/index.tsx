import { createFileRoute, Link } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Plus,
  Download,
  ShieldCheck,
  BadgeCheck,
  Factory,
  FlaskConical,
  Wrench,
  Cpu,
  Package,
  Cog,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  User,
} from "lucide-react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import isoEcosystem from "@/assets/isometric-ecosystem.jpg";
import factoryCinematic from "@/assets/factory-cinematic.jpg";
import productVaporizer from "@/assets/product-vaporizer.jpg";
import productStorage from "@/assets/product-storage.jpg";
import productManifold from "@/assets/product-manifold.jpg";
import productRegulator from "@/assets/product-regulator.jpg";
import capabilityMachinery from "@/assets/capability-machinery.jpg";
import capabilityLab from "@/assets/capability-lab.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import capFab from "@/assets/cap-fabrication.jpg";
import capTest from "@/assets/cap-testing.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <LeadFormProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <CatalogBar />
        <Nav />
        <Hero />
        <Ecosystem />
        <About />
        <Carousel />
        <Certifications />
        <Segments />
        <Products />
        <Capabilities />
        <Clients />
        <Industries />
        <Dealers />
        <InteractiveMap />
        <ProjectGallery />
        <QualityPolicy />
        <Footer />
        <LeadFormModal />
      </div>
    </LeadFormProvider>
  );
}

/* ============================================================
   TOP CATALOG BAR
============================================================ */
function CatalogBar() {
  const { open } = useLeadForm();
  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-brand text-paper">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 md:px-12 py-2 text-[12px] tracking-wide">
        <span className="hidden sm:inline font-medium">
          Download the SEPL 2026 Product Catalogue — 84 pages of engineering data
        </span>
        <span className="sm:hidden font-medium">SEPL 2026 Catalogue</span>
        <button
          onClick={() => open({ label: "SEPL 2026 Product Catalogue", file: "sepl-catalogue-2026.pdf" })}
          className="group inline-flex items-center gap-2 rounded-full bg-paper/15 hover:bg-paper/25 px-3 py-1 font-medium backdrop-blur transition"
        >
          <Download className="h-3.5 w-3.5" />
          Download PDF
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   NAVIGATION
============================================================ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Products", "Capabilities", "Industries", "Projects", "Contact"];
  return (
    <header
      className={`fixed inset-x-0 z-50 flex justify-center transition-all duration-500 ${
        scrolled ? "top-8 pt-2" : "top-8 pt-4"
      }`}
    >
      <nav
        className={`flex items-center gap-8 rounded-full border hairline px-5 py-2.5 transition-all duration-500 ${
          scrolled
            ? "bg-paper/80 backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.12)]"
            : "bg-paper/50 backdrop-blur-xl"
        }`}
        style={{ maxWidth: "min(96vw, 1040px)", width: "100%" }}
      >
        <a href="#" className="flex items-center gap-2 text-[13px] tracking-tight text-ink">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-brand text-paper text-[10px] font-bold">
            S
          </span>
          <span className="font-semibold tracking-tight">SEPL</span>
        </a>
        <ul className="hidden md:flex items-center gap-6 text-[13px] text-ink-soft">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="relative transition-colors hover:text-ink"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <a
            href="#contact"
            className="group relative flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[12.5px] font-medium text-paper transition-transform hover:scale-[1.02]"
          >
            Request Consultation
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ============================================================
   HERO
============================================================ */
const HERO_WORDS = ["Infrastructure", "Reliability", "Compliance", "Precision"];

function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex items-center gap-3 text-eyebrow mb-10">
          <span className="h-px w-8 bg-ink/40" />
          Saraswat Engineers · Est. 2011
        </div>

        <h1 className="text-display text-[13vw] md:text-[9vw] leading-[0.95]">
          <div className="block">Engineering</div>
          <div className="block text-ink-soft/80 font-medium">Industrial Energy</div>
          <div className="relative block h-[1em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={HERO_WORDS[idx]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                className="inline-block text-brand"
              >
                {HERO_WORDS[idx]}.
              </motion.span>
            </AnimatePresence>
          </div>
        </h1>

        <div className="mt-16 grid grid-cols-12 gap-6">
          <p className="col-span-12 md:col-span-5 md:col-start-7 text-[15px] leading-[1.7] text-ink-soft">
            SEPL designs and manufactures the equipment that moves industrial energy —
            LPG vaporizers, storage systems, manifolds and automation — for more than
            5,000 sites across India and international markets.
          </p>
          <div className="col-span-12 md:col-span-5 md:col-start-7 mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="group flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[13px] font-medium text-paper transition-all hover:gap-3"
            >
              Explore Products
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full border hairline px-6 py-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-24 flex items-end justify-between border-t hairline pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          <span>001 — Manifest</span>
          <span className="hidden md:block">PESO · ISO · CE · BIS · ISI</span>
          <span>India × Global</span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ECOSYSTEM — isometric hotspots (positions aligned to render)
============================================================ */
type Hotspot = {
  id: string;
  x: number;
  y: number;
  title: string;
  desc: string;
};
const HOTSPOTS: Hotspot[] = [
  { id: "bullets", x: 14, y: 58, title: "LPG Bullets", desc: "Horizontal above-ground bullets from 1–500 MT capacity, PESO-approved." },
  { id: "storage", x: 40, y: 40, title: "Storage Tanks", desc: "Large vertical LPG storage with integrated safety and monitoring." },
  { id: "chimney", x: 17, y: 18, title: "Chimney · CEMS", desc: "Industrial stack fitted with a Continuous Emission Monitoring System (CEMS) — real-time SOx, NOx, CO, PM and opacity reporting to CPCB / SPCB." },
  { id: "bagfilter", x: 25, y: 30, title: "Bag Filter", desc: "Pulse-jet bag house for particulate abatement upstream of the stack — >99% collection efficiency, PLC-controlled." },
  { id: "transport", x: 70, y: 35, title: "LPG Transportation", desc: "PESO-approved bobtails and tankers under the loading canopy." },
  { id: "vaporizer", x: 50, y: 72, title: "Vaporizers", desc: "GasMax water-bath and electric vaporizers for continuous industrial duty." },
  { id: "manifold", x: 74, y: 70, title: "Cylinder Manifolds", desc: "Automatic manifold banks with integrated regulation and safety." },
  { id: "control", x: 92, y: 55, title: "Control Room", desc: "SCADA-ready control, gas detection and remote monitoring." },
  { id: "stp", x: 25, y: 82, title: "STP · Water Analyser", desc: "Sewage treatment plant paired with an online Water Analyser — live pH, TDS, BOD/COD, turbidity and flow reported to the SCADA." },
];

function Ecosystem() {
  const [active, setActive] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  };

  return (
    <section className="relative bg-paper-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-14 flex items-end justify-between gap-8">
          <div>
            <div className="text-eyebrow mb-6">002 — Ecosystem</div>
            <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-4xl">
              A single ecosystem, engineered end to end.
            </h2>
          </div>
          <p className="hidden md:block max-w-xs text-[14px] leading-[1.7] text-ink-soft">
            Hover the pulsing markers to see how SEPL powers industry — from bulk
            storage to the burner tip.
          </p>
        </div>

        <div
          ref={wrapRef}
          onMouseMove={onMove}
          onMouseLeave={() => setMouse({ x: 0, y: 0 })}
          className="relative overflow-hidden rounded-[28px] border hairline bg-white"
          style={{ aspectRatio: "16 / 10" }}
        >
          <motion.img
            src={isoEcosystem}
            alt="SEPL industrial ecosystem"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ x: mouse.x * -12, y: mouse.y * -12, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          />

          {HOTSPOTS.map((h) => (
            <HotspotDot
              key={h.id}
              hotspot={h}
              active={active === h.id}
              onEnter={() => setActive(h.id)}
              onLeave={() => setActive((c) => (c === h.id ? null : c))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function HotspotDot({
  hotspot,
  active,
  onEnter,
  onLeave,
}: {
  hotspot: Hotspot;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const panelRight = hotspot.x > 55;
  const panelBottom = hotspot.y < 40;
  return (
    <div
      className="absolute"
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: "translate(-50%, -50%)" }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="relative">
        <span className="hotspot-ring absolute inset-0 rounded-full bg-brand/50" />
        <button
          aria-label={hotspot.title}
          className="relative grid h-4 w-4 place-items-center rounded-full bg-brand shadow-[0_0_0_3px_rgba(255,255,255,0.95)] transition-transform hover:scale-125"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-paper" />
        </button>

        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="absolute z-10 w-64 rounded-2xl border hairline bg-white/90 p-5 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)]"
              style={{
                left: panelRight ? "auto" : "24px",
                right: panelRight ? "24px" : "auto",
                top: panelBottom ? "24px" : "auto",
                bottom: panelBottom ? "auto" : "24px",
              }}
            >
              <div className="text-eyebrow text-brand mb-2">Product</div>
              <div className="text-display text-xl mb-2">{hotspot.title}</div>
              <p className="text-[12.5px] leading-[1.6] text-ink-soft mb-4">{hotspot.desc}</p>
              <a
                href="#products"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-ink hover:text-brand"
              >
                Learn more <ArrowUpRight className="h-3 w-3" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT — typographic + stat cards
============================================================ */
function About() {
  const cards: { k: string; v: string; sub: string }[] = [
    { k: "Founded", v: "2011", sub: "Fifteen years of engineering craft" },
    { k: "Discipline", v: "LPG × Gas", sub: "Industrial vaporizers, storage, automation" },
    { k: "Reach", v: "India + 12", sub: "Domestic and international deployments" },
    { k: "Standards", v: "5 marks", sub: "PESO · ISO · CE · BIS · ISI certified" },
  ];
  return (
    <section id="about" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">003 — About SEPL</div>
        <h2 className="text-display text-[9vw] md:text-[5vw] max-w-5xl mb-16 leading-[0.98]">
          Engineering <span className="text-brand">safer</span> industrial gas
          infrastructure — since 2011.
        </h2>

        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-7 space-y-6 text-[16.5px] leading-[1.75] text-ink-soft">
            <p className="text-[20px] md:text-[24px] leading-[1.5] text-ink font-medium tracking-tight">
              We are <span className="text-brand">Saraswat Engineers</span> — India's
              leading PESO-approved manufacturer of industrial LPG vaporizers and
              gas handling equipment.
            </p>
            <p>
              From a single vaporizer in 2011 to <strong className="text-ink">5,000+ installations</strong>{" "}
              across India and 12 international markets, our discipline hasn't
              changed: <strong className="text-ink">design like lives depend on it</strong>{" "}
              — because they do.
            </p>
            <p>
              Our catalogue spans <strong className="text-ink">GasMax vaporizers,
              LOT & VOT systems, cylinder manifolds, commercial burners, safety
              valves</strong> and complete industrial gas handling equipment — each
              built and tested in-house under PESO, ISO, CE, BIS and ISI regimes.
            </p>
            <p>
              Every solution is engineered around three constants —{" "}
              <span className="text-brand font-medium">safety</span>,{" "}
              <span className="text-brand font-medium">compliance</span> and{" "}
              <span className="text-brand font-medium">reliability</span>.
            </p>
          </div>

          <div className="col-span-12 md:col-span-5 grid grid-cols-2 gap-4">
            {cards.map((c) => (
              <div
                key={c.k}
                className="group relative overflow-hidden rounded-2xl border hairline bg-paper-soft p-6 transition-all hover:border-brand/40 hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]"
              >
                <div className="text-eyebrow mb-4">{c.k}</div>
                <div className="text-display text-[36px] leading-[1] mb-3 text-ink">
                  {c.v}
                </div>
                <div className="text-[12px] leading-[1.5] text-ink-soft">{c.sub}</div>
                <span className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-brand/8 transition-transform group-hover:scale-125" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CAROUSEL — auto rotating hero-band
============================================================ */
const CAROUSEL_SLIDES = [
  {
    img: factoryCinematic,
    kicker: "Manufacturing",
    title: "Precision at production scale.",
    body: "Every vaporizer, manifold and skid is built inside our PESO-audited facility with certified welders and full NDT protocols.",
  },
  {
    img: gallery1,
    kicker: "Storage",
    title: "Bullets built to outlast decades.",
    body: "Above-ground and mounded LPG storage from 1 to 500 MT — engineered, hydro-tested, and certified in-house.",
  },
  {
    img: gallery3,
    kicker: "Turnkey Projects",
    title: "From foundation to first fire.",
    body: "500+ turnkey LPG installations delivered across chemical, food, pharma, hospitality and infrastructure.",
  },
  {
    img: gallery2,
    kicker: "Control & Safety",
    title: "SCADA-ready, always monitored.",
    body: "Integrated gas detection, automation and remote telemetry give full plant visibility, twenty-four seven.",
  },
];

function Carousel() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % CAROUSEL_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const stats: [string, string][] = [
    ["15+", "Years"],
    ["5,000+", "Installations"],
    ["12", "Countries"],
    ["5", "Certifications"],
  ];

  const active = CAROUSEL_SLIDES[i];

  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1600px] px-4 md:px-6">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-[32px] border hairline bg-ink"
          style={{ aspectRatio: "16 / 8" }}
        >
          <AnimatePresence>
            <motion.img
              key={active.img}
              src={active.img}
              alt=""
              className="absolute inset-0 h-[112%] w-full object-cover"
              style={{ y }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1.02 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              loading="lazy"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />

          {/* text */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  >
                    <div className="text-eyebrow text-brand mb-4">{active.kicker}</div>
                    <h3 className="text-display text-white text-[7vw] md:text-[3.4vw] leading-[1.02] mb-4">
                      {active.title}
                    </h3>
                    <p className="max-w-lg text-[13.5px] md:text-[15px] text-white/75 leading-[1.65]">
                      {active.body}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* stat panels */}
              <div className="col-span-12 md:col-span-5 grid grid-cols-2 gap-3">
                {stats.map(([n, l]) => (
                  <div
                    key={l}
                    className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl"
                  >
                    <div className="text-display text-white text-[28px] leading-none">{n}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/70">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* dots */}
            <div className="mt-8 flex items-center gap-3">
              {CAROUSEL_SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  onClick={() => setI(idx)}
                  className="group relative h-1 w-16 overflow-hidden rounded-full bg-white/20"
                  aria-label={`Slide ${idx + 1}`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 bg-brand transition-all duration-500 ${
                      idx === i ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CERTIFICATIONS
============================================================ */
const CERTS = [
  {
    code: "PESO",
    full: "Petroleum & Explosives Safety Organisation",
    body: "Every SEPL LPG product carries valid PESO approval — the statutory clearance for design, fabrication and use of LPG equipment in India.",
    scope: "Design · Fabrication · Storage · Transport",
  },
  {
    code: "ISO 9001",
    full: "Quality Management Systems",
    body: "SEPL operates a certified ISO 9001:2015 quality management system covering design, manufacturing, testing and after-sales support.",
    scope: "QMS · Traceability · Continuous Improvement",
  },
  {
    code: "CE",
    full: "European Conformity — PED 2014/68/EU",
    body: "SEPL pressure equipment complies with the European Pressure Equipment Directive for export markets across the EU and UK.",
    scope: "PED Category IV · Notified Body Audit",
  },
  {
    code: "BIS",
    full: "Bureau of Indian Standards",
    body: "Compliance with all applicable BIS product standards — IS 3196, IS 6044, IS 8737 and adjacent codes for LPG service.",
    scope: "IS 3196 · IS 6044 · IS 8737",
  },
  {
    code: "ISI",
    full: "Indian Standards Institute Mark",
    body: "SEPL cylinder manifolds and regulators carry the ISI mark — the consumer-facing conformity mark under BIS.",
    scope: "Regulators · Manifolds · Safety Fittings",
  },
];

function Certifications() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-paper-soft py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">004 — Certifications</div>
        <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-4xl mb-4">
          Compliance you can audit.
        </h2>
        <p className="max-w-xl text-[15px] leading-[1.7] text-ink-soft mb-14">
          Five certifications. One continuous audit trail. Hover a card to preview
          the certificate.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CERTS.map((c, idx) => (
            <button
              key={c.code}
              onClick={() => setOpen(idx)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border hairline bg-white p-5 text-left transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.2)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand/10 text-brand">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-display text-2xl leading-tight mb-1">
                    {c.code}
                  </div>
                  <div className="text-[11px] leading-[1.45] text-ink-soft">
                    {c.full}
                  </div>
                </div>
              </div>
              <span className="absolute right-4 top-4 text-[10px] font-mono text-ink-soft opacity-0 transition group-hover:opacity-100">
                Quick view →
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/70 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="relative w-full max-w-2xl rounded-3xl bg-white p-10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border hairline hover:bg-paper-soft"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="grid grid-cols-[auto_1fr] gap-5 items-center mb-8">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand/10 text-brand">
                  <BadgeCheck className="h-8 w-8" />
                </div>
                <div>
                  <div className="text-eyebrow text-brand mb-1">Certification</div>
                  <div className="text-display text-4xl leading-none">
                    {CERTS[open].code}
                  </div>
                </div>
              </div>
              <div className="text-[16px] font-medium text-ink mb-3">
                {CERTS[open].full}
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-soft mb-6">
                {CERTS[open].body}
              </p>
              <div className="rounded-xl bg-paper-soft p-4">
                <div className="text-eyebrow mb-2">Scope</div>
                <div className="text-[13px] text-ink">{CERTS[open].scope}</div>
              </div>
              <div className="mt-6 aspect-[16/9] rounded-xl border-2 border-dashed border-hairline grid place-items-center text-ink-soft text-[12px]">
                Certificate preview · High-res available on request
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============================================================
   BUSINESS SEGMENTS
============================================================ */
const SEGMENTS = [
  {
    n: "01",
    t: "LPG Projects",
    s: "500+ turnkey installations",
    d: "End-to-end engineering, procurement and commissioning of industrial LPG plants — from soil test to gas-in.",
    img: gallery3,
    icon: Factory,
  },
  {
    n: "02",
    t: "LPG Vaporizers",
    s: "50 – 6,000 kg/hr",
    d: "Water-bath, electric and steam-fired vaporizers designed for continuous industrial duty and hot-swap redundancy.",
    img: productVaporizer,
    icon: Cog,
  },
  {
    n: "03",
    t: "LPG Storage",
    s: "1 – 500 MT capacity",
    d: "Above-ground bullets and mounded storage with PESO-approved design, cathodic protection and integrated safety.",
    img: productStorage,
    icon: Package,
  },
  {
    n: "04",
    t: "Transportation",
    s: "PESO-approved fleet",
    d: "Bobtails, road tankers and mobile transfer systems built for safe bulk LPG movement across India.",
    img: gallery1,
    icon: Wrench,
  },
  {
    n: "05",
    t: "Leak Detection",
    s: "24 / 7 monitoring",
    d: "Fixed and portable gas detection instruments, alarms and integrated safety loops with SCADA feed-through.",
    img: capabilityLab,
    icon: FlaskConical,
  },
  {
    n: "06",
    t: "Automation & Monitoring",
    s: "SCADA + Telemetry",
    d: "Control panels, remote telemetry and analytics dashboards that give full plant visibility, anytime, anywhere.",
    img: gallery2,
    icon: Cpu,
  },
  {
    n: "07",
    t: "Environment Monitoring Systems",
    s: "CEMS · CEQMS · Water Analysers",
    d: "Continuous Emission Monitoring Systems, bag-filter houses and online effluent / water quality analysers — CPCB & SPCB compliant, real-time reporting.",
    img: capabilityLab,
    icon: FlaskConical,
  },
];

function Segments() {
  return (
    <section className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">005 — Business Segments</div>
        <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-5xl mb-20">
          Seven disciplines. One standard of engineering.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SEGMENTS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.19, 1, 0.22, 1] }}
                className="group relative overflow-hidden rounded-[24px] border hairline bg-white transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.18)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.t}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent" />
                  <div className="absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-xl bg-white/95 text-brand backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="absolute top-4 right-4 font-mono text-[11px] tracking-[0.15em] text-white/90">
                    {s.n}
                  </span>
                </div>
                <div className="p-7">
                  <div className="text-display text-2xl mb-2">{s.t}</div>
                  <div className="text-eyebrow text-brand mb-4">{s.s}</div>
                  <p className="text-[13.5px] leading-[1.65] text-ink-soft mb-6">
                    {s.d}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink transition-colors group-hover:text-brand"
                  >
                    Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PRODUCTS — richer cards with tech details
============================================================ */
const PRODUCT_CATS = [
  "All",
  "Vaporizers",
  "Storage",
  "Cylinder Manifolds",
  "Pressure Regulators",
  "Safety Devices",
  "Environment Monitoring",
];

type Product = {
  title: string;
  cat: string;
  tagline: string;
  imgs: string[];
  specs: [string, string][];
};

const PRODUCTS: Product[] = [
  {
    title: "GasMax Water-Bath Vaporizer",
    cat: "Vaporizers",
    tagline: "Continuous-duty vaporization engineered for the harshest industrial loads.",
    imgs: [productVaporizer, capFab, capabilityMachinery, gallery2],
    specs: [
      ["Capacity", "50 – 6,000 kg/hr"],
      ["Fuel", "Steam / Electric / Direct"],
      ["Approval", "PESO · IS 6044"],
      ["Warranty", "24 months"],
    ],
  },
  {
    title: "Mounded LPG Storage Bullet",
    cat: "Storage",
    tagline: "Buried, blast-safe LPG storage from 30 MT to 500 MT.",
    imgs: [productStorage, gallery1, gallery3, factoryCinematic],
    specs: [
      ["Capacity", "30 – 500 MT"],
      ["Material", "SA 516 Gr. 70"],
      ["Approval", "PESO · CCE"],
      ["Design Code", "ASME Sec VIII"],
    ],
  },
  {
    title: "Automatic Cylinder Manifold",
    cat: "Cylinder Manifolds",
    tagline: "Uninterrupted LPG supply with auto-changeover and leak isolation.",
    imgs: [productManifold, capabilityLab, capTest, gallery2],
    specs: [
      ["Banks", "2×2 to 12×12"],
      ["Pressure", "0.5 – 16 bar"],
      ["Approval", "ISI · BIS"],
      ["Body", "Forged brass"],
    ],
  },
  {
    title: "Precision Pressure Regulator",
    cat: "Pressure Regulators",
    tagline: "First-stage and line regulators with locked droop performance.",
    imgs: [productRegulator, capabilityMachinery, capFab, gallery1],
    specs: [
      ["Range", "0.5 – 25 bar"],
      ["Flow", "Up to 400 kg/hr"],
      ["Standard", "IS 9798"],
      ["Body", "Nickel-plated brass"],
    ],
  },
  {
    title: "Electric LPG Vaporizer",
    cat: "Vaporizers",
    tagline: "Compact indirect-heat vaporizer for mid-load industrial kitchens.",
    imgs: [productVaporizer, capTest, capabilityLab, gallery3],
    specs: [
      ["Capacity", "20 – 500 kg/hr"],
      ["Power", "3-phase, 415 V"],
      ["Approval", "PESO"],
      ["Control", "PLC-ready"],
    ],
  },
  {
    title: "Excess Flow Safety Valve",
    cat: "Safety Devices",
    tagline: "Automatic shut-off on line rupture — mandated for all bulk LPG service.",
    imgs: [productRegulator, capabilityMachinery, capFab, gallery2],
    specs: [
      ["Standard", "IS 8737"],
      ["Sizes", "1/2\" – 4\""],
      ["Material", "SS 316"],
      ["Approval", "PESO"],
    ],
  },
  {
    title: "Continuous Emission Monitoring System (CEMS)",
    cat: "Environment Monitoring",
    tagline: "Stack-mounted CEMS for real-time SOx, NOx, CO, CO₂, PM and opacity — CPCB & SPCB compliant.",
    imgs: [capabilityLab, capTest, gallery2, factoryCinematic],
    specs: [
      ["Parameters", "SO₂ · NOx · CO · PM · O₂"],
      ["Communication", "MODBUS · 4-20 mA · OPC"],
      ["Certification", "CPCB · US-EPA methods"],
      ["Data", "Live upload to SPCB server"],
    ],
  },
  {
    title: "Online Water / Effluent Analyser",
    cat: "Environment Monitoring",
    tagline: "Continuous water quality analyser for STPs and ETPs — pH, TDS, BOD, COD, turbidity, flow.",
    imgs: [capabilityLab, gallery2, capTest, gallery3],
    specs: [
      ["Parameters", "pH · TDS · BOD · COD · TSS"],
      ["Accuracy", "±1% FS"],
      ["Output", "4-20 mA · RS-485"],
      ["Certification", "CPCB approved"],
    ],
  },
  {
    title: "Pulse-Jet Bag Filter House",
    cat: "Environment Monitoring",
    tagline: "High-efficiency particulate abatement upstream of the stack — >99% collection.",
    imgs: [capFab, capabilityMachinery, factoryCinematic, gallery3],
    specs: [
      ["Efficiency", ">99% @ 5 µm"],
      ["Flow", "5,000 – 200,000 m³/hr"],
      ["Media", "PTFE · Aramid · Polyester"],
      ["Cleaning", "Pulse-jet, PLC-timed"],
    ],
  },
];

function Products() {
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () => (cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)),
    [cat],
  );

  return (
    <section id="products" className="bg-paper-soft py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">006 — Our Products</div>
        <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-5xl mb-8">
          Engineered products that move industry.
        </h2>
        <p className="max-w-xl text-[15px] leading-[1.7] text-ink-soft mb-14">
          Every product carries the certifications, drawings and test reports our
          clients audit against. Full technical dossier available on request.
        </p>

        <div className="mb-14 flex flex-wrap gap-2">
          {PRODUCT_CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-[12.5px] transition-all ${
                cat === c
                  ? "border-brand bg-brand text-paper"
                  : "hairline text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="group relative grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-6 rounded-[24px] border hairline bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.18)]"
              >
                <ProductImageCarousel imgs={p.imgs} title={p.title} />
                <div className="flex flex-col">
                  <div className="text-eyebrow text-brand mb-2">{p.cat}</div>
                  <div className="text-display text-[24px] leading-tight mb-2">
                    {p.title}
                  </div>
                  <p className="text-[13px] leading-[1.6] text-ink-soft mb-4">
                    {p.tagline}
                  </p>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t hairline pt-4 mb-5">
                    {p.specs.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft font-mono">
                          {k}
                        </dt>
                        <dd className="text-[13px] font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto flex items-center justify-between gap-3">
                    <Link
                      to="/products/gasmax"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] font-medium text-paper transition-colors hover:bg-brand"
                    >
                      Product page <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <DatasheetButton title={p.title} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   CAPABILITIES — selectable, image swaps to front
============================================================ */
const CAPS = [
  {
    t: "Fabrication",
    d: "In-house cutting, forming and certified welding of pressure vessels and skids. Full material traceability.",
    img: capFab,
    stats: [["12", "Bays"], ["6", "Welders"], ["100%", "Traceable"]] as [string, string][],
  },
  {
    t: "Testing Laboratory",
    d: "Hydrotest, pneumatic and leak-tightness verification on every unit — with third-party witness on request.",
    img: capTest,
    stats: [["100%", "Hydro-tested"], ["3", "Test rigs"], ["48h", "Burn-in"]] as [string, string][],
  },
  {
    t: "Machining",
    d: "CNC turning, milling and precision assembly of regulators, valves and manifold components.",
    img: capabilityMachinery,
    stats: [["±0.02", "mm tolerance"], ["24/7", "Runtime"], ["4-axis", "CNC"]] as [string, string][],
  },
  {
    t: "R&D + Design",
    d: "Solid modelling, CFD-verified vaporizer designs and PLC-based control system engineering.",
    img: capabilityLab,
    stats: [["50+", "Patents pending"], ["4", "Engineers"], ["CFD", "Verified"]] as [string, string][],
  },
];

function Capabilities() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((i) => (i + 1) % CAPS.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section id="capabilities" className="bg-ink text-paper py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow text-paper/60 mb-8">007 — Technical Capabilities</div>
        <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-5xl mb-16">
          Precision, built in-house. Every unit, every time.
        </h2>

        <div className="grid grid-cols-12 gap-8 items-stretch">
          {/* image */}
          <div
            className="col-span-12 md:col-span-7 relative overflow-hidden rounded-[28px] border border-paper/10 bg-black"
            style={{ aspectRatio: "4 / 3" }}
            onMouseEnter={() => setAuto(false)}
            onMouseLeave={() => setAuto(true)}
          >
            <AnimatePresence>
              <motion.img
                key={CAPS[active].img}
                src={CAPS[active].img}
                alt={CAPS[active].t}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
              {CAPS[active].stats.map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 backdrop-blur"
                >
                  <div className="text-display text-white text-[20px] leading-none">
                    {n}
                  </div>
                  <div className="mt-1 text-[9.5px] font-mono uppercase tracking-[0.15em] text-white/70">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* list */}
          <ul className="col-span-12 md:col-span-5 flex flex-col">
            {CAPS.map((c, i) => (
              <li key={c.t}>
                <button
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  onMouseEnter={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                  className={`group flex w-full flex-col items-start border-b border-paper/12 py-5 text-left transition-colors ${
                    active === i ? "text-paper" : "text-paper/55 hover:text-paper"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[11px] w-6 text-paper/40">
                        0{i + 1}
                      </span>
                      <span className="text-display text-2xl md:text-3xl">
                        {c.t}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-all ${
                        active === i ? "text-brand opacity-100" : "opacity-0 -translate-x-2"
                      }`}
                    />
                  </div>
                  <AnimatePresence>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="pl-10 pr-4 mt-2 text-[13px] leading-[1.65] text-paper/70 overflow-hidden"
                      >
                        {c.d}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Process */}
        <div className="mt-24 border-t border-paper/15 pt-10">
          <div className="text-eyebrow text-paper/60 mb-8">Manufacturing Process</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {["Design", "Fabrication", "Assembly", "Testing", "Commissioning"].map(
              (s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="border-t border-paper/15 pt-4"
                >
                  <div className="font-mono text-[11px] text-paper/50 mb-2">
                    0{i + 1}
                  </div>
                  <div className="text-display text-xl">{s}</div>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CLIENTS
============================================================ */
const CLIENTS = [
  "Reliance", "Indian Oil", "Bharat Petroleum", "HPCL", "Tata", "Adani",
  "Godrej", "Nestlé", "Hindustan Unilever", "ITC", "Cipla", "Sun Pharma",
];

function Clients() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="border-y hairline py-16 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 mb-10">
        <div className="text-eyebrow">Trusted by</div>
      </div>
      <div className="relative">
        <div className="marquee-track flex gap-16 whitespace-nowrap">
          {row.map((c, i) => (
            <span
              key={c + i}
              className="text-display text-[42px] md:text-[56px] text-ink-soft/40 transition-colors hover:text-brand"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   INDUSTRIES — with client logos + case studies
============================================================ */
type Industry = {
  name: string;
  stat: string;
  summary: string;
  clients: string[];
  caseStudy: { title: string; result: string };
};

const INDUSTRIES: Industry[] = [
  {
    name: "Oil & Gas",
    stat: "1,200+ sites",
    summary:
      "We supply the storage, vaporization and transfer backbone of India's downstream oil & gas industry — from bulk terminals to bottling plants.",
    clients: ["Indian Oil", "BPCL", "HPCL", "Reliance", "Adani"],
    caseStudy: {
      title: "Bulk LPG terminal · Gujarat",
      result: "4×250 MT mounded storage + 3,000 kg/hr vaporization commissioned in 14 weeks.",
    },
  },
  {
    name: "Chemical",
    stat: "800+ plants",
    summary:
      "Certified manifolds, vaporizers and safety loops for chemical parks — with hazardous-area compliant electricals throughout.",
    clients: ["Tata Chemicals", "Aarti Industries", "SRF", "UPL"],
    caseStudy: {
      title: "Specialty chemicals · Dahej",
      result: "Zero LTI over 5 years of continuous LPG feed to reactor trains.",
    },
  },
  {
    name: "Pharmaceutical",
    stat: "450+ facilities",
    summary:
      "GxP-friendly LPG delivery for boilers, incinerators and cGMP kitchens with full documentation and validation support.",
    clients: ["Cipla", "Sun Pharma", "Dr. Reddy's", "Lupin"],
    caseStudy: {
      title: "API plant · Hyderabad",
      result: "Redundant vaporizer pair with hot-swap and remote monitoring — 99.98% uptime.",
    },
  },
  {
    name: "Food Processing",
    stat: "600+ kitchens",
    summary:
      "Industrial burners, manifolds and pressure regulators for continuous-operation food kitchens and processing lines.",
    clients: ["Nestlé", "Britannia", "ITC", "Amul"],
    caseStudy: {
      title: "Ready-to-eat plant · Pune",
      result: "800 kg/hr vaporizer + burner train saving 22% fuel vs prior LPG bank.",
    },
  },
  {
    name: "Hospitality",
    stat: "900+ hotels",
    summary:
      "PESO-approved bulk LPG kitchens for 5-star hotels, resort chains and cloud-kitchen operators nationwide.",
    clients: ["Taj", "Oberoi", "Marriott", "ITC Hotels", "Hyatt"],
    caseStudy: {
      title: "Luxury hotel · Jaipur",
      result: "Bulk kitchen conversion with zero interruption to F&B operations.",
    },
  },
  {
    name: "Textile",
    stat: "300+ mills",
    summary:
      "Vaporizer-fed singeing, drying and finishing lines with automation for consistent process temperatures.",
    clients: ["Vardhman", "Arvind", "Welspun", "Trident"],
    caseStudy: {
      title: "Denim mill · Ahmedabad",
      result: "Twin vaporizer skid + PLC control cut changeover time by 40%.",
    },
  },
  {
    name: "Ceramics",
    stat: "220+ units",
    summary:
      "High-capacity vaporizers and burner trains for tile kilns and sanitary-ware furnaces.",
    clients: ["Kajaria", "Somany", "Cera", "RAK"],
    caseStudy: {
      title: "Tile plant · Morbi",
      result: "6,000 kg/hr vaporization for a triple-kiln line, PESO cleared.",
    },
  },
  {
    name: "Automotive",
    stat: "180+ plants",
    summary:
      "Paint-shop, oven and testing-line LPG systems with hazardous-area classification and interlocks.",
    clients: ["Tata Motors", "Mahindra", "Bajaj", "TVS"],
    caseStudy: {
      title: "Two-wheeler paint shop",
      result: "Interlocked vaporizer + burner package, commissioned during a 72-hour shutdown.",
    },
  },
  {
    name: "Infrastructure",
    stat: "150+ projects",
    summary:
      "Turnkey LPG utilities for airports, metros and large mixed-use developments.",
    clients: ["GMR", "L&T", "Adani", "DIAL"],
    caseStudy: {
      title: "International airport · South India",
      result: "Bulk LPG utility feeding 6 catering kitchens and a lounge complex.",
    },
  },
  {
    name: "Power",
    stat: "80+ stations",
    summary:
      "Standby LPG fuel systems and start-up vaporization for gas turbines and captive power plants.",
    clients: ["NTPC", "Tata Power", "JSW"],
    caseStudy: {
      title: "Captive power · East India",
      result: "Backup LPG line commissioned as HSD alternative with 30-second changeover.",
    },
  },
];

function Industries() {
  const [active, setActive] = useState(0);
  const it = INDUSTRIES[active];

  return (
    <section id="industries" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">008 — Industries We Serve</div>
        <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-5xl mb-20">
          Ten industries. One reliable partner.
        </h2>

        <div className="grid grid-cols-12 gap-8">
          <ul className="col-span-12 md:col-span-5 border-t hairline">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.name}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-center justify-between border-b hairline py-5 text-left transition-colors ${
                    active === i ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-5">
                    <span className="font-mono text-[11px] w-8">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-display text-2xl md:text-3xl">
                      {ind.name}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 transition-all ${
                      active === i ? "opacity-100 text-brand" : "opacity-0 -translate-x-2"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={it.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="sticky top-32 rounded-[28px] border hairline bg-paper-soft p-8 md:p-10"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-eyebrow text-brand">Industry</div>
                  <div className="text-eyebrow">{it.stat}</div>
                </div>
                <div className="text-display text-4xl md:text-5xl mb-5">
                  {it.name}
                </div>
                <p className="text-[14px] leading-[1.7] text-ink-soft mb-8">
                  {it.summary}
                </p>

                <div className="mb-8">
                  <div className="text-eyebrow mb-3">Selected Clients</div>
                  <div className="flex flex-wrap gap-2">
                    {it.clients.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border hairline bg-white px-3 py-1.5 text-[11.5px] font-medium text-ink"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border hairline bg-white p-5">
                  <div className="text-eyebrow text-brand mb-2">Case Study</div>
                  <div className="text-display text-[18px] mb-2 leading-tight">
                    {it.caseStudy.title}
                  </div>
                  <p className="text-[13px] leading-[1.6] text-ink-soft">
                    {it.caseStudy.result}
                  </p>
                </div>

                <a
                  href="#"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-[12.5px] font-medium text-paper hover:scale-[1.02] transition-transform"
                >
                  View {it.name} solutions <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROJECT GALLERY
============================================================ */
const PROJECTS = [
  {
    img: gallery3,
    tag: "Turnkey Project",
    title: "Bulk LPG Terminal — Gujarat",
    body: "4 × 250 MT mounded storage · 3,000 kg/hr vaporization · commissioned in 14 weeks with zero LTI.",
    meta: "2024 · Oil & Gas",
  },
  {
    img: gallery1,
    tag: "Storage",
    title: "500 MT Mounded Bullet — Odisha",
    body: "Largest single-run mounded LPG storage delivered by SEPL under PESO Class-A design regime.",
    meta: "2023 · Chemical",
  },
  {
    img: gallery2,
    tag: "Automation",
    title: "SCADA Retrofit — Pharma Cluster",
    body: "Legacy manifold and vaporizer bank retrofitted with modern telemetry and hazardous-area sensing.",
    meta: "2024 · Pharmaceutical",
  },
  {
    img: factoryCinematic,
    tag: "Vaporization",
    title: "Twin 6,000 kg/hr Skid — Ceramics",
    body: "Highest-throughput SEPL vaporizer skid to date, feeding a triple kiln line in Morbi.",
    meta: "2025 · Ceramics",
  },
];

function ProjectGallery() {
  return (
    <section id="projects" className="bg-paper-soft py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex items-end justify-between gap-8 mb-16">
          <div>
            <div className="text-eyebrow mb-8">009 — Project Gallery</div>
            <h2 className="text-display text-[8vw] md:text-[4.4vw] max-w-3xl">
              Highlights from the field.
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 rounded-full border hairline px-5 py-3 text-[12.5px] text-ink hover:bg-ink hover:text-paper transition"
          >
            All projects <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.19, 1, 0.22, 1] }}
              className="group relative overflow-hidden rounded-[24px] border hairline bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-brand text-paper px-3 py-1 text-[10.5px] font-medium tracking-wide uppercase">
                  {p.tag}
                </span>
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="text-display text-[22px] leading-tight">
                    {p.title}
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="text-[13.5px] leading-[1.65] text-ink-soft mb-4">
                  {p.body}
                </p>
                <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-ink-soft">
                  {p.meta}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   QUALITY POLICY
============================================================ */
const QUALITY_METHODS = [
  { n: "01", t: "Statistical Process Control", d: "Real-time SPC on critical dimensions — welds, thickness, torque, pressure." },
  { n: "02", t: "Elimination through CA-PA", d: "Every non-conformance triggers a corrective and preventive action loop." },
  { n: "03", t: "FMEA", d: "Design and process FMEAs before every new product introduction and revision." },
  { n: "04", t: "Constant Monitoring", d: "Line-side inspection with digital travellers — no unit ships un-verified." },
  { n: "05", t: "Process Capability Study", d: "Cp / Cpk tracking on all measured characteristics against control limits." },
  { n: "06", t: "PPM Level", d: "Defect performance tracked at PPM — public to our top OEM customers." },
  { n: "07", t: "PPAP", d: "Full Production Part Approval Process for automotive and Tier-1 supply." },
  { n: "08", t: "Supplier Performance", d: "Quarterly supplier scorecards on quality, delivery and cost." },
  { n: "09", t: "Root Cause Analysis", d: "5-Why and Fishbone diagnostics on every field return, without exception." },
  { n: "10", t: "Customer Satisfaction", d: "Post-installation NPS and structured feedback fed back into design." },
];

function QualityPolicy() {
  return (
    <section id="quality" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-10 mb-16">
          <div className="col-span-12 md:col-span-7">
            <div className="text-eyebrow mb-8">010 — Quality Policy</div>
            <h2 className="text-display text-[8vw] md:text-[4.4vw] leading-[1] mb-6">
              Quality is a method, not a slogan.
            </h2>
            <p className="max-w-xl text-[15px] leading-[1.75] text-ink-soft">
              SEPL operates a formal quality regime built on ten disciplined
              methods — each one auditable, each one measurable, each one applied
              to every unit that leaves our factory.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 self-end">
            <div className="rounded-2xl border hairline bg-paper-soft p-6">
              <div className="text-eyebrow text-brand mb-3">Quality Charter</div>
              <p className="text-[13.5px] leading-[1.65] text-ink">
                Design like lives depend on it. Build like your name is on it.
                Test like the customer is watching.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-hairline rounded-[24px] overflow-hidden border hairline">
          {QUALITY_METHODS.map((q) => (
            <div
              key={q.n}
              className="group bg-white p-6 transition-colors hover:bg-brand-soft/50"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] tracking-[0.15em] text-ink-soft">
                  {q.n}
                </span>
                <BadgeCheck className="h-4 w-4 text-ink-soft transition-colors group-hover:text-brand" />
              </div>
              <div className="text-display text-[18px] leading-tight mb-3 text-ink">
                {q.t}
              </div>
              <p className="text-[12.5px] leading-[1.6] text-ink-soft">
                {q.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
============================================================ */
/* ============================================================
   LEAD FORM (name / company / phone gate for downloads)
============================================================ */
type LeadRequest = { label: string; file: string };
type LeadCtx = { open: (req: LeadRequest) => void };
const LeadFormContext = createContext<LeadCtx | null>(null);
export function useLeadForm() {
  const ctx = useContext(LeadFormContext);
  if (!ctx) throw new Error("useLeadForm must be used inside LeadFormProvider");
  return ctx;
}

type LeadState = { request: LeadRequest | null };
const LeadStateContext = createContext<{
  state: LeadState;
  close: () => void;
  submit: (data: { name: string; company: string; phone: string }) => void;
} | null>(null);

function LeadFormProvider({ children }: { children: React.ReactNode }) {
  const [request, setRequest] = useState<LeadRequest | null>(null);
  const open = (req: LeadRequest) => setRequest(req);
  const close = () => setRequest(null);
  const submit = () => {
    // In a real backend this would POST to CRM; here we simulate download
    if (request) {
      // eslint-disable-next-line no-console
      console.log("Lead captured for:", request.file);
    }
    setRequest(null);
  };
  return (
    <LeadFormContext.Provider value={{ open }}>
      <LeadStateContext.Provider value={{ state: { request }, close, submit }}>
        {children}
      </LeadStateContext.Provider>
    </LeadFormContext.Provider>
  );
}

function LeadFormModal() {
  const ctx = useContext(LeadStateContext);
  if (!ctx) return null;
  const { state, close, submit } = ctx;
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!state.request) {
      setName("");
      setCompany("");
      setPhone("");
      setDone(false);
    }
  }, [state.request]);

  const canSubmit = name.trim() && company.trim() && phone.trim().length >= 7;

  return (
    <AnimatePresence>
      {state.request && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/70 backdrop-blur-md p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border hairline hover:bg-paper-soft"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {!done ? (
              <>
                <div className="text-eyebrow text-brand mb-2">Almost there</div>
                <div className="text-display text-[26px] leading-tight mb-2">
                  {state.request.label}
                </div>
                <p className="text-[13px] leading-[1.6] text-ink-soft mb-6">
                  Share a few details and we'll email you the file plus supporting drawings.
                </p>

                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!canSubmit) return;
                    submit({ name, company, phone });
                    setDone(true);
                  }}
                >
                  <LeadField label="Full name" value={name} onChange={setName} placeholder="e.g. Priya Sharma" />
                  <LeadField label="Company" value={company} onChange={setCompany} placeholder="e.g. Reliance Industries" />
                  <LeadField label="Phone" value={phone} onChange={setPhone} placeholder="+91 00000 00000" type="tel" />

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-[13px] font-medium text-paper transition disabled:opacity-40 hover:scale-[1.01]"
                  >
                    <Download className="h-4 w-4" />
                    Download now
                  </button>
                  <p className="text-[10.5px] text-ink-soft leading-[1.5]">
                    We use your details only to send this file and follow up on your enquiry.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand">
                  <BadgeCheck className="h-7 w-7" />
                </div>
                <div className="text-display text-[22px] mb-2">Download started</div>
                <p className="text-[13px] text-ink-soft mb-6">
                  Your copy of {state.request.label} is on its way. Our engineering team
                  will reach out within one working day.
                </p>
                <button
                  onClick={close}
                  className="rounded-full border hairline px-5 py-2.5 text-[12.5px] hover:bg-paper-soft"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LeadField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[10.5px] font-mono uppercase tracking-[0.15em] text-ink-soft">
        {label}
      </span>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border hairline bg-paper-soft/60 px-4 py-3 text-[14px] text-ink placeholder:text-ink-soft/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition"
      />
    </label>
  );
}

function DatasheetButton({ title }: { title: string }) {
  const { open } = useLeadForm();
  return (
    <button
      onClick={() =>
        open({ label: `${title} — Datasheet`, file: `${title.replace(/\s+/g, "-").toLowerCase()}.pdf` })
      }
      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-soft hover:text-brand"
    >
      <Download className="h-3.5 w-3.5" />
      Datasheet
    </button>
  );
}

/* ============================================================
   PRODUCT IMAGE CAROUSEL — multi-image slider per product card
============================================================ */
function ProductImageCarousel({ imgs, title }: { imgs: string[]; title: string }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (hover || imgs.length <= 1) return;
    const t = setInterval(() => setI((n) => (n + 1) % imgs.length), 3200);
    return () => clearInterval(t);
  }, [hover, imgs.length]);

  const go = (dir: 1 | -1) =>
    setI((n) => (n + dir + imgs.length) % imgs.length);

  return (
    <div
      className="relative overflow-hidden rounded-[16px] bg-paper-soft aspect-[4/5] group/carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <AnimatePresence>
        <motion.img
          key={imgs[i]}
          src={imgs[i]}
          alt={`${title} — view ${i + 1}`}
          loading="lazy"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <button
        onClick={(e) => {
          e.preventDefault();
          go(-1);
        }}
        aria-label="Previous image"
        className="absolute left-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-white/85 text-ink opacity-0 backdrop-blur transition group-hover/carousel:opacity-100 hover:bg-white"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          go(1);
        }}
        aria-label="Next image"
        className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-white/85 text-ink opacity-0 backdrop-blur transition group-hover/carousel:opacity-100 hover:bg-white"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-1.5">
        {imgs.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.preventDefault();
              setI(idx);
            }}
            aria-label={`Go to image ${idx + 1}`}
            className={`h-1 rounded-full transition-all ${
              idx === i ? "w-6 bg-brand" : "w-1.5 bg-white/80"
            }`}
          />
        ))}
      </div>

      <div className="absolute top-2 right-2 rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-paper backdrop-blur">
        {i + 1}/{imgs.length}
      </div>
    </div>
  );
}

/* ============================================================
   INTERACTIVE GLOBAL PRESENCE MAP
============================================================ */
const MAP_TOPO = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type MapPin = { name: string; coords: [number, number]; scale: "hq" | "site" };
const MAP_PINS: MapPin[] = [
  { name: "India (HQ)", coords: [78.9629, 22.5937], scale: "hq" },
  { name: "United Arab Emirates", coords: [54.3773, 24.4539], scale: "site" },
  { name: "Saudi Arabia", coords: [45.0792, 23.8859], scale: "site" },
  { name: "Bangladesh", coords: [90.3563, 23.685], scale: "site" },
  { name: "Sri Lanka", coords: [80.7718, 7.8731], scale: "site" },
  { name: "Nepal", coords: [84.124, 28.3949], scale: "site" },
  { name: "Kenya", coords: [37.9062, -0.0236], scale: "site" },
  { name: "Nigeria", coords: [8.6753, 9.082], scale: "site" },
  { name: "United Kingdom", coords: [-3.4359, 55.3781], scale: "site" },
  { name: "Germany", coords: [10.4515, 51.1657], scale: "site" },
  { name: "Australia", coords: [133.7751, -25.2744], scale: "site" },
  { name: "United States", coords: [-95.7129, 37.0902], scale: "site" },
];

const MAP_STATS: [string, string, string][] = [
  ["28", "States Served", "Every Indian state with active SEPL installations"],
  ["12", "Export Countries", "PESO + CE certified equipment shipped worldwide"],
  ["5,000+", "Installations", "Vaporizers, storage & manifolds commissioned"],
  ["500+", "Turnkey Projects", "End-to-end LPG plants delivered since 2011"],
];

/* ============================================================
   DEALERS — state-wise dealer/experience-centers
============================================================ */
type Dealer = {
  state: string;
  city: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string;
  cover: string;
  address: string;
  since: string;
};

const DEALERS: Dealer[] = [
  { state: "Maharashtra", city: "Pune", name: "Pritesh Divekar", role: "Regional Partner — West", phone: "+91 98220 41221", email: "pune@seplindia.com", photo: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=600&q=80", cover: "https://images.unsplash.com/photo-1580983230712-42b5f9d6a3d0?w=1200&q=80", address: "SEPL Pune Gas Experience Center, Shivaji Nagar, Pune 411005", since: "2014" },
  { state: "Gujarat", city: "Ahmedabad", name: "Rakesh Patel", role: "Authorized Dealer — Gujarat", phone: "+91 98240 55123", email: "ahmedabad@seplindia.com", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80", cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80", address: "SEPL Gujarat Depot, SG Highway, Ahmedabad 380015", since: "2016" },
  { state: "Tamil Nadu", city: "Chennai", name: "Karthik Subramanian", role: "Sales Executive — South", phone: "+91 90030 77812", email: "chennai@seplindia.com", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80", cover: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=1200&q=80", address: "SEPL South India Office, Guindy Industrial Estate, Chennai 600032", since: "2015" },
  { state: "Karnataka", city: "Bengaluru", name: "Anand Rao", role: "Regional Partner — South", phone: "+91 98450 21134", email: "bengaluru@seplindia.com", photo: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&q=80", cover: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80", address: "SEPL Bengaluru Hub, Peenya Industrial Area, Bengaluru 560058", since: "2017" },
  { state: "Telangana", city: "Hyderabad", name: "Ramesh Reddy", role: "Authorized Dealer — Telangana", phone: "+91 90000 33412", email: "hyderabad@seplindia.com", photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=80", cover: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1200&q=80", address: "SEPL Telangana Office, Jubilee Hills, Hyderabad 500033", since: "2018" },
  { state: "Delhi", city: "New Delhi", name: "Vikram Chauhan", role: "Regional Partner — North", phone: "+91 98110 22398", email: "delhi@seplindia.com", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80", cover: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=1200&q=80", address: "SEPL North India Depot, Okhla Phase III, New Delhi 110020", since: "2013" },
  { state: "West Bengal", city: "Kolkata", name: "Sourav Banerjee", role: "Authorized Dealer — East", phone: "+91 98300 44112", email: "kolkata@seplindia.com", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", cover: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=1200&q=80", address: "SEPL East India Office, Salt Lake Sector V, Kolkata 700091", since: "2016" },
  { state: "Kerala", city: "Kochi", name: "Joseph Mathew", role: "Sales Executive — Kerala", phone: "+91 94470 66123", email: "kochi@seplindia.com", photo: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600&q=80", cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80", address: "SEPL Kerala Office, Kakkanad, Kochi 682030", since: "2019" },
];

function Dealers() {
  const [active, setActive] = useState(0);
  const d = DEALERS[active];
  return (
    <section id="dealers" className="bg-paper text-ink py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-12 items-end">
          <div className="col-span-12 md:col-span-8">
            <div className="text-eyebrow text-ink/60 mb-6">008½ — Dealer Network</div>
            <h2 className="text-display text-[8vw] md:text-[4.4vw] leading-[0.98]">
              Meet your local <br />
              <span className="text-brand">SEPL partner.</span>
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 text-[14px] leading-[1.7] text-ink/70">
            Select a state to open the dealer profile — every partner is factory-trained
            and stocks OEM spares for same-week delivery.
          </p>
        </div>

        <div className="mb-10 flex gap-3 overflow-x-auto pb-3 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap">
          {DEALERS.map((x, i) => (
            <button
              key={x.state}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-[12px] font-mono uppercase tracking-[0.15em] transition ${
                i === active
                  ? "border-brand bg-brand text-paper"
                  : "border-ink/20 text-ink hover:border-brand hover:text-brand"
              }`}
            >
              {x.state}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={d.state}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-12 gap-0 overflow-hidden rounded-[28px] border border-ink/10 bg-paper shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)]"
          >
            <div className="relative col-span-12 md:col-span-7 min-h-[320px] md:min-h-[460px]">
              <img
                src={d.cover}
                alt={`${d.city} SEPL center`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-ink/10 to-transparent" />
              <div className="absolute top-6 left-6 rounded-full bg-brand px-3 py-1 text-[10.5px] font-mono uppercase tracking-[0.18em] text-paper">
                {d.city} · Est. {d.since}
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-eyebrow text-paper/80 mb-2">Experience Center</div>
                <div className="text-display text-paper text-[36px] md:text-[52px] leading-[0.95]">
                  {d.state}
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 relative bg-brand text-paper p-8 md:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-5">
                  <div className="h-20 w-20 md:h-24 md:w-24 overflow-hidden rounded-2xl border-2 border-paper/30 shadow-lg">
                    <img src={d.photo} alt={d.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-paper/70">Point of Contact</div>
                    <div className="text-[26px] md:text-[30px] font-medium leading-tight">{d.name}</div>
                    <div className="text-[13px] text-paper/85 mt-1">{d.role}</div>
                  </div>
                </div>

                <div className="mt-8 h-px bg-paper/20" />

                <ul className="mt-6 space-y-4 text-[13.5px]">
                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-0.5 text-paper/80 shrink-0" />
                    <a href={`tel:${d.phone.replace(/\s+/g, "")}`} className="hover:underline">{d.phone}</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-0.5 text-paper/80 shrink-0" />
                    <a href={`mailto:${d.email}`} className="hover:underline break-all">{d.email}</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-paper/80 shrink-0" />
                    <span className="text-paper/90 leading-[1.55]">{d.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <User className="h-4 w-4 mt-0.5 text-paper/80 shrink-0" />
                    <span className="text-paper/90">Factory-trained · OEM spares stocked</span>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-paper/70">
                <span>Dealer {String(active + 1).padStart(2, "0")} / {String(DEALERS.length).padStart(2, "0")}</span>
                <span>{d.state}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function InteractiveMap() {
  const [hover, setHover] = useState<MapPin | null>(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <section id="presence" className="bg-brand text-paper py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 mb-12 items-end">
          <div className="col-span-12 md:col-span-8">
            <div className="text-eyebrow text-paper/70 mb-6">009 — Global Presence</div>
            <h2 className="text-display text-[8vw] md:text-[4.4vw] leading-[0.98]">
              Engineered in India. <br />
              <span className="text-ink">Trusted worldwide.</span>
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 text-[14px] leading-[1.7] text-paper/85">
            From bulk terminals in Gujarat to hotel kitchens in Nairobi — hover any
            pin to see the country. Our equipment operates across 12 international
            markets and every Indian state.
          </p>
        </div>

        <div
          ref={wrapRef}
          className="relative overflow-hidden rounded-[28px] border border-ink/20 bg-brand"
          onMouseMove={(e) => {
            const r = wrapRef.current?.getBoundingClientRect();
            if (!r) return;
            setTip({ x: e.clientX - r.left, y: e.clientY - r.top });
          }}
        >
          <ComposableMap
            projectionConfig={{ scale: 155 }}
            width={980}
            height={480}
            style={{ width: "100%", height: "auto", background: "transparent" }}
          >
            <Geographies geography={MAP_TOPO}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="oklch(0.18 0.008 60)"
                    stroke="oklch(0.66 0.19 42)"
                    strokeWidth={0.4}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none", fill: "oklch(0.24 0.01 60)" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>
            {MAP_PINS.map((p) => (
              <Marker
                key={p.name}
                coordinates={p.coords}
                onMouseEnter={() => setHover(p)}
                onMouseLeave={() => setHover(null)}
              >
                <g style={{ cursor: "pointer" }}>
                  <circle
                    r={p.scale === "hq" ? 12 : 8}
                    fill="oklch(0.66 0.19 42 / 0.35)"
                    className="hotspot-ring"
                  />
                  <circle
                    r={p.scale === "hq" ? 6 : 4}
                    fill="oklch(0.985 0.002 90)"
                    stroke="oklch(0.14 0.005 60)"
                    strokeWidth={1.5}
                  />
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {hover && (
            <div
              className="pointer-events-none absolute z-10 rounded-full bg-ink text-paper px-3 py-1.5 text-[12px] font-medium shadow-lg"
              style={{
                left: tip.x + 14,
                top: tip.y + 14,
                transform: "translateZ(0)",
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-brand" />
                {hover.name}
              </span>
            </div>
          )}

          <div className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-[10.5px] font-mono uppercase tracking-[0.15em] text-paper backdrop-blur">
            Interactive Map · Hover the pins
          </div>
        </div>

        {/* stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {MAP_STATS.map(([n, l, d]) => (
            <div
              key={l}
              className="rounded-2xl border border-ink/20 bg-ink/10 p-6 backdrop-blur transition hover:bg-ink/20"
            >
              <div className="text-display text-[42px] leading-none text-paper">{n}</div>
              <div className="mt-3 text-[13px] font-medium text-paper">{l}</div>
              <div className="mt-1 text-[11.5px] leading-[1.5] text-paper/75">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow text-paper/50 mb-8">Request Consultation</div>
        <h2 className="text-display text-[10vw] md:text-[6.5vw] leading-[0.98] mb-16">
          Let's engineer <br />
          <span className="text-brand">what's next.</span>
        </h2>

        <div className="grid grid-cols-12 gap-8 border-t border-paper/15 pt-10">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand text-paper text-[10px] font-bold">
                S
              </span>
              <span className="font-semibold">SEPL</span>
            </div>
            <p className="text-[13px] text-paper/60 leading-[1.7] max-w-xs">
              Saraswat Engineers Pvt. Ltd. — India's leading PESO-approved
              manufacturer of industrial LPG infrastructure.
            </p>
          </div>

          {[
            { t: "Company", l: ["About", "Projects", "Careers", "Resources"] },
            { t: "Products", l: ["Vaporizers", "Storage", "Manifolds", "Automation"] },
            { t: "Contact", l: ["hello@sepl.in", "+91 000 000 0000", "Mumbai · India"] },
          ].map((col) => (
            <div key={col.t} className="col-span-6 md:col-span-2 md:col-start-auto">
              <div className="text-eyebrow text-paper/50 mb-4">{col.t}</div>
              <ul className="space-y-3 text-[13px] text-paper/85">
                {col.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-brand transition-colors">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/50">
          <span>© {new Date().getFullYear()} Saraswat Engineers Pvt. Ltd.</span>
          <span>PESO · ISO · CE · BIS · ISI</span>
        </div>
      </div>
    </footer>
  );
}
