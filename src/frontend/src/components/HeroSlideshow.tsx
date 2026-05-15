import { MediaType } from "@/backend";
import { useSlideshow } from "@/hooks/useSlideshow";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Fallback slides shown while loading or when no backend slides exist
// ---------------------------------------------------------------------------
const FALLBACK_SLIDES = [
  {
    id: -1n,
    gradient: "linear-gradient(135deg, #0A1628 0%, #1A3A2A 50%, #0A1628 100%)",
    label: "Dawn breaks over the Malad Valley",
  },
  {
    id: -2n,
    gradient: "linear-gradient(135deg, #0D1F3C 0%, #1A2F4A 40%, #0A2018 100%)",
    label: "Open roads through Idaho high desert",
  },
  {
    id: -3n,
    gradient: "linear-gradient(135deg, #0A1820 0%, #0D2A1A 50%, #1A1628 100%)",
    label: "Snow-capped Bannock Range at sunrise",
  },
];

// ---------------------------------------------------------------------------
// Ken-Burns keyframe values cycled per slide index
// ---------------------------------------------------------------------------
const KB_VARIANTS = [
  {
    initial: { scale: 1.08, x: 0, y: 0 },
    animate: { scale: 1, x: "-2%", y: "1%" },
  },
  {
    initial: { scale: 1, x: "-2%", y: "1%" },
    animate: { scale: 1.06, x: "2%", y: "-1%" },
  },
  {
    initial: { scale: 1.05, x: "2%", y: "-1%" },
    animate: { scale: 1, x: "0%", y: "0%" },
  },
];

