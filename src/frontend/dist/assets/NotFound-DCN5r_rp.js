import { j as jsxRuntimeExports, m as motion, M as MapPin, L as Link } from "./index-BNvozG0_.js";
import { H as House } from "./house-UQdz3BgG.js";
function MountainSilhouette() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 1440 220",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className: "w-full select-none pointer-events-none",
      "aria-hidden": "true",
      preserveAspectRatio: "none",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0 220 L120 130 L240 160 L360 90 L480 130 L600 70 L720 110 L840 50 L960 95 L1080 65 L1200 100 L1320 80 L1440 120 L1440 220 Z",
            fill: "currentColor",
            className: "text-muted/30"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0 220 L0 180 L80 150 L200 180 L320 120 L440 160 L560 100 L680 145 L800 85 L920 130 L1040 75 L1160 115 L1280 90 L1360 130 L1440 110 L1440 220 Z",
            fill: "currentColor",
            className: "text-muted/50"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0 220 L0 195 L120 175 L260 195 L400 155 L520 185 L640 140 L760 170 L900 135 L1040 165 L1160 145 L1300 168 L1440 155 L1440 220 Z",
            fill: "currentColor",
            className: "text-muted"
          }
        )
      ]
    }
  );
}
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#E8A835]/5 rounded-full blur-3xl" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 flex items-center justify-center pointer-events-none select-none",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.8, ease: "easeOut" },
            className: "font-black text-[#E8A835] leading-none",
            style: { fontSize: "clamp(120px, 30vw, 260px)", opacity: 0.12 },
            children: "404"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, delay: 0.2, ease: "easeOut" },
        className: "relative z-10 text-center px-6 max-w-lg",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8A835]/10 border border-[#E8A835]/25 text-[#E8A835] text-xs font-bold uppercase tracking-widest mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12 }),
            "Trail Not Found"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-black text-foreground tracking-tight mb-4", children: "Page Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-base md:text-lg leading-relaxed mb-8", children: [
            "The page you're looking for doesn't exist or may have moved.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
            "Let's get you back on course."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8A835] text-[#0A1628] font-bold text-sm hover:bg-[#F5C96A] transition-colors duration-200 shadow-lg",
                "data-ocid": "not_found.home_link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                  "Go Home"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/race-info",
                className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-foreground font-bold text-sm hover:border-[#E8A835]/50 hover:text-[#E8A835] transition-colors duration-200",
                "data-ocid": "not_found.race_info_link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 15 }),
                  "View Race Info"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MountainSilhouette, {}) })
  ] });
}
export {
  NotFound as default
};
