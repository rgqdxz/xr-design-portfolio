import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  AnimatePresence,
} from "motion/react";
import CaseStudyPage, { type CaseStudyId } from "./CaseStudyPage";

import sbVideo from "../imports/SBVideo.mp4";
import sbVideoAvp from "../imports/SBVideo_AVP-1.mp4";
import sbVideoMrb from "../imports/SBVideo_MRB-1.mp4";
import sbVideoMq3 from "../imports/SBVideo_MQ3.mp4";

type VideoState = "none" | "avp" | "mq3" | "mrb";

const VIDEO_SOURCES: Record<VideoState, string> = {
  none: sbVideo,
  avp: sbVideoAvp,
  mq3: sbVideoMq3,
  mrb: sbVideoMrb,
};

const SENSITIVITY = 0.8;

const CONFIGURATOR_OPTIONS: { key: VideoState; label: string }[] = [
  { key: "none", label: "Me" },
  { key: "avp", label: "Apple Vision Pro" },
  { key: "mq3", label: "Meta Quest 3" },
  { key: "mrb", label: "Meta Ray-Ban" },
];

const PROJECTS = [
  {
    id: 1 as CaseStudyId,
    title: "InnoTown",
    category: "Mixed Reality · Apple Vision Pro",
    client: "Deloitte",
    year: "2024",
    description:
      "A fully spatial, AI-driven storytelling experience built for Apple Vision Pro — transforming Deloitte's fragmented industry research into one adaptive, immersive client visit destination.",
    tags: ["Mixed Reality", "Apple Vision Pro", "Spatial UX"],
  },
  {
    id: 2 as CaseStudyId,
    title: "Ethical Decision-Making in VR",
    category: "AI-Powered Immersive Learning",
    client: "Confidential · Enterprise",
    year: "2024",
    description:
      "First-of-its-kind AI voice simulation inside VR — forcing accounting students into a pressured ethical dilemma with no safe exit. A/B tested over two pilot phases, it outperformed traditional formats on every dimension.",
    tags: ["VR", "Conversational AI", "Sound Design"],
  },
  {
    id: 3 as CaseStudyId,
    title: "Bloom",
    category: "XR Interactive Installation",
    client: "Space Inauguration",
    year: "2025",
    description:
      "A living garden installation that transforms visitor feedback into blooming, luminous digital flora — turning a collective moment into a permanent, radiant record of everyone who passed through.",
    tags: ["XR", "Installation", "Interactive"],
  },
];

