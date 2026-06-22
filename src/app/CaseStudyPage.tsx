import { useEffect, useRef } from "react";
import { motion } from "motion/react";

export type CaseStudyId = 1 | 2 | 3;

interface Props {
  id: CaseStudyId;
  onBack: () => void;
}

// ─── InnoTown ───────────────────────────────────────────────────────────────

function InnoTown() {
  return (
    <>
      <Hero
        eyebrow="Apple Vision Pro · Mixed Reality"
        title="InnoTown"
        subtitle="An Immersive Mixed Reality Experience for Deloitte"
        meta={[
          { label: "Role", value: "Sole UI/UX Designer" },
          { label: "Client", value: "Deloitte" },
          { label: "Platform", value: "Apple Vision Pro" },
          { label: "Industry", value: "Grocery & Retail (POC)" },
          { label: "Year", value: "2024" },
        ]}
      />

      <Body>
        <Section title="Overview">
          <Prose>
            InnoTown is a mixed reality experience designed and built internally for Deloitte
            to solve a recurring challenge: client-facing teams across different industry
            offerings each had their own point of view, research, and innovation assets —
            but no unified way to bring them together for client visits. Solutions were
            scattered across teams, formats, and decks.
          </Prose>
          <Prose>
            InnoTown reimagines this as a single, immersive destination. Built for Apple
            Vision Pro, it transforms a leadership-authored point-of-view white paper into a
            fully spatial, AI-driven storytelling experience — one that adapts in real time
            to who is in the room.
          </Prose>
        </Section>

        <Section title="The Challenge">
          <BulletList items={[
            "Consolidate Deloitte's industry solutions into one cohesive experience",
            "Adapt dynamically to different client personas — business, product, technical",
            "Feel less like a presentation and more like stepping inside the future itself",
            "Use AI meaningfully — not as a gimmick, but as a guide and personalisation engine",
          ]} />
        </Section>

        <Section title="Acute — The AI Guide">
          <Prose>
            The experience opens with <strong>Acute</strong>, a robot companion who acts as
            host and guide throughout the journey. Acute asks for the visitor's name and guest
            ID — lightweight onboarding that allows the system to tailor everything that
            follows to the visitor's industry and role.
          </Prose>
          <Prose>
            A key design decision was <strong>persona-based response logic</strong>: depending
            on whether a visitor identified as product, business, or technical, Acute's tone
            and depth of answers shifted accordingly. The same question, asked by two different
            visitors, could surface two very different answers.
          </Prose>
          <Prose>
            Visitors physically <em>wave</em> to summon Acute — mirroring how you'd greet a
            person, making the AI feel approachable rather than transactional. Acute's color
            communicated system state without any UI overlay:
          </Prose>
          <div className="grid grid-cols-3 gap-3 my-6">
            {[
              { color: "bg-white", label: "White", state: "Neutral, idle" },
              { color: "bg-yellow-300", label: "Yellow", state: "Listening" },
              { color: "bg-green-400", label: "Green", state: "Responding" },
            ].map(({ color, label, state }) => (
              <div key={label} className="border border-white/10 rounded-xl p-5 text-center">
                <div className={`w-8 h-8 rounded-full ${color} mx-auto mb-3`} />
                <p className="text-white text-sm font-semibold">{label}</p>
                <p className="text-white/45 text-xs mt-1">{state}</p>
              </div>
            ))}
          </div>
          <Prose>
            Acute's knowledge was grounded entirely in a RAG (Retrieval-Augmented Generation)
            system built from the grocery industry white paper — giving it deep, accurate
            command of the subject matter while keeping responses bounded to the intended use case.
          </Prose>
        </Section>

        <Section title="The Journey — Four Scenes">
          <div className="space-y-4">
            {[
              {
                n: "01",
                title: "The Future Storefront",
                body: "A miniature model exploring how store floors could evolve, introducing Deloitte's indoor navigation solution and smart replenishment for perishable goods. Short videos expanded on solutions — triggered by a thumbs-up gesture so visitors stayed in control of pacing.",
              },
              {
                n: "02",
                title: "Inside the Store: The Smart Cart",
                body: "A walkthrough followed a guest through the store, surfacing a smart cart screen overlay — logging in via phone, pulling up preferences, placing an order with recommendations, while fresh produce remained the only item selected in person.",
              },
              {
                n: "03",
                title: "Life-Size Grocery Store",
                body: "The experience shifts scale entirely: visitors step into a life-size, full mixed reality grocery store surrounded by produce. They could physically pick up vegetables and place them in a cart — with the cart recognising each item in real time.",
              },
              {
                n: "04",
                title: "The Restaurant",
                body: "A life-size dining setting: a four-person table with three dishes displaying live nutritional detail — calories, macro and micronutrients — directly above each plate. Visitors could subscribe to a meal type, simulating Deloitte's vision for ingredient delivery tied to dietary preference.",
              },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex gap-6 border border-white/[0.08] rounded-xl p-6 hover:border-white/20 transition-colors">
                <span className="text-white/20 text-3xl font-bold tabular-nums leading-none pt-1 shrink-0">{n}</span>
                <div>
                  <p className="text-white font-semibold mb-2">{title}</p>
                  <p className="text-white/55 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Design Principles">
          <BulletList items={[
            "Ambient feedback over explicit UI — color states, gestures, and physical interactions replaced traditional screens wherever possible",
            "Adaptive storytelling — the same narrative flexed in tone and depth based on who was experiencing it",
            "Scale as a storytelling device — moving from miniature to life-size MR reinforced the feeling of stepping into the future",
            "Visitor-controlled pacing — gesture-gated video playback kept the experience from feeling automated or passive",
            "Grounded AI — RAG-based responses kept Acute's intelligence accurate and on-topic",
          ]} />
        </Section>

        <Section title="Outcome">
          <Prose>
            InnoTown demonstrated how Deloitte's fragmented industry research and offerings
            could be unified into a single, adaptive, spatial experience — giving client-facing
            teams a powerful new way to bring leadership thinking to life during client visits,
            grounded in a real industry point of view and built for the next generation of
            spatial computing.
          </Prose>
        </Section>
      </Body>
    </>
  );
}

// ─── Higher Education ────────────────────────────────────────────────────────

function HigherEducation() {
  return (
    <>
      <Hero
        eyebrow="Spatial UX · Conversational AI · VR · 6-month engagement"
        title="Ethical Decision-Making in VR"
        subtitle="First-of-its-kind AI voice simulation inside VR — forcing accounting students into a pressured ethical dilemma with no safe exit."
        confidential
        meta={[
          { label: "Role", value: "Full Experience Ownership" },
          { label: "Industry", value: "Enterprise XR & AI · Accounting" },
          { label: "Duration", value: "6 months" },
          { label: "Method", value: "A/B Tested, Two Pilot Phases" },
        ]}
      />

      <Body>
        <Section title="The Problem">
          <Prose>
            Accounting students could recall theory but couldn't apply it under pressure.
            Lecture-based learning left no room to practise real judgement before being assessed
            on it — especially the ethical grey areas the job actually demands.
          </Prose>
        </Section>

        <Section title="The Dilemma">
          <Prose className="mb-6">
            One choice. Two paths. No way out. Students could consult the AI character before
            deciding — but the choice was always theirs.
          </Prose>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-white/10 rounded-xl p-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-3">Ethical Path</p>
              <p className="text-white font-semibold mb-2">The right call.</p>
              <p className="text-white/55 text-sm leading-relaxed">Higher professional risk. The harder choice. Long-term integrity intact.</p>
            </div>
            <div className="border border-white/10 rounded-xl p-6">
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/35 mb-3">Unethical Path</p>
              <p className="text-white font-semibold mb-2">Easier and expedient.</p>
              <p className="text-white/55 text-sm leading-relaxed">Short-term relief. Real-world professional and social consequences later.</p>
            </div>
          </div>
        </Section>

        <Section title="Key Design Decisions">
          <div className="space-y-4">
            {[
              {
                n: "01",
                title: "Desaturation as a decision mechanism",
                body: "At the dilemma's peak, the entire environment goes grey. Only two characters stay saturated — the AI colleague and the pressuring manager. Two vivid figures in a grey world: the only choices available. Colour is the UX.",
              },
              {
                n: "02",
                title: "Layered sound design — heartbeat, clock, internal monologue",
                body: "Heartbeat SFX + clock ticking + internal monologue VO build simultaneously. The monologue voices the conflict, restates the dilemma, and surfaces both options as a UX instruction — all at once. Diegetic wayfinding.",
              },
              {
                n: "03",
                title: "Voice-first AI — scored on intent, not phrasing",
                body: "No multiple choice. Students spoke answers aloud; the AI assessed understanding, not wording. Three-tier classification (correct / partial / incomplete) with distinct feedback branches. Accent diversity treated as a first-class constraint from day one.",
              },
              {
                n: "04",
                title: "Newspaper aftermath — consequences, not a score",
                body: "Post-decision, a newspaper front page typesets in real time. Green for the ethical path, red for the unethical one. Students see what happened — professionally and socially — as a story, not a grade.",
              },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex gap-6 border border-white/[0.08] rounded-xl p-6 hover:border-white/20 transition-colors">
                <span className="text-white/20 text-3xl font-bold tabular-nums leading-none pt-1 shrink-0">{n}</span>
                <div>
                  <p className="text-white font-semibold mb-2">{title}</p>
                  <p className="text-white/55 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Outcome">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { stat: "98%", label: "wanted more VR-based learning" },
              { stat: "+20pt", label: "engagement over control format" },
              { stat: "100%", label: "real-world concept connection" },
              { stat: "+22pt", label: "motivation vs. control group" },
            ].map(({ stat, label }) => (
              <div key={stat} className="border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl font-bold text-white mb-2" style={{ letterSpacing: "-0.03em" }}>{stat}</p>
                <p className="text-white/40 text-xs leading-snug">{label}</p>
              </div>
            ))}
          </div>
          <Prose>
            Outperformed a traditional case study on every dimension in a controlled A/B study.
            First deployment of this model within the practice — recognised internally as a
            flagship AI + immersive learning case study.
          </Prose>
        </Section>

        <Section title="What I'd Do Differently">
          <div className="border-l-2 border-white/20 pl-6">
            <Prose className="italic text-white/60">
              Voice recognition testing should have started in week two — accent diversity and
              edge-case phrasing need to be validated before scenes are built, not after.
            </Prose>
          </div>
        </Section>
      </Body>
    </>
  );
}

// ─── Bloom / Living Garden ───────────────────────────────────────────────────

function LivingGarden() {
  return (
    <>
      <Hero
        eyebrow="XR · Interactive Installation · 3-day POC Sprint"
        title="Bloom"
        subtitle="A Living Garden Installation — transforming visitor feedback into a growing, luminous digital garden."
        meta={[
          { label: "Role", value: "Lead UX/UI Designer" },
          { label: "Type", value: "XR / Interactive Installation" },
          { label: "Duration", value: "3-day POC Sprint" },
          { label: "Year", value: "2025" },
        ]}
      />

      <Body>
        <Section title="The Problem">
          <Prose>
            Inaugurations and events rarely give visitors a meaningful way to leave a mark.
            Feedback forms are forgettable. Guestbooks go unread. The moment passes, and
            nothing tangible remains.
          </Prose>
          <blockquote className="border-l-2 border-white/25 pl-6 my-6">
            <p className="text-white/70 text-xl italic leading-relaxed" style={{ fontStyle: "italic" }}>
              "What if every piece of feedback you left became something that grew?"
            </p>
          </blockquote>
        </Section>

        <Section title="The Concept">
          <Prose>
            <strong>Bloom</strong> transforms visitor feedback into a living, breathing digital
            garden. Visitors walk up to a tablet, leave their thoughts, and the moment they
            hit send — a flower blooms on the screen. Their words become a plant. Their
            presence becomes permanent.
          </Prose>
          <Prose>
            The metaphor is intentional: a garden starts empty. By the end of the day, fifty
            or a hundred visitors have each planted something. What began as a blank, dark
            canvas becomes a radiant, colourful field — a collective memory of everyone who
            passed through.
          </Prose>
          <div className="grid grid-cols-3 gap-3 my-6">
            {[
              { label: "Start of event", desc: "Empty garden, dark soil, anticipation" },
              { label: "Mid-event", desc: "Scattered blooms, the garden coming to life" },
              { label: "End of event", desc: "A full, dense, luminous field — every visitor recorded" },
            ].map(({ label, desc }) => (
              <div key={label} className="border border-white/[0.08] rounded-xl p-5">
                <p className="text-white text-sm font-semibold mb-2">{label}</p>
                <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Interaction Flow">
          <div className="space-y-0">
            {[
              "Visitor approaches tablet",
              "Prompted to leave feedback — simple, low-friction input",
              "Presses Send",
              "Flower emerges on the installation screen — growing, blooming, settling",
              "Their flower joins the garden, permanently visible for the rest of the event",
            ].map((step, i, arr) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/50 text-xs font-semibold">
                    {i + 1}
                  </div>
                  {i < arr.length - 1 && <div className="w-px h-6 bg-white/10 mt-1" />}
                </div>
                <p className="text-white/65 text-sm leading-relaxed pt-1.5 pb-4">{step}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Key Design Decisions">
          <BulletList items={[
            "Dark environment → glowing, luminous flora — flowers rendered with bioluminescent quality, as if lit from within",
            "Futuristic but organic — geometric petal structures softened by fluid animation",
            "Colour as identity — each flower's palette influenced by the sentiment of the feedback left",
            "Input friction near-zero — the space was an event. Simple text input, one button, instant visual reward",
            "The existing all-black interior forced high contrast — darkness made each flower read as a point of light, reinforcing the idea of visitors literally illuminating the space",
          ]} />
        </Section>

        <Section title="Outcome">
          <Prose>
            Despite being a 3-day POC sprint, the installation successfully demonstrated the
            core concept: visitors left feedback willingly and enthusiastically — the visual
            reward made it engaging rather than obligatory. The garden visibly evolved over
            the course of the event, becoming a talking point in itself, and created a sense
            of <strong>collective authorship</strong> — visitors could point to their flower
            and show others.
          </Prose>
        </Section>

        <Section title="Reflection">
          <div className="border-l-2 border-white/20 pl-6">
            <Prose className="text-white/60">
              Feedback doesn't have to be invisible or forgettable. When you give people
              something beautiful in return for their words, they engage. When their
              contribution is visible and permanent — even digitally — it means something.
              There's a lot of room to grow this: richer personalisation, longer-lived
              installations, multi-space gardens that persist across events.
            </Prose>
          </div>
        </Section>
      </Body>
    </>
  );
}

// ─── Shared primitives ───────────────────────────────────────────────────────

function Hero({
  eyebrow,
  title,
  subtitle,
  meta,
  confidential,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  confidential?: boolean;
}) {
  return (
    <div className="pt-32 pb-20 px-6 md:px-16 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3 mb-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-medium">
            {eyebrow}
          </p>
          {confidential && (
            <span className="px-2 py-0.5 rounded-full border border-white/15 text-white/30 text-[9px] tracking-wider uppercase">
              Confidential
            </span>
          )}
        </div>
        <h1
          className="text-5xl md:text-7xl font-bold text-white leading-none mb-6"
          style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.03em" }}
        >
          {title}
        </h1>
        <p className="text-white/55 text-lg md:text-xl leading-relaxed max-w-2xl mb-12">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-x-10 gap-y-4 pt-8 border-t border-white/[0.08]">
          {meta.map(({ label, value }) => (
            <div key={label}>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-1">{label}</p>
              <p className="text-white text-sm font-medium">{value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Body({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="px-6 md:px-16 max-w-5xl mx-auto pb-32"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16 pt-12 border-t border-white/[0.06]">
      <h2
        className="text-[10px] tracking-[0.35em] uppercase text-white/30 font-medium mb-8"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Prose({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-white/65 leading-relaxed text-base md:text-[17px] mb-4 last:mb-0 ${className}`}>
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-white/60 text-sm leading-relaxed">
          <span className="text-white/20 mt-1 shrink-0">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function CaseStudyPage({ id, onBack }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [id]);

  return (
    <motion.div
      ref={scrollRef}
      className="fixed inset-0 z-[100] bg-black overflow-y-auto"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Sticky nav */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-16 py-5 border-b border-white/[0.06] bg-black/80 backdrop-blur-xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-medium group"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
            <path d="M13 8H3M7 12l-4-4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
        <span className="text-[11px] tracking-widest uppercase text-white/25 font-medium">
          Shreya Bansal
        </span>
      </div>

      {/* Content */}
      {id === 1 && <InnoTown />}
      {id === 2 && <HigherEducation />}
      {id === 3 && <LivingGarden />}
    </motion.div>
  );
}
