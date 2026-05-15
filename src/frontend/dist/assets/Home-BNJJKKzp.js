import { c as createLucideIcon, r as resolveElements, a as reactExports, j as jsxRuntimeExports, A as AnimatePresence, m as motion, L as Link } from "./index-BNvozG0_.js";
import { u as useActor, a as useQuery, c as createActor, M as MediaType } from "./backend-8GNxiA6K.js";
import { C as ChevronRight } from "./chevron-right-DwcNPxSj.js";
import { C as ChevronDown } from "./chevron-down-qXndRDZV.js";
import { B as BadgeBoston, A as AreaChart, a as Area } from "./AreaChart-fcUkIYDI.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { C as Check } from "./check-t6bBHTHg.js";
import { R as ResponsiveContainer, T as Tooltip } from "./generateCategoricalChart-BDYoFI_p.js";
import { S as Star } from "./star-DDWpsiOs.js";
import "./trophy-BXGDRc6K.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
function useSlideshow() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["activeSlides"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveSlides();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
const FALLBACK_SLIDES = [
  {
    id: -1n,
    gradient: "linear-gradient(135deg, #0A1628 0%, #1A3A2A 50%, #0A1628 100%)",
    label: "Dawn breaks over the Malad Valley"
  },
  {
    id: -2n,
    gradient: "linear-gradient(135deg, #0D1F3C 0%, #1A2F4A 40%, #0A2018 100%)",
    label: "Open roads through Idaho high desert"
  },
  {
    id: -3n,
    gradient: "linear-gradient(135deg, #0A1820 0%, #0D2A1A 50%, #1A1628 100%)",
    label: "Snow-capped Bannock Range at sunrise"
  }
];
const KB_VARIANTS = [
  {
    initial: { scale: 1.08, x: 0, y: 0 },
    animate: { scale: 1, x: "-2%", y: "1%" }
  },
  {
    initial: { scale: 1, x: "-2%", y: "1%" },
    animate: { scale: 1.06, x: "2%", y: "-1%" }
  },
  {
    initial: { scale: 1.05, x: "2%", y: "-1%" },
    animate: { scale: 1, x: "0%", y: "0%" }
  }
];
const SLIDE_INTERVAL = 6e3;
function HeroSlideshow() {
  const { data: slides, isLoading } = useSlideshow();
  const [current, setCurrent] = reactExports.useState(0);
  const [paused, setPaused] = reactExports.useState(false);
  const timerRef = reactExports.useRef(null);
  const activeSlides = slides && slides.length > 0 ? slides : null;
  const totalSlides = activeSlides ? activeSlides.length : FALLBACK_SLIDES.length;
  const goTo = reactExports.useCallback(
    (index) => {
      setCurrent((index % totalSlides + totalSlides) % totalSlides);
    },
    [totalSlides]
  );
  const prev = reactExports.useCallback(() => goTo(current - 1), [current, goTo]);
  const next = reactExports.useCallback(() => goTo(current + 1), [current, goTo]);
  reactExports.useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % totalSlides);
    }, SLIDE_INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, totalSlides]);
  reactExports.useEffect(() => {
    setCurrent(0);
  }, [totalSlides]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "relative w-full overflow-hidden",
      style: { height: "100svh", minHeight: 560 },
      "data-ocid": "hero.section",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      "aria-label": "Hero slideshow",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "sync", children: activeSlides ? activeSlides.map(
          (slide, i) => i === current ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "absolute inset-0 w-full h-full",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 1.2, ease: "easeInOut" },
              children: [
                slide.mediaType === MediaType.video ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "video",
                  {
                    src: slide.mediaUrl,
                    autoPlay: true,
                    muted: true,
                    loop: true,
                    playsInline: true,
                    className: "absolute inset-0 w-full h-full object-cover"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute inset-0 w-full h-full",
                    style: {
                      backgroundImage: `url(${slide.mediaUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    },
                    initial: KB_VARIANTS[i % KB_VARIANTS.length].initial,
                    animate: KB_VARIANTS[i % KB_VARIANTS.length].animate,
                    transition: {
                      duration: SLIDE_INTERVAL / 1e3,
                      ease: "linear"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-hero" })
              ]
            },
            String(slide.id)
          ) : null
        ) : FALLBACK_SLIDES.map(
          (fb, i) => i === current ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "absolute inset-0 w-full h-full",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 1.2, ease: "easeInOut" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute inset-0",
                    style: { background: fb.gradient },
                    initial: { scale: 1.08 },
                    animate: { scale: 1 },
                    transition: {
                      duration: SLIDE_INTERVAL / 1e3,
                      ease: "linear"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute rounded-full blur-3xl pointer-events-none",
                    style: {
                      width: 600,
                      height: 600,
                      top: "-15%",
                      left: "-10%",
                      background: "radial-gradient(circle, rgba(232,168,53,0.18) 0%, transparent 70%)"
                    },
                    animate: { y: [0, -40, 0], x: [0, 20, 0] },
                    transition: {
                      duration: 8,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute rounded-full blur-3xl pointer-events-none",
                    style: {
                      width: 500,
                      height: 500,
                      bottom: "0%",
                      right: "-5%",
                      background: "radial-gradient(circle, rgba(34,139,34,0.13) 0%, transparent 70%)"
                    },
                    animate: { y: [0, 30, 0], x: [0, -25, 0] },
                    transition: {
                      duration: 10,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 2
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-hero" })
              ]
            },
            String(fb.id)
          ) : null
        ) }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 z-10 pointer-events-none",
            style: {
              background: "linear-gradient(135deg, #0A1628 0%, #1A2F4A 50%, #0A1628 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center z-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: -20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6 },
              className: "inline-block mb-6",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-[#E8A835] border border-[#E8A835]/40 rounded-full px-4 py-1.5", children: "USATF Certified  |  Boston Qualifier  |  Malad City, Idaho" })
            },
            `tag-${current}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.h1,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.1 },
              className: "text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight",
              children: "Run Idaho's Hidden Gem"
            },
            `h1-${current}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.25 },
              className: "text-xl md:text-2xl text-white/80 mt-4 max-w-3xl mx-auto leading-relaxed",
              children: "A fast, scenic Boston-qualifying marathon through the beautiful Malad Valley."
            },
            `sub-${current}`
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.4 },
              className: "mt-8 flex flex-wrap gap-4 justify-center items-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/register",
                    "data-ocid": "hero.register_button",
                    className: "bg-[#E8A835] text-[#0A1628] font-black px-8 py-4 rounded-lg text-lg hover:bg-[#F5C96A] transition-all duration-200 shadow-lg hover:shadow-[#E8A835]/30 hover:shadow-xl hover:-translate-y-0.5 inline-block",
                    children: "Register Now"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/course",
                    "data-ocid": "hero.course_link",
                    className: "border-2 border-white text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-white hover:text-[#0A1628] transition-all duration-200 inline-block",
                    children: "View Course"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/about-malad",
                    "data-ocid": "hero.about_link",
                    className: "text-white/80 hover:text-white underline underline-offset-4 px-4 py-4 text-lg transition-colors duration-200 inline-block",
                    children: "Learn About Malad"
                  }
                )
              ]
            },
            `cta-${current}`
          )
        ] }) }),
        totalSlides > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: prev,
              "aria-label": "Previous slide",
              "data-ocid": "hero.slideshow_prev",
              className: "absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835]",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 22 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: next,
              "aria-label": "Next slide",
              "data-ocid": "hero.slideshow_next",
              className: "absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835]",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 22 })
            }
          )
        ] }),
        totalSlides > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex gap-2 items-center",
            "data-ocid": "hero.slideshow_dots",
            role: "tablist",
            "aria-label": "Slide indicators",
            children: (activeSlides ?? FALLBACK_SLIDES).map((slide, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-label": `Go to slide ${i + 1}`,
                "aria-selected": i === current,
                "data-ocid": `hero.slideshow_dot.${i + 1}`,
                onClick: () => goTo(i),
                className: `rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A835] ${i === current ? "w-8 h-2.5 bg-[#E8A835]" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"}`
              },
              String(slide.id)
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-white/60",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 1.4, duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest", children: "Scroll" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { y: [0, 8, 0] },
                  transition: {
                    duration: 1.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 20 })
                }
              )
            ]
          }
        ),
        !paused && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute bottom-0 left-0 h-0.5 bg-[#E8A835] z-30",
            initial: { width: "0%" },
            animate: { width: "100%" },
            transition: { duration: SLIDE_INTERVAL / 1e3, ease: "linear" }
          },
          `progress-${current}`
        )
      ]
    }
  );
}
function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2e3,
  label
}) {
  const ref = reactExports.useRef(null);
  const inView2 = useInView(ref, { once: true });
  const [count, setCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!inView2) return;
    let startTime = null;
    const startVal = 0;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(startVal + (end - startVal) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView2, end, duration]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-4xl md:text-5xl font-black text-[#E8A835]", children: [
      prefix,
      count,
      suffix
    ] }),
    label && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 uppercase tracking-widest", children: label })
  ] });
}
function getTimeLeft(target) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1e3 * 60 * 60 * 24)),
    hours: Math.floor(diff / (1e3 * 60 * 60) % 24),
    minutes: Math.floor(diff / (1e3 * 60) % 60),
    seconds: Math.floor(diff / 1e3 % 60)
  };
}
function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = reactExports.useState(
    () => getTimeLeft(targetDate)
  );
  reactExports.useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1e3);
    return () => clearInterval(id);
  }, [targetDate]);
  if (!timeLeft) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-[#E8A835] tracking-wide", children: "Race Day Has Arrived!" }) });
  }
  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex gap-3 md:gap-4 justify-center flex-wrap",
      "data-ocid": "countdown_timer",
      children: units.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "border border-[#E8A835]/40 rounded-xl bg-background/50 backdrop-blur p-4 text-center min-w-[72px] md:min-w-[88px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl md:text-5xl font-black text-[#E8A835] tabular-nums leading-none", children: String(value).padStart(2, "0") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground mt-2", children: label })
          ]
        },
        label
      ))
    }
  );
}
const RACE_DATE = /* @__PURE__ */ new Date("2025-06-14T07:00:00");
const elevationData = [
  { mile: 0, elevation: 6800 },
  { mile: 1, elevation: 6760 },
  { mile: 2, elevation: 6720 },
  { mile: 3, elevation: 6680 },
  { mile: 4, elevation: 6650 },
  { mile: 5, elevation: 6610 },
  { mile: 6, elevation: 6560 },
  { mile: 7, elevation: 6500 },
  { mile: 8, elevation: 6440 },
  { mile: 9, elevation: 6390 },
  { mile: 10, elevation: 6340 },
  { mile: 11, elevation: 6290 },
  { mile: 12, elevation: 6240 },
  { mile: 13, elevation: 6180 },
  { mile: 14, elevation: 6120 },
  { mile: 15, elevation: 6060 },
  { mile: 16, elevation: 6010 },
  { mile: 17, elevation: 5960 },
  { mile: 18, elevation: 5900 },
  { mile: 19, elevation: 5840 },
  { mile: 20, elevation: 5760 },
  { mile: 21, elevation: 5680 },
  { mile: 22, elevation: 5580 },
  { mile: 23, elevation: 5460 },
  { mile: 24, elevation: 5200 },
  { mile: 25, elevation: 4960 },
  { mile: 26, elevation: 4820 },
  { mile: 26.2, elevation: 4800 }
];
const galleryItems = [
  { label: "Sunrise Over Malad Valley", height: "h-64" },
  { label: "Runners on Mountain Road", height: "h-48" },
  { label: "Idaho Range Vista", height: "h-56" },
  { label: "Aid Station Community", height: "h-48" },
  { label: "Finish Line Celebration", height: "h-64" },
  { label: "Valley at Dawn", height: "h-56" }
];
const testimonials = [
  {
    quote: "This course is absolutely stunning and genuinely fast. I PR'd by 8 minutes!",
    name: "Sarah K.",
    location: "Portland, OR",
    time: "3:24:18"
  },
  {
    quote: "The small-town atmosphere and volunteer support made this feel like home. BQ'd!",
    name: "Marcus T.",
    location: "Salt Lake City, UT",
    time: "2:58:45"
  },
  {
    quote: "Hidden gem of a race. Malad Valley is breathtaking from start to finish.",
    name: "Jennifer M.",
    location: "Boise, ID",
    time: "3:41:07"
  }
];
const raceCategories = [
  {
    name: "Marathon",
    distance: "26.2 miles",
    earlyBird: "$125",
    regular: "$145",
    startTime: "7:00 AM",
    featured: true
  },
  {
    name: "Half Marathon",
    distance: "13.1 miles",
    earlyBird: "$85",
    regular: "$100",
    startTime: "7:30 AM",
    featured: false
  },
  {
    name: "10K",
    distance: "6.2 miles",
    earlyBird: "$55",
    regular: "$65",
    startTime: "8:00 AM",
    featured: false
  },
  {
    name: "5K",
    distance: "3.1 miles",
    earlyBird: "$35",
    regular: "$45",
    startTime: "8:15 AM",
    featured: false
  }
];
function CountdownSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-16", "data-ocid": "countdown.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-black text-white mb-2", children: "Race Day Countdown" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-lg mb-8 tracking-wide", children: "June 14, 2025 • Malad City, Idaho • 7:00 AM Start" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTimer, { targetDate: RACE_DATE })
      ]
    }
  ) }) });
}
function StatsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-16",
      style: { background: "linear-gradient(to right, #1A3A2A, #0A1628)" },
      "data-ocid": "stats.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [
        { end: 1800, suffix: "ft", label: "Net Elevation Drop" },
        { end: 58, suffix: "°F", label: "Avg Race Temp" },
        { end: 13, suffix: "", label: "Aid Stations" },
        { end: 26, suffix: " mi", label: "Marathon Distance" }
      ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          className: "bg-white/5 border border-[#E8A835]/20 rounded-xl p-6 text-center backdrop-blur-sm",
          "data-ocid": `stats.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            AnimatedCounter,
            {
              end: stat.end,
              suffix: stat.suffix,
              label: stat.label
            }
          )
        },
        stat.label
      )) }) })
    }
  );
}
function BostonSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", "data-ocid": "boston.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        className: "flex justify-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeBoston, { size: "lg" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.7, delay: 0.1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-1 bg-[#E8A835] rounded mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-black text-foreground mb-4", children: "Boston Marathon Qualifier" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: "This is an officially recognized Boston Qualifying course, USATF certified and measured. Meet your qualifying standard and secure your spot at the world's most prestigious marathon." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-8", children: [
            "USATF Certified Course #2024-ID-001",
            "Official chip timing — results submitted to BAA",
            "1,800ft net downhill — maximum allowed for BQ"
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#E8A835]/20 border border-[#E8A835]/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12, className: "text-[#E8A835]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-sm", children: item })
          ] }, item)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/course",
              "data-ocid": "boston.course_link",
              className: "text-[#E8A835] font-bold hover:underline transition-colors duration-200",
              children: "View Course Details →"
            }
          )
        ]
      }
    )
  ] }) }) });
}
function ElevationSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-20", "data-ocid": "elevation.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: "A Natural Speed Course",
        subtitle: "1,800 feet of net downhill sets the stage for your fastest marathon",
        centered: true
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        className: "bg-white/5 border border-[#E8A835]/20 rounded-2xl p-6 max-w-4xl mx-auto",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 192, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AreaChart,
          {
            data: elevationData,
            margin: { top: 8, right: 8, bottom: 0, left: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "elevGradient", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "#E8A835", stopOpacity: 0.5 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "#E8A835", stopOpacity: 0.02 })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: {
                    background: "#0A1628",
                    border: "1px solid rgba(232,168,53,0.3)",
                    borderRadius: "8px",
                    color: "#E8A835"
                  },
                  formatter: (value) => [`${value} ft`, "Elevation"],
                  labelFormatter: (label) => `Mile ${label}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Area,
                {
                  type: "monotone",
                  dataKey: "elevation",
                  stroke: "#E8A835",
                  strokeWidth: 2,
                  fill: "url(#elevGradient)",
                  dot: false
                }
              )
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 justify-center mt-8", children: ["Start: 6,800ft", "1,800ft Drop", "Finish: 4,800ft"].map(
      (badge) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "px-5 py-2 rounded-full border border-[#E8A835]/40 text-[#E8A835] text-sm font-semibold bg-[#E8A835]/10",
          children: badge
        },
        badge
      )
    ) })
  ] }) });
}
function GallerySection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", "data-ocid": "gallery.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "The Malad Valley Experience", centered: true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4", children: galleryItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.08 },
        className: "break-inside-avoid",
        "data-ocid": `gallery.item.${i + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl hover:scale-[1.03] transition-transform duration-300", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          PlaceholderImage,
          {
            label: item.label,
            className: `${item.height} w-full rounded-xl`,
            minHeight: "0"
          }
        ) })
      },
      item.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/gallery",
        "data-ocid": "gallery.view_all_button",
        className: "inline-block border border-[#E8A835] text-[#E8A835] font-bold px-8 py-3 rounded-lg hover:bg-[#E8A835] hover:text-[#0A1628] transition-all duration-200",
        children: "View Full Gallery"
      }
    ) })
  ] }) });
}
function TestimonialsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-20", "data-ocid": "testimonials.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "What Runners Say", centered: true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6 max-w-5xl mx-auto", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.12 },
        className: "border border-[#E8A835]/20 rounded-xl p-6 bg-[#0A1628]/80 backdrop-blur-sm flex flex-col",
        "data-ocid": `testimonials.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] text-4xl font-black leading-none mb-3", children: "“" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground leading-relaxed mb-4 flex-1", children: t.quote }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-3", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 14,
              fill: "#E8A835",
              className: "text-[#E8A835]"
            },
            `rating-star-${s}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: t.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t.location }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] font-mono font-bold mt-1", children: t.time })
        ]
      },
      t.name
    )) })
  ] }) });
}
function RaceCategoriesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", "data-ocid": "categories.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Choose Your Distance", centered: true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto", children: raceCategories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: i * 0.1 },
        className: `relative rounded-2xl border p-6 flex flex-col ${cat.featured ? "border-[#E8A835] bg-[#E8A835]/5 shadow-lg shadow-[#E8A835]/10" : "border-border bg-card"}`,
        "data-ocid": `categories.item.${i + 1}`,
        children: [
          cat.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E8A835] text-[#0A1628] text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide", children: "Most Popular" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-[#E8A835] font-semibold mb-1", children: cat.distance }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-black text-foreground mb-3", children: cat.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-black text-2xl", children: cat.earlyBird }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm ml-1", children: "early bird" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground text-sm mb-4", children: [
            cat.regular,
            " regular • June 14 ",
            cat.startTime
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/register",
              "data-ocid": `categories.register_button.${i + 1}`,
              className: `block text-center py-2.5 rounded-lg font-bold text-sm transition-all duration-200 ${cat.featured ? "bg-[#E8A835] text-[#0A1628] hover:bg-[#F5C96A]" : "border border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]"}`,
              children: "Register"
            }
          ) })
        ]
      },
      cat.name
    )) })
  ] }) });
}
function AboutRaceSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/20", "data-ocid": "about_race.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          PlaceholderImage,
          {
            label: "Malad City Idaho",
            minHeight: "400px",
            className: "rounded-2xl w-full"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.7, delay: 0.1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-1 bg-[#E8A835] rounded mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-black text-foreground mb-4", children: "Idaho's Premier Destination Race" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: "Nestled in the heart of southeastern Idaho, the Malad Valley Marathon takes runners through one of the West's most scenic and underrated landscapes. From the high desert plateaus above 6,800 feet to the historic streets of Malad City, every mile tells a story." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mb-8", children: [
            "USATF Certified",
            "Chip Timing",
            "Aid Every 2 Miles",
            "Free Parking",
            "Finisher Medal + Shirt"
          ].map((fact) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[#E8A835] flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-sm font-medium", children: fact })
          ] }, fact)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/about-malad",
              "data-ocid": "about_race.learn_more_link",
              className: "text-[#E8A835] font-bold hover:underline transition-colors duration-200",
              children: "Learn About Malad →"
            }
          )
        ]
      }
    )
  ] }) }) });
}
function SponsorsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-16", "data-ocid": "sponsors.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8", children: "Official Partners & Sponsors" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 justify-center items-center mb-8", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-32 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center",
        "data-ocid": `sponsors.item.${i}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/20 text-xs uppercase tracking-widest", children: "Sponsor" })
      },
      `sponsor-slot-${i}`
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/sponsors",
        "data-ocid": "sponsors.become_link",
        className: "text-[#E8A835] font-bold hover:underline text-sm tracking-wide",
        children: "Become a Sponsor →"
      }
    )
  ] }) });
}
function FinalCtaSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-24 text-center",
      style: { background: "linear-gradient(to right, #E8A835, #F5C96A)" },
      "data-ocid": "final_cta.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-black text-[#0A1628] mb-4", children: "Ready to Run Idaho's Hidden Gem?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#0A1628]/80 text-lg mb-10", children: "Limited entries available. Early bird pricing ends March 1, 2025." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/register",
                "data-ocid": "final_cta.register_button",
                className: "inline-block bg-[#0A1628] text-white font-black px-12 py-5 rounded-xl text-xl hover:bg-[#1A3A2A] transition-all duration-200 shadow-xl hover:-translate-y-1",
                children: "Register Now"
              }
            )
          ]
        }
      ) })
    }
  );
}
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSlideshow, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BostonSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ElevationSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GallerySection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(RaceCategoriesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutRaceSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SponsorsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FinalCtaSection, {})
  ] });
}
export {
  Home as default
};
