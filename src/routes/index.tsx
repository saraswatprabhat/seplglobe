import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Plus,
  Download,
  Award,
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
} from "lucide-react";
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
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <CatalogBar />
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
      <ProjectGallery />
      <QualityPolicy />
      <Footer />
    </div>
  );
}

/* ============================================================
   NAVIGATION — floating glass, shrinks on scroll
============================================================ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Products", "Projects", "Industries", "Resources", "Contact"];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-500 ${
        scrolled ? "pt-3" : "pt-6"
      }`}
    >
      <nav
        className={`flex items-center gap-8 rounded-full border hairline px-6 py-3 transition-all duration-500 ${
          scrolled
            ? "bg-paper/70 backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.12)]"
            : "bg-paper/40 backdrop-blur-xl"
        }`}
        style={{ maxWidth: "min(96vw, 980px)", width: "100%" }}
      >
        <a href="#" className="flex items-center gap-2 font-mono text-[13px] tracking-tight text-ink">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-paper text-[10px] font-semibold">
            S
          </span>
          <span className="font-semibold">SEPL</span>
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
            className="group relative flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-paper transition-transform hover:scale-[1.02]"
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
   HERO — typography-first with morphing word
============================================================ */
const HERO_WORDS = ["Infrastructure", "Safety", "Reliability", "Compliance", "Automation", "Precision"];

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

        <h1 className="text-display text-[13vw] md:text-[9.5vw] leading-[0.92]">
          <div className="block">Engineering</div>
          <div className="block">
            <span className="italic text-ink-soft/70">Industrial</span>
          </div>
          <div className="block">
            <span className="italic text-ink-soft/70">Energy</span>
          </div>
          <div className="relative block h-[1em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={HERO_WORDS[idx]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                className="inline-block text-ember"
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
              className="group flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-medium text-paper transition-all hover:gap-3"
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

        {/* running index strip */}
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
   INTERACTIVE ECOSYSTEM — isometric + hotspots