const SLIDE_INTERVAL = 6000; // ms

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function HeroSlideshow() {
  const { data: slides, isLoading } = useSlideshow();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeSlides = slides && slides.length > 0 ? slides : null;
  const totalSlides = activeSlides
    ? activeSlides.length
    : FALLBACK_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % totalSlides);
    }, SLIDE_INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, totalSlides]);

  // Reset current when slide count changes and index could be out of range
  // biome-ignore lint/correctness/useExhaustiveDependencies: setCurrent is stable; intentionally omitted
  useEffect(() => {
    setCurrent(0);
  }, [totalSlides]);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: 560 }}
      data-ocid="hero.section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero slideshow"
    >
      {/* ---------------------------------------------------------------- */}
      {/* Slides */}
      {/* ---------------------------------------------------------------- */}
      <AnimatePresence mode="sync">
        {activeSlides
          ? activeSlides.map((slide, i) =>
              i === current ? (
                <motion.div
                  key={String(slide.id)}
                  className="absolute inset-0 w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  {slide.mediaType === MediaType.video ? (
                    <video
                      src={slide.mediaUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <motion.div
                      className="absolute inset-0 w-full h-full"
                      style={{
                        backgroundImage: `url(${slide.mediaUrl})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      initial={KB_VARIANTS[i % KB_VARIANTS.length].initial}
                      animate={KB_VARIANTS[i % KB_VARIANTS.length].animate}
                      transition={{
                        duration: SLIDE_INTERVAL / 1000,
                        ease: "linear",
                      }}
                    />
                  )}
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 gradient-hero" />
                </motion.div>
              ) : null,
            )
          : FALLBACK_SLIDES.map((fb, i) =>
              i === current ? (
                <motion.div
                  key={String(fb.id)}
                  className="absolute inset-0 w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  {/* Animated gradient fallback */}
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: fb.gradient }}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{
                      duration: SLIDE_INTERVAL / 1000,
                      ease: "linear",
                    }}
                  />
                  {/* Floating orbs */}
                  <motion.div
                    className="absolute rounded-full blur-3xl pointer-events-none"
                    style={{
                      width: 600,
                      height: 600,
                      top: "-15%",
                      left: "-10%",
                      background:
                        "radial-gradient(circle, rgba(232,168,53,0.18) 0%, transparent 70%)",
                    }}
                    animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
                    transition={{
                      duration: 8,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.div
                    className="absolute rounded-full blur-3xl pointer-events-none"
                    style={{
                      width: 500,
                      height: 500,
                      bottom: "0%",
                      right: "-5%",
                      background:
                        "radial-gradient(circle, rgba(34,139,34,0.13) 0%, transparent 70%)",
                    }}
                    animate={{ y: [0, 30, 0], x: [0, -25, 0] }}
                    transition={{
                      duration: 10,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                  />
                  <div className="absolute inset-0 gradient-hero" />
                </motion.div>
              ) : null,
            )}
      </AnimatePresence>

      {/* ---------------------------------------------------------------- */}
      {/* Loading shimmer overlay (shows briefly before first render) */}
      {/* ---------------------------------------------------------------- */}
      {isLoading && (
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, #0A1628 0%, #1A2F4A 50%, #0A1628 100%)",
          }}
        />
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Hero copy + CTAs */}
      {/* ---------------------------------------------------------------- */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            key={`tag-${current}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="text-xs uppercase tracking-widest text-[#E8A835] border border-[#E8A835]/40 rounded-full px-4 py-1.5">
              USATF Certified&nbsp;&nbsp;|&nbsp;&nbsp;Boston
              Qualifier&nbsp;&nbsp;|&nbsp;&nbsp;Malad City, Idaho
            </span>
          </motion.div>

          <motion.h1
            key={`h1-${current}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight"
          >
            Run Idaho&apos;s Hidden Gem
          </motion.h1>

          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-xl md:text-2xl text-white/80 mt-4 max-w-3xl mx-auto leading-relaxed"
          >
            A fast, scenic Boston-qualifying marathon through the beautiful
            Malad Valley.
          </motion.p>

          <motion.div
            key={`cta-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4 justify-center items-center"
          >
            <Link
              to="/register"
              data-ocid="hero.register_button"
              className="bg-[#E8A835] text-[#0A1628] font-black px-8 py-4 rounded-lg text-lg hover:bg-[#F5C96A] transition-all duration-200 shadow-lg hover:shadow-[#E8A835]/30 hover:shadow-xl hover:-translate-y-0.5 inline-block"
            >
              Register Now
            </Link>
            <Link
              to="/course"
              data-ocid="hero.course_link"
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-white hover:text-[#0A1628] transition-all duration-200 inline-block"
            >
              View Course
            </Link>
            <Link
              to="/about-malad"
              data-ocid="hero.about_link"
              className="text-white/80 hover:text-white underline underline-offset-4 px-4 py-4 text-lg transition-colors duration-200 inline-block"
            >
              Learn About Malad
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Arrow controls */}
      {/* ---------------------------------------------------------------- */}
      {totalSlides > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            data-ocid="hero.slideshow_prev"
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835]"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            data-ocid="hero.slideshow_next"
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835]"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Dot indicators */}
      {/* ---------------------------------------------------------------- */}
      {totalSlides > 1 && (
        <div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex gap-2 items-center"
          data-ocid="hero.slideshow_dots"
          role="tablist"
          aria-label="Slide indicators"
        >
          {(activeSlides ?? FALLBACK_SLIDES).map((slide, i) => (
            <button
              key={String(slide.id)}
              type="button"
              role="tab"
              aria-label={`Go to slide ${i + 1}`}
              aria-selected={i === current}
              data-ocid={`hero.slideshow_dot.${i + 1}`}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835] ${
                i === current
                  ? "w-8 h-2.5 bg-[#E8A835]"
                  : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Scroll indicator */}
      {/* ---------------------------------------------------------------- */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-white/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* Progress bar */}
      {/* ---------------------------------------------------------------- */}
      {!paused && (
        <motion.div
          key={`progress-${current}`}
          className="absolute bottom-0 left-0 h-0.5 bg-[#E8A835] z-30"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
        />
      )}
    </section>
  );
}
