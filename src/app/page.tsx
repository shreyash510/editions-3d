import { Fragment } from "react";
import SceneLoader from "@/components/SceneLoader";
import Reveal from "@/components/Reveal";
import HeroCard from "@/components/HeroCard";
import StudioScene from "@/components/StudioScene";
import BillboardScene from "@/components/BillboardScene";
import MembersScene from "@/components/MembersScene";
import GlobeScene from "@/components/GlobeScene";
import RiderScene from "@/components/RiderScene";
import CourtyardScene from "@/components/CourtyardScene";
import FallingGoldScene from "@/components/FallingGoldScene";
import CourierScene from "@/components/CourierScene";
import SketchScene from "@/components/SketchScene";

const SITE = "https://strakly.com";

/** Shared heading block used by every painted section. */
function SectionTitle({ glyph, glyphClass = "text-lime", children }: { glyph: string; glyphClass?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-5">
      <span className={`font-serif text-5xl md:text-6xl ${glyphClass}`}>{glyph}</span>
      <h2 className="font-serif text-6xl leading-none md:text-8xl">{children}</h2>
    </div>
  );
}

/** "The Plan": red-chalk study with a live 3D dumbbell drawing above his finger. */
function SketchSection() {
  return (
    <section id="sketch" className="relative bg-[#ead6b4] text-[#4a1d0c]">
      <SketchScene />
      <div className="px-5 pt-6 pb-24 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="✍" glyphClass="">
            The <em>Plan</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-80">
            Every programme starts as a sketch. Build diet plans and class schedules in Strakly and hand them straight
            to your members. The floating study is real-time 3D, inked onto the paper in sepia.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "Fees, Collected": coins rain from the moonlit sky; her Strakly app counts them. */
function FallingGoldSection() {
  return (
    <section id="gold" className="relative">
      <FallingGoldScene />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/95 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="◎">
            Fees, <em>Collected</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-90">
            Every fee lands the moment a member pays. Receipts, renewals and the month&rsquo;s takings, counted live on
            your phone.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "Personal Training": trainer and client on a bench, glowing Strakly lid, live stars and fireflies. */
function CourtyardSection() {
  return (
    <section id="courtyard" className="relative">
      <CourtyardScene />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/95 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="❦">
            Personal <em>Training</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-90">
            Trainer and client, one laptop. Track PT sessions, diet plans and progress together, long after the last
            set.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "The Round Table": five gym owners with a live, glowing 3D Strakly kettlebell on the table. */
function GlobeSection() {
  return (
    <section id="globe" className="relative bg-[#0e1f22] pt-24">
      <div className="px-5 pb-10 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="✺">
            The Round <em>Table</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-90">
            Five owners, five gyms, one dashboard. Run every branch from a single Strakly account. The kettlebell is
            real-time 3D, built in code. It glows, floats and turns as you scroll.
          </p>
        </Reveal>
      </div>
      <GlobeScene />
    </section>
  );
}

/** "Get Found": classical landscape with a live Strakly billboard. */
function BillboardSection() {
  return (
    <section id="billboard" className="relative">
      <BillboardScene />
      {/* Fade the painting's bottom into the page, with the text on top */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-ink/90" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-12 md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="☼">
            Get <em>Found</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-90">
            Your gym gets its own website, offers and coupons. Strakly puts you on the map, and on the billboard.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** "The Front Desk": live Strakly dashboard on the monitor, the week's classes on the board. */
function StudioSection() {
  return (
    <section id="studio" className="relative mt-24">
      <StudioScene />
      <div className="-mt-px bg-[#efe8da] px-5 pt-10 pb-28 text-ink md:px-12">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle glyph="✎" glyphClass="text-[#5f8a00]">
            The Front <em>Desk</em>
          </SectionTitle>
          <p className="max-w-md text-base opacity-80">
            The owner&rsquo;s view: live members, check-ins and money on one screen, and the week&rsquo;s classes on the
            board. Both are live, warped onto the painting with CSS perspective.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * "After Hours": the 3D scene fades to a starry night and the athlete at the
 * front desk slides in (see NightSky / NightCharacter in Scene.tsx).
 * The text stays pinned on the left while you scroll through.
 */
function NightSection() {
  return (
    <section id="night" className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-start px-5 pt-28 md:px-12">
        <Reveal className="max-w-md">
          <span className="font-serif text-5xl text-lime">✦</span>
          <h2 className="mt-2 font-serif text-6xl leading-none md:text-8xl">
            After <em>Hours</em>
          </h2>
          <p className="mt-5 text-lg opacity-90">
            Open late? Members check in with a QR code or a fingerprint, even when the desk is empty. You see every
            visit, live.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {["QR check-in", "Fingerprint", "Live attendance"].map((t) => (
              <span key={t} className="rounded-full border border-lime/50 bg-ink/40 px-3 py-1 backdrop-blur-md">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Content: Strakly's features, one chapter each. Edit freely.         */
/* ------------------------------------------------------------------ */
type Card = { title: string; text: string };
type Chapter = { id: string; numeral: string; title: string; intro: string; cards: Card[] };

const CHAPTERS: Chapter[] = [
  {
    id: "people",
    numeral: "I",
    title: "Members",
    intro: "Every member, plan and renewal in one place.",
    cards: [
      { title: "Member profiles", text: "Contact details, plan, payments and attendance on one page." },
      { title: "Plans & offers", text: "Monthly, quarterly, PT or custom plans, priced your way." },
      { title: "Join links", text: "Send a link on WhatsApp and new members sign themselves up." },
    ],
  },
  {
    id: "checkins",
    numeral: "II",
    title: "Check-ins",
    intro: "Know who walked in, without a register at the door.",
    cards: [
      { title: "QR check-in", text: "Members scan in with their phone in a second." },
      { title: "Fingerprint", text: "Pair a scanner and check-ins happen on their own." },
      { title: "Attendance reports", text: "Busy hours, regulars and members who have gone quiet." },
    ],
  },
  {
    id: "payments",
    numeral: "III",
    title: "Payments",
    intro: "Fees, receipts and the books, without the spreadsheet.",
    cards: [
      { title: "Fee collection", text: "Record every payment against the member and their plan." },
      { title: "Receipts", text: "Branded receipts, ready to share the moment they pay." },
      { title: "Financial reports", text: "Income, expenses and profit for any month at a glance." },
    ],
  },
  {
    id: "team",
    numeral: "IV",
    title: "Team",
    intro: "Trainers, staff and payroll, organised.",
    cards: [
      { title: "Trainers & PT", text: "Assign clients, track PT enrolments and sessions." },
      { title: "Salary", text: "Staff salaries calculated and recorded every month." },
      { title: "Roles & permissions", text: "Managers, cashiers and trainers see only what they need." },
    ],
  },
  {
    id: "growth",
    numeral: "V",
    title: "Growth",
    intro: "Turn enquiries into members.",
    cards: [
      { title: "Enquiries", text: "Every lead in one list, from first call to joining day." },
      { title: "Gym website", text: "Your own page with plans, photos and a join button." },
      { title: "Coupons & offers", text: "Run festival offers and referral discounts in minutes." },
    ],
  },
  {
    id: "branches",
    numeral: "VI",
    title: "Branches",
    intro: "One gym or ten: the same calm dashboard.",
    cards: [
      { title: "Multi-branch", text: "Switch between branches, or see them all together." },
      { title: "Classes", text: "Schedule classes and see who is booked in." },
      { title: "Diet plans", text: "Write diet plans once and share them with members." },
    ],
  },
];

const NAV = [
  { label: "Features", href: "#people" },
  { label: "Pricing", href: `${SITE}/pricing` },
  { label: "Guide", href: `${SITE}/guide` },
];

// Card art: lime light falling at a different angle on each card.
const LIGHT = [
  [28, 30, 75, 72],
  [70, 25, 25, 75],
  [50, 20, 80, 80],
  [20, 70, 70, 25],
];

export default function Home() {
  return (
    <>
      <SceneLoader />

      {/* ---------------- Nav ---------------- */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-3 text-[13px]">
        <div className="flex items-center gap-8">
          <a href="#top" aria-label="Strakly home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/strakly-logo-light.png" alt="Strakly" className="h-5 w-auto" />
          </a>
          <nav className="hidden gap-6 md:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="opacity-85 hover:opacity-100">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <a href={`${SITE}/login`} className="hidden opacity-85 hover:opacity-100 sm:inline">
            Log in
          </a>
          <a href={`${SITE}/signup`} className="rounded-full bg-lime px-4 py-1.5 font-semibold text-[#0a0a0a]">
            Start free
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* ---------------- Hero ---------------- */}
        <section className="relative flex h-screen items-center justify-center px-6">
          <HeroCard items={CHAPTERS.map(({ id, title, numeral }) => ({ id, title, numeral }))} />
          <span className="absolute bottom-6 text-[11px] tracking-[0.35em] uppercase opacity-75">Scroll</span>
        </section>

        {/* ---------------- Intro strip ---------------- */}
        <section className="flex min-h-[80vh] items-center justify-center px-6 text-center">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] tracking-[0.35em] uppercase opacity-75">Strakly · The Gymnasion</p>
            <h2 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">
              Where ancient training meets <em className="text-lime">modern</em> gym software.
            </h2>
          </Reveal>
        </section>

        {/* ---------------- Chapters, with the painted scenes in between ---------------- */}
        {CHAPTERS.map((c, i) => (
          <Fragment key={c.id}>
            {i === 2 && <NightSection />}
            {i === 4 && <StudioSection />}
            {i === 5 && <BillboardSection />}
            {i === 5 && <MembersScene />}
            {i === 5 && <GlobeSection />}
            {i === 5 && <RiderScene />}
            {i === 5 && <CourtyardSection />}
            {i === 5 && <FallingGoldSection />}
            {i === 5 && <CourierScene />}
            {i === 5 && <SketchSection />}
            <section id={c.id} className="px-5 py-28 md:px-12">
              <div className="mx-auto max-w-6xl">
                <Reveal className="mb-10 flex flex-col gap-2 border-t border-cream/40 pt-6 md:flex-row md:items-end md:justify-between">
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif text-5xl text-lime md:text-6xl">{c.numeral}</span>
                    <h2 className="font-serif text-6xl md:text-8xl">{c.title}</h2>
                  </div>
                  <p className="max-w-sm text-base opacity-90">{c.intro}</p>
                </Reveal>

                <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {c.cards.map((card, k) => {
                    const [x1, y1, x2, y2] = LIGHT[(i + k) % LIGHT.length];
                    return (
                      <article
                        key={card.title}
                        className="group overflow-hidden rounded-2xl border border-cream/20 bg-[#0a0a0a]/55 backdrop-blur-md transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-lime/60"
                      >
                        <div
                          className="relative aspect-[16/10] overflow-hidden transition-transform duration-700 group-hover:scale-105"
                          style={{
                            background: `radial-gradient(circle at ${x1}% ${y1}%, rgba(180,255,0,0.55), transparent 55%),
                                         radial-gradient(circle at ${x2}% ${y2}%, rgba(255,214,140,0.28), transparent 55%),
                                         #101210`,
                          }}
                        >
                          <span className="absolute right-4 bottom-1 font-serif text-[120px] leading-none text-[#0a0a0a]/35 italic">
                            {card.title[0]}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-semibold">{card.title}</h3>
                          <p className="mt-1 text-sm opacity-80">{card.text}</p>
                        </div>
                      </article>
                    );
                  })}
                </Reveal>
              </div>
            </section>
          </Fragment>
        ))}

        {/* ---------------- Finale + footer ---------------- */}
        <section className="flex h-[110vh] flex-col items-center justify-end gap-10 pb-16">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/strakly-logo-light.png" alt="Strakly" className="h-12 w-auto md:h-16" />
            <p className="max-w-md font-serif text-3xl leading-tight md:text-4xl">
              Run your gym, <em className="text-lime">not spreadsheets.</em>
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <a href={`${SITE}/signup`} className="rounded-full bg-lime px-6 py-2.5 font-bold text-[#0a0a0a]">
                Start free: 3 months on us
              </a>
              <a href={`${SITE}/contact`} className="rounded-full border border-cream/50 px-6 py-2.5 font-medium">
                Talk to us
              </a>
            </div>
          </Reveal>
          <footer id="credits" className="max-w-xl text-center text-xs leading-relaxed opacity-70">
            <p>
              <a href={SITE} className="hover:text-lime">
                strakly.com
              </a>{" "}
              · <a href={`${SITE}/privacy-policy`} className="hover:text-lime">Privacy</a> ·{" "}
              <a href={`${SITE}/terms`} className="hover:text-lime">Terms</a>
            </p>
            <p className="mt-2">
              Figures, paintings &amp; backdrop: AI-generated with ChatGPT. Lighting: Poly Haven (CC0). © 2026 Strakly.
            </p>
          </footer>
        </section>
      </main>
    </>
  );
}
