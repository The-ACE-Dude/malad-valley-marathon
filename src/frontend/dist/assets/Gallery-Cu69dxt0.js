import { c as createLucideIcon, j as jsxRuntimeExports, i as Root, k as Content, l as Close, X, f as cn, T as Title, n as Portal, O as Overlay, a as reactExports, L as Link, A as AnimatePresence, m as motion, o as ue, I as Instagram, F as Facebook, p as Twitter, B as Button } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { B as Badge } from "./badge-Czl-gbcj.js";
import { I as Input } from "./input-BPp4gtdX.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-DSQwF18x.js";
import { C as ChevronRight } from "./chevron-right-DwcNPxSj.js";
import "./index-COYkks49.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
const FILTERS = [
  "All",
  "Race Day",
  "Scenery",
  "Finish Line",
  "Aid Stations",
  "Volunteers",
  "Crowd",
  "Drone Shots"
];
const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Marathon Runners at Dawn",
    category: "Race Day",
    height: "h-64"
  },
  { id: 2, title: "Malad Valley Sunrise", category: "Scenery", height: "h-80" },
  {
    id: 3,
    title: "Finish Line Cheers",
    category: "Finish Line",
    height: "h-56"
  },
  {
    id: 4,
    title: "Aid Station Mile 8",
    category: "Aid Stations",
    height: "h-48"
  },
  { id: 5, title: "Volunteer Team", category: "Volunteers", height: "h-64" },
  {
    id: 6,
    title: "Idaho Mountains Vista",
    category: "Scenery",
    height: "h-72"
  },
  { id: 7, title: "Marathon Podium", category: "Finish Line", height: "h-56" },
  {
    id: 8,
    title: "Drone: Valley Road",
    category: "Drone Shots",
    height: "h-64"
  },
  { id: 9, title: "Half Marathon Start", category: "Race Day", height: "h-48" },
  { id: 10, title: "Crowd at Mile 13", category: "Crowd", height: "h-56" },
  { id: 11, title: "Early Morning Fog", category: "Scenery", height: "h-80" },
  {
    id: 12,
    title: "Water Station Chaos",
    category: "Aid Stations",
    height: "h-48"
  },
  {
    id: 13,
    title: "Smiling Finisher",
    category: "Finish Line",
    height: "h-64"
  },
  {
    id: 14,
    title: "Top of Course Vista",
    category: "Drone Shots",
    height: "h-72"
  },
  {
    id: 15,
    title: "Aid Station at Dawn",
    category: "Aid Stations",
    height: "h-56"
  },
  { id: 16, title: "Spectators at Mile 20", category: "Crowd", height: "h-64" },
  { id: 17, title: "Bear River Range", category: "Scenery", height: "h-80" },
  {
    id: 18,
    title: "Volunteer Crew Group",
    category: "Volunteers",
    height: "h-56"
  }
];
const YEAR_DATA = [
  {
    year: "2024",
    finishers: 487,
    marathon: "2:47:22",
    half: "1:28:14",
    note: ""
  },
  {
    year: "2023",
    finishers: 412,
    marathon: "2:51:08",
    half: "1:31:55",
    note: ""
  },
  {
    year: "2022",
    finishers: 356,
    marathon: "2:54:16",
    half: "1:34:22",
    note: ""
  },
  {
    year: "2021",
    finishers: 298,
    marathon: "2:59:41",
    half: "1:34:22",
    note: "Inaugural Race"
  }
];
const DRONE_VIDEOS = [
  {
    id: 1,
    title: "Course Overview Flyover",
    duration: "4:32",
    desc: "Complete aerial course view from start to finish"
  },
  {
    id: 2,
    title: "Malad Valley at Sunrise",
    duration: "2:15",
    desc: "Drone footage of the valley at golden hour"
  },
  {
    id: 3,
    title: "Finish Line Celebrations 2024",
    duration: "1:48",
    desc: "Aerial footage of finish line atmosphere"
  }
];
const SOCIAL = [
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@maladvalleymarathon",
    desc: "Follow for daily training inspiration and race updates",
    icon: Instagram,
    color: "#E1306C"
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Malad Valley Marathon",
    desc: "Join our community, share your stories",
    icon: Facebook,
    color: "#1877F2"
  },
  {
    id: "twitter",
    platform: "X / Twitter",
    handle: "@maladmarathon",
    desc: "Live race day updates and announcements",
    icon: Twitter,
    color: "#1DA1F2"
  }
];
function Gallery() {
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const [lightbox, setLightbox] = reactExports.useState(null);
  const [activeYear, setActiveYear] = reactExports.useState("2024");
  const [email, setEmail] = reactExports.useState("");
  const filtered = activeFilter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === activeFilter);
  function handlePhotoSubmit(e) {
    e.preventDefault();
    ue.success("Thank you! We'll be in touch about featuring your photos.");
    setEmail("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "h-64 bg-gradient-to-r from-[#0A1628] to-[#1A2F1A] flex flex-col justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center gap-2 text-sm text-muted-foreground mb-4",
          "aria-label": "Breadcrumb",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-[#E8A835] transition-colors", children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "Gallery" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold text-white tracking-tight", children: "Gallery" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-lg", children: "Race day moments from the Malad Valley" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "sticky top-16 z-20 bg-background/95 backdrop-blur border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto pb-1 scrollbar-none",
        style: { scrollbarWidth: "none" },
        "data-ocid": "gallery.filter.bar",
        children: FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveFilter(f),
            "data-ocid": "gallery.filter.tab",
            className: `flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${activeFilter === f ? "bg-[#E8A835] text-[#0A1628] font-bold shadow" : "border border-border text-muted-foreground hover:border-[#E8A835] hover:text-foreground"}`,
            children: f
          },
          f
        ))
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-6xl mx-auto px-6 pt-10 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full aspect-video rounded-2xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PlaceholderImage,
        {
          label: "Race Day Hero Shot",
          className: "w-full h-full rounded-2xl",
          minHeight: "400px"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835] text-[#0A1628] font-bold text-sm px-3 py-1", children: "2024 Race Highlights" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-6xl mx-auto px-6 pb-16",
        "data-ocid": "gallery.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
            "Showing ",
            filtered.length,
            " of ",
            GALLERY_ITEMS.length,
            " photos"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.98 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.98 },
              transition: { duration: 0.25 },
              className: "columns-1 sm:columns-2 md:columns-3 gap-4",
              "data-ocid": "gallery.list",
              children: filtered.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.3, delay: idx * 0.04 },
                  className: "break-inside-avoid mb-4 group cursor-pointer",
                  onClick: () => setLightbox(item),
                  "data-ocid": `gallery.item.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-xl", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PlaceholderImage,
                      {
                        label: item.title,
                        className: `w-full ${item.height} rounded-xl transition-transform duration-300 group-hover:scale-[1.03]`,
                        minHeight: "0px"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-end p-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-sm font-semibold leading-tight", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-1 w-fit bg-[#E8A835]/90 text-[#0A1628] text-xs", children: item.category })
                    ] })
                  ] })
                },
                item.id
              ))
            },
            activeFilter
          ) }),
          filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-20 text-muted-foreground",
              "data-ocid": "gallery.empty_state",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg", children: "No photos in this category yet." })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!lightbox,
        onOpenChange: (open) => !open && setLightbox(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-3xl bg-[#0A1628] border-[#1E3A5F] p-4",
            "data-ocid": "gallery.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-white", children: lightbox == null ? void 0 : lightbox.title }),
              lightbox && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: lightbox.title,
                    className: "w-full rounded-xl",
                    minHeight: "380px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835] text-[#0A1628]", children: lightbox.category }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Malad Valley Marathon Photo" })
                ] })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Race Year Highlights",
          subtitle: "A look back at each year of the Malad Valley Marathon",
          className: "mb-8"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: activeYear, onValueChange: setActiveYear, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsList,
          {
            className: "bg-[#0A1628] border border-[#1E3A5F] mb-8",
            "data-ocid": "gallery.year.tab",
            children: YEAR_DATA.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              TabsTrigger,
              {
                value: y.year,
                className: "data-[state=active]:bg-[#E8A835] data-[state=active]:text-[#0A1628] data-[state=active]:font-bold",
                children: y.year
              },
              y.year
            ))
          }
        ),
        YEAR_DATA.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: y.year, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlaceholderImage,
                {
                  label: `${y.year} Race Highlight ${n}`,
                  className: "w-full rounded-xl",
                  minHeight: "220px"
                },
                n
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-[#E8A835]", children: y.finishers }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Finishers" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-white", children: y.marathon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Marathon Winner" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-white", children: y.half }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Half Winner" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-[#E8A835]", children: y.note || "BQ Certified" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Highlight" })
                ] })
              ] })
            ]
          }
        ) }, y.year))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Aerial Views",
          subtitle: "Breathtaking drone footage over the Malad Valley course",
          className: "mb-10"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6",
          "data-ocid": "gallery.drone.list",
          children: DRONE_VIDEOS.map((v, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: idx * 0.1 },
              className: "group cursor-pointer",
              "data-ocid": `gallery.drone.item.${idx + 1}`,
              onClick: () => ue.info("Video coming soon — check back after race day!"),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PlaceholderImage,
                    {
                      label: v.title,
                      className: "w-full rounded-xl",
                      minHeight: "200px"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[#E8A835]/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-6 h-6 text-[#0A1628] fill-[#0A1628] ml-1" }) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-black/70 text-white text-xs", children: v.duration }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: v.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: v.desc })
                ] })
              ]
            },
            v.id
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Follow the Journey",
          subtitle: "Stay connected across all platforms",
          centered: true,
          className: "mb-10"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-12",
          "data-ocid": "gallery.social.list",
          children: SOCIAL.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.35, delay: idx * 0.08 },
              className: "bg-card rounded-2xl border border-border p-6 flex flex-col gap-4",
              "data-ocid": `gallery.social.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-full flex items-center justify-center",
                      style: { background: `${s.color}22` },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "w-5 h-5", style: { color: s.color } })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: s.platform }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-sm", children: s.handle })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm flex-1", children: s.desc }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `https://${s.id}.com/`,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": `gallery.social.follow_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "w-full border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]",
                        children: "Follow"
                      }
                    )
                  }
                )
              ]
            },
            s.id
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-base", children: [
        "Use",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-bold", children: "#MaladValleyMarathon" }),
        " ",
        "to share your experience!"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-3 gap-2 max-w-sm mx-auto",
          "data-ocid": "gallery.instagram.grid",
          children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative aspect-square group cursor-pointer overflow-hidden rounded",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: `Post ${n}`,
                    className: "w-full h-full rounded",
                    minHeight: "0px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#E1306C]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-5 h-5 text-white" }) })
              ]
            },
            n
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.4 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white mb-3", children: "Share Your Race Photos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-2", children: [
            "Tag us",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-semibold", children: "@maladvalleymarathon" }),
            " ",
            "or email your photos to"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:photos@maladvalleymarathon.com",
              className: "text-[#E8A835] hover:underline font-semibold",
              children: "photos@maladvalleymarathon.com"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handlePhotoSubmit,
              className: "mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
              "data-ocid": "gallery.submit.form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "email",
                    placeholder: "Your email address",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true,
                    className: "flex-1 bg-[#0D1F3C] border-[#1E3A5F] text-white placeholder:text-muted-foreground",
                    "data-ocid": "gallery.submit.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90",
                    "data-ocid": "gallery.submit.submit_button",
                    children: "Submit Photos"
                  }
                )
              ]
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  Gallery as default
};