export default function App() {
  const [activeVideo, setActiveVideo] = useState<VideoState>("none");
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [openCaseStudy, setOpenCaseStudy] = useState<CaseStudyId | null>(null);
  const [videoVisible, setVideoVisible] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const seekingRef = useRef<boolean>(false);
  const activeVideoRef = useRef<VideoState>("none"); // tracks current video for scrub direction
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 2.5]);
  const blurPx = useTransform(scrollYProgress, [0.2, 0.8], [0, 20]);
  const brightness = useTransform(scrollYProgress, [0.2, 0.8], [1, 0.4]);
  const videoFilter = useMotionTemplate`blur(${blurPx}px) brightness(${brightness})`;
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -40]);

  // Mouse scrub
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }
      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;
      if (!video.duration) return;

      const direction = activeVideoRef.current === "mrb" ? -1 : 1;
      const offset = direction * (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + offset)
      );

      if (!seekingRef.current) {
        video.currentTime = targetTimeRef.current;
        seekingRef.current = true;
      }
    };

    const handleSeeked = () => {
      seekingRef.current = false;
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.05) {
        video.currentTime = targetTimeRef.current;
        seekingRef.current = true;
      }
    };

    video.addEventListener("seeked", handleSeeked);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  // Keep ref in sync so mouse-scrub effect can read current video without re-registering listeners
  useEffect(() => {
    activeVideoRef.current = activeVideo;
  }, [activeVideo]);

  // Video source swap — preserve currentTime across source changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setVideoVisible(false);
    const savedTime = targetTimeRef.current;

    const timer = setTimeout(() => {
      video.src = VIDEO_SOURCES[activeVideo];
      video.load();

      const handleCanPlay = () => {
        const duration = video.duration || 0;
        video.currentTime = Math.min(savedTime, duration > 0 ? duration : 0);
        seekingRef.current = false;
        setVideoVisible(true);
      };

      video.addEventListener("canplay", handleCanPlay, { once: true });
    }, 200);

    return () => clearTimeout(timer);
  }, [activeVideo]);

  const activeProject = PROJECTS.find((p) => p.id === selectedProject);

  return (
    <div
      className="relative min-h-screen bg-black text-white overflow-x-hidden"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* ─── Background Video ─── */}
      <motion.div
        className="fixed inset-0 z-0 overflow-hidden"
        style={{
          scale: videoScale,
          filter: videoFilter,
        }}
      >
        <motion.video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-center"
          muted
          playsInline
          preload="auto"
          animate={{ opacity: videoVisible ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        />
      </motion.div>

      {/* ─── Fixed Header ─── */}
      <header className="fixed top-0 left-0 right-0 z-30 flex justify-between items-start px-8 py-6 pointer-events-none">
        <div className="flex flex-col gap-1">
          <span
            className="text-lg font-bold tracking-tight text-white leading-none"
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
          >
            Shreya Bansal
          </span>
          <span className="text-white/60 tracking-widest uppercase text-[11px] font-medium">
            Portfolio · 2026
          </span>
        </div>
        <span className="text-white/60 tracking-widest uppercase text-[11px] font-medium mt-1">
          XR / Spatial Designer
        </span>
      </header>

      {/* ─── Hero Section ─── */}
      <section
        ref={heroRef}
        className="relative h-screen z-10"
      >

        {/* ─── Vertical side typography ─── */}

        {/* Left — "Designing the" reads bottom → top */}
        <motion.div
          className="absolute left-6 top-1/2 select-none pointer-events-none flex items-center"
          style={{ opacity: heroOpacity, y: heroY, translateY: "-50%" }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(0.95rem, 1.4vw, 1.5rem)",
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.85)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              textTransform: "uppercase",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            Designing the
          </p>
        </motion.div>

        {/* Right — "Next dimension." reads top → bottom */}
        <motion.div
          className="absolute right-6 top-1/2 select-none pointer-events-none flex items-center"
          style={{ opacity: heroOpacity, y: heroY, translateY: "-50%" }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(0.95rem, 1.4vw, 1.5rem)",
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.6)",
              writingMode: "vertical-lr",
              textTransform: "uppercase",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            Next dimension.
          </p>
        </motion.div>

        {/* ─── Headset Configurator Pill ─── */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-2 py-2 flex gap-1.5">
            {CONFIGURATOR_OPTIONS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveVideo(key)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                  activeVideo === key
                    ? "bg-white text-black shadow-sm"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-[10px] text-white/25 tracking-wider uppercase">
            Try it on
          </p>
        </div>
      </section>

      {/* ─── Projects Section ─── */}
      <section className="relative z-[15] bg-black/0 px-6 md:px-12 pb-32">
        <div className="max-w-5xl mx-auto pt-20">
          <motion.div
            className="flex items-baseline justify-between mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2
              className="text-[10px] tracking-[0.35em] uppercase text-white/35 font-medium"
            >
              Selected Work
            </h2>
            <span className="text-[10px] tracking-[0.25em] uppercase text-white/20">
              3 projects
            </span>
          </motion.div>

          <div className="flex flex-col gap-4">
            {PROJECTS.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ scale: 1.008 }}
                onClick={() => setSelectedProject(project.id)}
                className="group cursor-pointer bg-black/30 backdrop-blur-md rounded-2xl border border-white/[0.08] p-8 md:p-10 transition-colors duration-300 hover:border-white/20 hover:bg-black/50"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span className="text-[10px] tracking-[0.3em] uppercase text-white/35 font-medium">
                        {project.category}
                      </span>
                      <span className="text-white/15">·</span>
                      <span className="text-[10px] tracking-wider text-white/25">
                        {project.client}
                      </span>
                      <span className="text-white/15">·</span>
                      <span className="text-[10px] tracking-wider text-white/25">
                        {project.year}
                      </span>
                    </div>
                    <h3
                      className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-none mb-5"
                      style={{
                        fontFamily: "var(--font-heading)",
                        letterSpacing: "-0.025em",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed text-[15px] max-w-2xl">
                      {project.description}
                    </p>
                    <div className="flex gap-2 mt-5 flex-wrap">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-white/[0.12] text-white/40 text-[10px] tracking-wider uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 self-end">
                    <div className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center group-hover:border-white/50 group-hover:bg-white/8 transition-all duration-400">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="translate-x-[0.5px]"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeOpacity="0.7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Footer */}
          <motion.footer
            className="mt-28 pt-8 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <div>
              <p
                className="text-white font-semibold tracking-tight mb-1"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Shreya Bansal
              </p>
              <p className="text-white/30 text-sm">Available for new projects · 2024</p>
            </div>
            <div className="flex gap-8">
              {["LinkedIn", "Behance", "Resume"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-white/35 text-sm hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.footer>
        </div>
      </section>

      {/* ─── Project Modal ─── */}
      <AnimatePresence>
        {selectedProject !== null && activeProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
          >
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div
              className="relative bg-black/60 backdrop-blur-2xl border border-white/[0.12] rounded-3xl p-8 md:p-12 max-w-2xl w-full"
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-white/[0.15] flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M1 1l10 10M11 1L1 11"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeOpacity="0.7"
                  />
                </svg>
              </button>

              <p className="text-[10px] tracking-[0.3em] uppercase text-white/35 mb-5">
                {activeProject.category}
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6"
                style={{
                  fontFamily: "var(--font-heading)",
                  letterSpacing: "-0.025em",
                }}
              >
                {activeProject.title}
              </h2>
              <p className="text-white/60 leading-relaxed text-base md:text-lg">
                {activeProject.description}
              </p>
              <div className="flex gap-2 mt-6 flex-wrap">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/[0.12] text-white/40 text-[10px] tracking-wider uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-white/25 text-sm">{activeProject.year}</span>
                <button
                  onClick={() => {
                    setOpenCaseStudy(activeProject.id);
                    setSelectedProject(null);
                  }}
                  className="px-6 py-2.5 rounded-full border border-white/25 text-white text-sm hover:bg-white hover:text-black transition-all duration-300 font-medium"
                >
                  View Project →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Case Study Pages ─── */}
      <AnimatePresence>
        {openCaseStudy !== null && (
          <CaseStudyPage
            id={openCaseStudy}
            onBack={() => setOpenCaseStudy(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