============================================================ */
type Hotspot = {
  id: string;
  x: number; // %
  y: number; // %
  title: string;
  desc: string;
};
const HOTSPOTS: Hotspot[] = [
  { id: "storage", x: 34, y: 32, title: "Storage Solutions", desc: "Above-ground and mounded LPG storage bullets from 1 to 500 MT capacity." },
  { id: "vaporizer", x: 55, y: 68, title: "LPG Vaporizers", desc: "GasMax water-bath and electric vaporizers engineered for continuous industrial duty." },
  { id: "manifold", x: 18, y: 62, title: "Cylinder Manifolds", desc: "Automatic and manual manifold banks with integrated regulation and safety." },
  { id: "transport", x: 72, y: 38, title: "LPG Transportation", desc: "PESO-approved bobtails, tankers and mobile transfer systems." },
  { id: "automation", x: 62, y: 52, title: "Automation & Control", desc: "SCADA-ready control panels, gas detection and remote monitoring." },
  { id: "safety", x: 45, y: 48, title: "Safety Devices", desc: "PRVs, ESVs, excess flow valves and leak detection instruments." },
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
            <h2 className="text-display text-[8vw] md:text-[4.6vw] max-w-4xl">
              A single ecosystem, <span className="italic text-ink-soft/70">engineered end to end.</span>
            </h2>
          </div>
          <p className="hidden md:block max-w-xs text-[14px] leading-[1.7] text-ink-soft">
            Explore the pulsing hotspots to see how SEPL powers industry —
            from bulk storage to the burner tip.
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
            style={{
              x: mouse.x * -18,
              y: mouse.y * -18,
              scale: 1.04,
            }}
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
        <span className="hotspot-ring absolute inset-0 rounded-full bg-ember/50" />
        <button
          aria-label={hotspot.title}
          className="relative grid h-4 w-4 place-items-center rounded-full bg-ink shadow-[0_0_0_3px_rgba(255,255,255,0.9)] transition-transform hover:scale-125"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
        </button>

        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="absolute z-10 w-64 rounded-2xl border hairline bg-white/85 p-5 backdrop-blur-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)]"
              style={{
                left: panelRight ? "auto" : "24px",
                right: panelRight ? "24px" : "auto",
                top: panelBottom ? "24px" : "auto",
                bottom: panelBottom ? "auto" : "24px",
              }}
            >
              <div className="text-eyebrow text-ember mb-2">Product</div>
              <div className="text-display text-xl mb-2">{hotspot.title}</div>
              <p className="text-[12.5px] leading-[1.6] text-ink-soft mb-4">{hotspot.desc}</p>
              <a
                href="#products"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-ink hover:text-ember"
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
   ABOUT
============================================================ */
function About() {
  return (
    <section id="about" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">003 — About SEPL</div>
        <div className="grid grid-cols-12 gap-8">
          <h2 className="col-span-12 md:col-span-8 text-display text-[9vw] md:text-[5vw] mb-16">
            Engineering safer industrial gas <span className="italic text-ink-soft/70">infrastructure.</span>
          </h2>

          <div className="col-span-12 md:col-span-6 space-y-6 text-[15px] leading-[1.75] text-ink-soft">
            <p>
              Welcome to SEPL — Saraswat Engineers Pvt. Ltd. India's leading PESO-approved
              manufacturer of Industrial LPG Vaporizers and Gas Handling Equipment.
            </p>
            <p>
              Since 2011, SEPL has engineered safe, compliant and efficient LPG infrastructure
              across India and international markets. With more than fifteen years of engineering
              expertise and over five thousand successful installations, we manufacture LPG
              Vaporizers, GasMax Vaporizers, LPG LOT Systems, VOT Manifold Accessories, Commercial
              Gas Burners, Safety Valves and complete Industrial Gas Handling Equipment.
            </p>
            <p className="text-ink">
              Every solution is engineered around safety, compliance and reliability — backed by
              PESO, ISO, CE, BIS and ISI certifications.
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9 space-y-8">
            {[
              ["Founded", "2011"],
              ["Discipline", "Industrial LPG · Gas Handling"],
              ["Reach", "India & International Markets"],
              ["Standards", "PESO · ISO · CE · BIS · ISI"],
            ].map(([k, v]) => (
              <div key={k} className="border-t hairline pt-4">
                <div className="text-eyebrow mb-2">{k}</div>
                <div className="text-display text-2xl">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CINEMATIC IMAGE + STATS
============================================================ */
function Cinematic() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const stats: [string, string][] = [
    ["15+", "Years of Engineering Excellence"],
    ["5000+", "Installations Delivered"],
    ["Certified", "PESO · ISO · CE · BIS · ISI"],
  ];

  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1600px] px-4 md:px-6">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-[32px] border hairline"
          style={{ aspectRatio: "16 / 8" }}
        >
          <motion.img
            src={factoryCinematic}
            alt="SEPL manufacturing facility"
            className="absolute inset-0 h-[116%] w-full object-cover"
            style={{ y }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

          <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 md:p-8">
            {stats.map(([n, l], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl"
              >
                <div className="text-display text-[44px] md:text-[64px] text-white leading-none">
                  {n}
                </div>
                <div className="mt-2 text-[12px] font-mono uppercase tracking-[0.15em] text-white/80">
                  {l}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BUSINESS SEGMENTS
============================================================ */
const SEGMENTS = [
  { n: "01", t: "LPG Projects", s: "500+ turnkey projects", d: "End-to-end engineering, procurement and commissioning of industrial LPG installations." },
  { n: "02", t: "LPG Vaporizers", s: "50 – 6000 kg/hr", d: "Water-bath, electric and steam-fired vaporizers for continuous industrial duty." },
  { n: "03", t: "LPG Storage", s: "1 – 500 MT capacity", d: "Above-ground bullets and mounded storage with PESO-approved design." },
  { n: "04", t: "Transportation", s: "PESO-approved fleet", d: "Bobtails, tankers and transfer systems for bulk LPG movement." },
  { n: "05", t: "Leak Detection", s: "24 / 7 monitoring", d: "Gas detection instruments, alarms and integrated safety loops." },
  { n: "06", t: "Automation & Monitoring", s: "SCADA-ready", d: "Control panels, remote telemetry and analytics for full plant visibility." },
];

function Segments() {
  return (
    <section className="bg-paper-soft py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">004 — Business Segments</div>
        <h2 className="text-display text-[8vw] md:text-[4.6vw] max-w-5xl mb-20">
          Six engineering disciplines. <span className="italic text-ink-soft/70">One standard of excellence.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEGMENTS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.19, 1, 0.22, 1] }}
              className="group relative rounded-[28px] border hairline bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]"
            >
              <div className="flex items-start justify-between mb-16">
                <span className="font-mono text-[11px] tracking-[0.15em] text-ink-soft">{s.n}</span>
                <Plus className="h-4 w-4 text-ink-soft transition-all group-hover:rotate-90 group-hover:text-ember" />
              </div>
              <div className="text-display text-3xl md:text-4xl mb-4">{s.t}</div>
              <div className="text-eyebrow text-ember mb-4">{s.s}</div>
              <p className="text-[13.5px] leading-[1.65] text-ink-soft mb-6">{s.d}</p>
              <div className="border-t hairline pt-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-ink transition-colors group-hover:text-ember"
                >
                  Learn more <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PRODUCTS
============================================================ */
const PRODUCT_CATS = [
  "All",
  "Vaporizers",
  "Storage",
  "Cylinder Manifolds",
  "Pressure Regulators",
  "Safety Devices",
  "Automation",
];

const PRODUCTS = [
  { title: "GasMax Water-Bath Vaporizer", cat: "Vaporizers", spec: "50 – 6000 kg/hr", img: productVaporizer },
  { title: "Mounded LPG Storage Bullet", cat: "Storage", spec: "1 – 500 MT", img: productStorage },
  { title: "Automatic Cylinder Manifold", cat: "Cylinder Manifolds", spec: "2×2 to 12×12", img: productManifold },
  { title: "Precision Pressure Regulator", cat: "Pressure Regulators", spec: "0.5 – 25 bar", img: productRegulator },
  { title: "Electric LPG Vaporizer", cat: "Vaporizers", spec: "20 – 500 kg/hr", img: productVaporizer },
  { title: "Excess Flow Safety Valve", cat: "Safety Devices", spec: "PESO IS 8737", img: productRegulator },
];

function Products() {
  const [cat, setCat] = useState("All");
  const filtered = useMemo(
    () => (cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)),
    [cat],
  );

  return (
    <section id="products" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">005 — Our Products</div>
        <h2 className="text-display text-[8vw] md:text-[4.6vw] max-w-5xl mb-8">
          Engineering products <span className="italic text-ink-soft/70">that move industry.</span>
        </h2>
        <p className="max-w-xl text-[15px] leading-[1.7] text-ink-soft mb-14">
          A catalogue engineered around three constants — safety, compliance and reliability.
          Every product carries the standards our clients depend on.
        </p>

        <div className="mb-14 flex flex-wrap gap-2">
          {PRODUCT_CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-[12.5px] transition-all ${
                cat === c
                  ? "border-ink bg-ink text-paper"
                  : "hairline text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="group"
              >
                <div className="relative mb-5 overflow-hidden rounded-[24px] bg-paper-soft" style={{ aspectRatio: "4 / 5" }}>
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-eyebrow text-ember mb-1.5">{p.cat}</div>
                    <div className="text-display text-2xl leading-tight mb-1">{p.title}</div>
                    <div className="font-mono text-[11.5px] text-ink-soft">{p.spec}</div>
                  </div>
                  <a
                    href="#"
                    className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border hairline transition-all group-hover:bg-ink group-hover:text-paper"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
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
   TECHNICAL CAPABILITIES
============================================================ */
function Capabilities() {
  const items = [
    { t: "Production Facility", d: "In-house fabrication with certified welders and NDT protocols.", img: capabilityMachinery },
    { t: "Testing Laboratory", d: "Hydrotest, pneumatic and leak-tightness verification on every unit.", img: capabilityLab },
  ];
  return (
    <section className="bg-ink text-paper py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow text-paper/60 mb-8">006 — Technical Capabilities</div>
        <h2 className="text-display text-[8vw] md:text-[4.6vw] max-w-5xl mb-20">
          Precision, built in-house. <span className="italic text-paper/50">Every unit, every time.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((it) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="mb-6 overflow-hidden rounded-[24px]" style={{ aspectRatio: "4 / 3" }}>
                <img src={it.img} alt={it.t} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="text-display text-3xl mb-3">{it.t}</div>
              <p className="text-[14px] leading-[1.7] text-paper/70 max-w-md">{it.d}</p>
            </motion.div>
          ))}
        </div>

        {/* Process timeline */}
        <div className="mt-24 border-t border-paper/15 pt-10">
          <div className="text-eyebrow text-paper/60 mb-8">Manufacturing Process</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {["Design", "Fabrication", "Assembly", "Testing", "Commissioning"].map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-t border-paper/15 pt-4"
              >
                <div className="font-mono text-[11px] text-paper/50 mb-2">0{i + 1}</div>
                <div className="text-display text-xl">{s}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CLIENTS MARQUEE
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
              className="text-display text-[42px] md:text-[56px] text-ink-soft/40 transition-colors hover:text-ember"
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
   INDUSTRIES
============================================================ */
const INDUSTRIES = [
  { name: "Oil & Gas", stat: "1,200+ sites", products: "Storage · Vaporizers · Transport" },
  { name: "Chemical", stat: "800+ plants", products: "Manifolds · Safety Devices" },
  { name: "Pharmaceutical", stat: "450+ facilities", products: "Vaporizers · Regulators" },
  { name: "Food Processing", stat: "600+ kitchens", products: "Burners · Manifolds" },
  { name: "Hospitality", stat: "900+ hotels", products: "Commercial Systems" },
  { name: "Textile", stat: "300+ mills", products: "Vaporizers · Automation" },
  { name: "Ceramics", stat: "220+ units", products: "Burners · Storage" },
  { name: "Automotive", stat: "180+ plants", products: "Automation · Safety" },
  { name: "Infrastructure", stat: "150+ projects", products: "Turnkey LPG" },
  { name: "Power", stat: "80+ stations", products: "Standby Fuel Systems" },
];

function Industries() {
  const [active, setActive] = useState(0);
  const it = INDUSTRIES[active];

  return (
    <section id="industries" className="py-32 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow mb-8">007 — Industries We Serve</div>
        <h2 className="text-display text-[8vw] md:text-[4.6vw] max-w-5xl mb-20">
          Ten industries. <span className="italic text-ink-soft/70">One reliable partner.</span>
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
                    <span className="text-display text-2xl md:text-3xl">{ind.name}</span>
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 transition-all ${
                      active === i ? "opacity-100 text-ember" : "opacity-0 -translate-x-2"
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
                className="sticky top-32 rounded-[28px] border hairline bg-paper-soft p-10"
              >
                <div className="text-eyebrow text-ember mb-6">Case Study</div>
                <div className="text-display text-4xl md:text-5xl mb-8">{it.name}</div>
                <div className="grid grid-cols-2 gap-6 border-t hairline pt-6">
                  <div>
                    <div className="text-eyebrow mb-2">Installations</div>
                    <div className="text-display text-3xl">{it.stat}</div>
                  </div>
                  <div>
                    <div className="text-eyebrow mb-2">Related Products</div>
                    <div className="text-[13px] text-ink">{it.products}</div>
                  </div>
                </div>
                <a
                  href="#"
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12.5px] font-medium text-paper"
                >
                  View {it.name} Solutions <ArrowUpRight className="h-3.5 w-3.5" />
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
   FOOTER
============================================================ */
function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="text-eyebrow text-paper/50 mb-8">Request Consultation</div>
        <h2 className="text-display text-[10vw] md:text-[6.5vw] leading-[0.95] mb-16">
          Let's engineer <br />
          <span className="italic text-paper/40">what's next.</span>
        </h2>

        <div className="grid grid-cols-12 gap-8 border-t border-paper/15 pt-10">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-paper text-ink text-[10px] font-semibold">S</span>
              <span className="font-semibold">SEPL</span>
            </div>
            <p className="text-[13px] text-paper/60 leading-[1.7] max-w-xs">
              Saraswat Engineers Pvt. Ltd. — India's leading PESO-approved manufacturer of
              industrial LPG infrastructure.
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
                  <li key={i}><a href="#" className="hover:text-ember transition-colors">{i}</a></li>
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
