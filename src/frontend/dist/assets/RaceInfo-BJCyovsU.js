import { c as createLucideIcon, j as jsxRuntimeExports, f as cn, a as reactExports, m as motion, C as Calendar, M as MapPin, g as Award } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { A as Accordion, a as AccordionItem, b as AccordionTrigger, c as AccordionContent } from "./accordion-BGszSnT_.js";
import { B as Badge } from "./badge-Czl-gbcj.js";
import { C as ChevronRight } from "./chevron-right-DwcNPxSj.js";
import { C as Clock, a as Cloud } from "./cloud-BqHx8ahS.js";
import { U as Users } from "./users-5tEv53gM.js";
import { C as CircleCheckBig } from "./circle-check-big-D6e1vJ28.js";
import { F as Flag } from "./flag-BAyaPBgs.js";
import { H as Heart } from "./heart-CBujlUAp.js";
import { T as Thermometer } from "./thermometer-x52RGGIK.js";
import "./index-COYkks49.js";
import "./chevron-down-qXndRDZV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
const scheduleItems = [
  { time: "5:00 AM", event: "Parking & Shuttle Opens", highlight: false },
  {
    time: "5:30 AM",
    event: "Gear Check Opens (Finish Line Area)",
    highlight: false
  },
  {
    time: "6:00 AM",
    event: "Runner Check-In / Bib Pickup (Packet Pickup Closes)",
    highlight: false
  },
  {
    time: "6:45 AM",
    event: "Opening Ceremony & Pre-Race Briefing",
    highlight: false
  },
  { time: "7:00 AM", event: "MARATHON START (Corral A)", highlight: true },
  { time: "7:30 AM", event: "HALF MARATHON START", highlight: true },
  { time: "8:00 AM", event: "10K START", highlight: true },
  { time: "8:15 AM", event: "5K START", highlight: true },
  {
    time: "9:00 AM",
    event: "First Marathon Finishers Expected",
    highlight: false
  },
  {
    time: "10:00 AM",
    event: "Awards Ceremony Begins (Rolling)",
    highlight: false
  },
  {
    time: "11:30 AM",
    event: "MARATHON COURSE CLOSES (7-hour cutoff)",
    highlight: false
  },
  {
    time: "12:00 PM",
    event: "Results Finalized & Posted Online",
    highlight: false
  },
  { time: "1:00 PM", event: "Event Closes", highlight: false }
];
const aidStations = [
  { mile: 2, supplies: "Water, Gatorade" },
  { mile: 4, supplies: "Water, Gatorade" },
  { mile: 6, supplies: "Water, Gatorade, GU Gels", medical: true },
  { mile: 8, supplies: "Water, Gatorade, GU Gels" },
  { mile: 10, supplies: "Water, Gatorade, GU Gels" },
  { mile: 12, supplies: "Water, Gatorade, GU Gels", medical: true },
  {
    mile: 13.1,
    supplies: "Water, Gatorade, GU Gels, Bananas",
    dropBag: true,
    halfwayPoint: true
  },
  { mile: 15, supplies: "Water, Gatorade, GU Gels, Bananas" },
  { mile: 17, supplies: "Water, Gatorade, GU Gels, Bananas", medical: true },
  {
    mile: 19,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels",
    dropBag: true
  },
  {
    mile: 21,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth",
    medical: true
  },
  { mile: 23, supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth" },
  {
    mile: 25,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth",
    medical: true
  }
];
const cutoffTimes = [
  {
    mile: 6,
    location: "Early Checkpoint",
    cutoff: "8:30 AM",
    pace: "15:00/mi"
  },
  { mile: 10, location: "Pine Creek Rd", cutoff: "9:15 AM", pace: "14:15/mi" },
  {
    mile: 13.1,
    location: "Halfway Point",
    cutoff: "10:00 AM",
    pace: "13:45/mi"
  },
  { mile: 17, location: "Valley Road", cutoff: "10:45 AM", pace: "13:30/mi" },
  {
    mile: 20,
    location: "Malad Approach",
    cutoff: "11:30 AM",
    pace: "13:30/mi"
  },
  {
    mile: 23,
    location: "Centennial Ave",
    cutoff: "12:30 PM",
    pace: "13:30/mi"
  },
  {
    mile: 26.2,
    location: "Finish Line",
    cutoff: "2:00 PM",
    pace: "7-hour cutoff"
  }
];
const marathonPacers = [
  "3:00",
  "3:15",
  "3:30",
  "3:45",
  "4:00",
  "4:15",
  "4:30",
  "4:45",
  "5:00",
  "5:30",
  "6:00"
];
const halfPacers = ["1:45", "2:00", "2:15", "2:30", "2:45", "3:00"];
const spectatorSpots = [
  { mile: 3, location: "Peat Mountain Rd pullout", note: "Accessible by car" },
  { mile: 8, location: "Malad River Bridge", note: "Walking from parking" },
  {
    mile: 13.1,
    location: "Half Marathon start area",
    note: "Center of activity"
  },
  { mile: 20, location: "Malad City entrance", note: "Family zone" },
  { mile: 26.2, location: "Finish Line", note: "Main event area" }
];
const courseRules = [
  "Official timing chip required — wear on provided ankle strap at all times",
  "Course is USATF certified and precisely measured",
  "Headphones allowed in one ear only per USATF safety rules",
  "Pacers must wear official pace group bibs assigned at packet pickup",
  "No bicycles, rollerblades, or animals on the course (service animals excepted)",
  "Littering prohibited — please use cups at aid stations",
  "DNF runners must notify a course marshal for safe SAG pickup"
];
const faqItems = [
  {
    q: "Can I run with headphones?",
    a: "Yes — one ear only per USATF rules. We recommend keeping one ear open for safety, especially around vehicle traffic and course marshals."
  },
  {
    q: "Is the course open to the public during the race?",
    a: "Portions of the course are closed to traffic during the race, while others share the road with vehicles. Marshals are positioned at all key intersections for your safety."
  },
  {
    q: "What if weather is extreme?",
    a: "The event director will monitor conditions and communicate decisions via email and the website. In rare cases, the event may be modified or cancelled if conditions are deemed unsafe."
  },
  {
    q: "Can I defer my entry?",
    a: "Yes — a one-time deferral to the following year is available if requested within 30 days of race day. Contact race@maladvalleymarathon.com to request a deferral."
  },
  {
    q: "Are dogs allowed?",
    a: "Service animals are permitted on the course. Pet dogs and other animals are not allowed for runner and spectator safety."
  },
  {
    q: "What's the minimum age requirement?",
    a: "Runners must be 18 or older for the marathon. Runners 15+ may enter the half marathon with a parent or guardian's signed consent form."
  },
  {
    q: "Is the course wheelchair / handcycle accessible?",
    a: "Yes — the Malad Valley Marathon is WCMA certified accessible for handcycles. Please note your division at registration so we can prepare the appropriate course materials."
  },
  {
    q: "What should I do if I need to drop out?",
    a: "Please notify the nearest course marshal immediately. SAG wagons patrol every 3 miles — do not leave the course without checking in so we can account for all participants."
  }
];
function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
      delay
    }
  };
}
function RaceInfo() {
  const [_activeTab, setActiveTab] = reactExports.useState("marathon");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative h-64 md:h-80 flex items-center bg-gradient-to-r from-[#0A1628] to-[#1A3A2A] overflow-hidden",
        "data-ocid": "race_info.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "linear-gradient(rgba(232,168,53,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,53,0.15) 1px, transparent 1px)",
                backgroundSize: "60px 60px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative container mx-auto px-4 md:px-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-sm text-white/50 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-[#E8A835] transition-colors", children: "Home" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: "Race Info" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-6xl font-bold text-white tracking-tight mb-4", children: "Race Information" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835]/20 text-[#E8A835] border border-[#E8A835]/40 px-4 py-1 text-sm font-medium", children: "June 14, 2025  |  Malad City, Idaho" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-[#0A1628] border-y border-[#E8A835]/20",
        "data-ocid": "race_info.facts.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 md:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [
          { icon: Calendar, label: "Race Date", value: "June 14, 2025" },
          { icon: Clock, label: "Start Time", value: "7:00 AM (Marathon)" },
          { icon: MapPin, label: "Location", value: "Malad City, Idaho" },
          { icon: Users, label: "Max Participants", value: "500 Runners" }
        ].map(({ icon: Icon, label, value }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            ...fadeUp(i * 0.1),
            className: "flex items-start gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-[#E8A835]/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-[#E8A835]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs uppercase tracking-widest", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold mt-0.5", children: value })
              ] })
            ]
          },
          label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.schedule.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Race Day Schedule",
              subtitle: "Full timeline from parking to post-race awards"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-[5.5rem] top-0 bottom-0 w-px bg-[#E8A835]/20 hidden md:block" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: scheduleItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                ...fadeUp(i * 0.04),
                className: `flex items-start gap-4 md:gap-6 p-4 rounded-lg transition-smooth ${item.highlight ? "bg-[#E8A835]/10 border border-[#E8A835]/30" : "bg-card hover:bg-muted/40"}`,
                "data-ocid": `race_info.schedule.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-[4.5rem] md:min-w-[5rem] text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-sm font-mono font-semibold ${item.highlight ? "text-[#E8A835]" : "text-muted-foreground"}`,
                      children: item.time
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `absolute -left-[1.85rem] top-1.5 w-3 h-3 rounded-full border-2 hidden md:block ${item.highlight ? "bg-[#E8A835] border-[#E8A835]" : "bg-background border-[#E8A835]/40"}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `font-medium ${item.highlight ? "text-white font-bold" : "text-foreground"}`,
                        children: item.event
                      }
                    )
                  ] })
                ]
              },
              item.time
            )) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/30",
        "data-ocid": "race_info.packet_pickup.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Packet Pickup",
              subtitle: "Two convenient options — pick up your race bib before the big day"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                ...fadeUp(0.1),
                className: "bg-card rounded-xl p-6 border border-border elevation-card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-[#E8A835]/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5 text-[#E8A835]" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground", children: "Pre-Race Pickup" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Friday, June 13" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Malad City Recreation Center" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-lg font-bold mt-1", children: "2:00 PM – 7:00 PM" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-3", children: "Recommended option — beat the race morning rush and get settled in for the big day." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                ...fadeUp(0.2),
                className: "bg-card rounded-xl p-6 border border-border elevation-card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-[#1A3A2A]/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-green-500" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground", children: "Race Morning Pickup" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Saturday, June 14" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Race Start Area" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-green-500 text-lg font-bold mt-1", children: "5:30 AM – 6:45 AM" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-3", children: "Limited time — arrive early to avoid lines before the opening ceremony." })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(0.3),
              className: "mt-8 grid md:grid-cols-3 gap-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-6 border border-border col-span-1 md:col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-foreground mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-[#E8A835]" }),
                    " What's Included in Your Packet"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
                    "Race bib with timing chip attached",
                    "Official event t-shirt",
                    "Goodie bag with sponsor items",
                    "Course map & safety guide",
                    "Finisher certificate (to be filled at finish)"
                  ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-center gap-2 text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-[#E8A835] flex-shrink-0" }),
                        item
                      ]
                    },
                    item
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-6 border border-[#E8A835]/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-[#E8A835] mb-3", children: "Important Notes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm", children: [
                    "Valid photo ID required",
                    "Can pick up for others with written authorization",
                    "Replacement bibs: $10 fee"
                  ].map((note) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-start gap-2 text-white/70",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-[#E8A835] flex-shrink-0 mt-0.5" }),
                        note
                      ]
                    },
                    note
                  )) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(0.4), className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceholderImage,
            {
              label: "Malad City Recreation Center — Packet Pickup Location",
              minHeight: "280px",
              className: "rounded-xl"
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.logistics.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Logistics",
              subtitle: "Everything you need to know to get there and get going"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid md:grid-cols-3 gap-6", children: [
            {
              icon: MapPin,
              title: "Parking",
              color: "text-[#E8A835]",
              bg: "bg-[#E8A835]/10",
              items: [
                "Free parking at Malad City High School (0.5 mi from start)",
                "Shuttle service every 15 min — 5:00–7:30 AM",
                "Point-to-point course: buses return runners from finish area",
                "ADA accessible parking near start and finish areas"
              ]
            },
            {
              icon: Flag,
              title: "Gear Check",
              color: "text-green-500",
              bg: "bg-green-500/10",
              items: [
                "Free gear check at finish line area",
                "Bag drop opens 5:30 AM",
                "Clear bags recommended for security",
                "Valuables kept at own risk — no liability assumed"
              ]
            },
            {
              icon: Clock,
              title: "Shuttles",
              color: "text-blue-400",
              bg: "bg-blue-400/10",
              items: [
                "Marathon start area shuttles from finish line",
                "Additional shuttles from downtown hotels",
                "Last shuttle to start: 6:30 AM",
                "Detailed shuttle schedule on event website"
              ]
            }
          ].map(({ icon: Icon, title, color, bg, items }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(i * 0.1),
              className: "bg-card rounded-xl p-6 border border-border elevation-card",
              "data-ocid": `race_info.logistics.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-12 h-12 ${bg} rounded-lg flex items-center justify-center mb-4`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${color}` })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-lg mb-3", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2 text-muted-foreground text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ChevronRight,
                        {
                          className: `w-4 h-4 ${color} flex-shrink-0 mt-0.5`
                        }
                      ),
                      item
                    ]
                  },
                  item
                )) })
              ]
            },
            title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/30",
        "data-ocid": "race_info.aid_stations.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Aid Station Map",
              subtitle: "13 fully-stocked aid stations across the course"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(0.1), className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceholderImage,
            {
              label: "Interactive Aid Station Course Map",
              minHeight: "340px",
              className: "rounded-xl"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              ...fadeUp(0.2),
              className: "mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3",
              children: aidStations.map((station, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `rounded-lg p-4 border ${station.dropBag ? "bg-[#E8A835]/10 border-[#E8A835]/40" : station.medical ? "bg-red-500/5 border-red-500/20" : "bg-card border-border"}`,
                  "data-ocid": `race_info.aid_stations.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground text-sm", children: [
                        "Mile ",
                        station.mile
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                        station.dropBag && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 px-1.5 py-0.5", children: "Drop Bag" }),
                        station.halfwayPoint && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-blue-500/20 text-blue-400 border-blue-400/30 px-1.5 py-0.5", children: "Halfway" }),
                        station.medical && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] bg-red-500/20 text-red-400 border-red-400/30 px-1.5 py-0.5", children: "Medical" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: station.supplies })
                  ]
                },
                station.mile
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              ...fadeUp(0.3),
              className: "mt-6 p-4 bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[#E8A835]", children: "Drop Bags:" }),
                " ",
                "Available at Miles 13.1 and 19. Label clearly with your bib number. Bags delivered to finish by 3 PM. Use the drop bag form at packet pickup."
              ] })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.cutoffs.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Course Cutoff Times",
              subtitle: "Maintain these paces to continue on the certified course"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              ...fadeUp(0.1),
              className: "mt-10 rounded-xl border border-border overflow-hidden elevation-card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-[#0A1628] hover:bg-[#0A1628]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[#E8A835] font-bold", children: "Mile Marker" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[#E8A835] font-bold", children: "Location" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[#E8A835] font-bold text-right", children: "Cutoff Time" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-[#E8A835] font-bold text-right", children: "Pace Required" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: cutoffTimes.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TableRow,
                  {
                    className: row.mile === 26.2 ? "bg-[#E8A835]/10 border-t border-[#E8A835]/30" : "",
                    "data-ocid": `race_info.cutoffs.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "font-bold text-foreground", children: [
                        "Mile ",
                        row.mile
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground", children: row.location }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono font-semibold text-foreground", children: row.cutoff }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-mono text-muted-foreground", children: row.pace })
                    ]
                  },
                  row.mile
                )) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(0.2),
              className: "mt-4 flex items-start gap-2 text-sm text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Runners not meeting cutoff times will be safely transported to the finish line by SAG vehicles. Course timing is strictly enforced for runner safety." })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/30",
        "data-ocid": "race_info.medical.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Medical Support",
              subtitle: "Your safety is our top priority throughout the entire event"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: [
            {
              icon: Heart,
              title: "Licensed EMTs",
              desc: "Stationed at start, finish, and mobile on course throughout the race",
              color: "text-red-400",
              bg: "bg-red-500/10"
            },
            {
              icon: MapPin,
              title: "First Aid Stations",
              desc: "Full medical stations at Miles 6, 13.1, 20, and 26.2 finish line",
              color: "text-[#E8A835]",
              bg: "bg-[#E8A835]/10"
            },
            {
              icon: Clock,
              title: "Medical Vehicles",
              desc: "2 dedicated medical vehicles on course at all times during the event",
              color: "text-blue-400",
              bg: "bg-blue-400/10"
            },
            {
              icon: Users,
              title: "SAG Wagons",
              desc: "SAG support wagons patrol every 3 miles to assist runners in need",
              color: "text-green-500",
              bg: "bg-green-500/10"
            },
            {
              icon: Flag,
              title: "Course Marshals",
              desc: "Trained course marshals stationed every mile for real-time support",
              color: "text-purple-400",
              bg: "bg-purple-400/10"
            },
            {
              icon: TriangleAlert,
              title: "Emergency Line",
              desc: "Race emergency number: (208) 555-0199 — available on your bib",
              color: "text-amber-400",
              bg: "bg-amber-400/10"
            }
          ].map(({ icon: Icon, title, desc, color, bg }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(i * 0.08),
              className: "bg-card rounded-xl p-5 border border-border elevation-card",
              "data-ocid": `race_info.medical.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-3`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${color}` })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-1", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
              ]
            },
            title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.pacers.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Official Pace Groups",
              subtitle: "Run with an experienced pacer to hit your goal time"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.1), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-bold text-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-[#E8A835]" }),
                "Marathon Pace Groups"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "ul",
                {
                  className: "flex flex-wrap gap-2",
                  "aria-label": "Marathon pace groups",
                  children: marathonPacers.map((pace) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setActiveTab("marathon"),
                      className: "px-4 py-2 rounded-lg bg-[#0A1628] border border-[#E8A835]/30 text-[#E8A835] font-mono font-bold text-sm hover:bg-[#E8A835]/10 hover:border-[#E8A835] transition-smooth",
                      "data-ocid": "race_info.pacers.marathon.toggle",
                      children: pace
                    },
                    pace
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.2), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-bold text-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-green-500" }),
                "Half Marathon Pace Groups"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "ul",
                {
                  className: "flex flex-wrap gap-2",
                  "aria-label": "Half marathon pace groups",
                  children: halfPacers.map((pace) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setActiveTab("half"),
                      className: "px-4 py-2 rounded-lg bg-[#0A1628] border border-green-500/30 text-green-400 font-mono font-bold text-sm hover:bg-green-500/10 hover:border-green-500 transition-smooth",
                      "data-ocid": "race_info.pacers.half.toggle",
                      children: pace
                    },
                    pace
                  ))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              ...fadeUp(0.3),
              className: "mt-8 p-6 bg-[#0A1628] rounded-xl border border-[#E8A835]/20",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[#E8A835]/15 rounded-lg flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-[#E8A835]" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-bold text-white mb-1", children: "Meet Your Pacers" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm leading-relaxed", children: "Pacer bios coming soon — experienced runners who will guide you to your goal time. All official pacers are RRCA-certified and have run their target time multiple times." })
                ] })
              ] })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/30",
        "data-ocid": "race_info.awards.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Awards & Recognition",
              subtitle: "Celebrating every finish and honoring top performers"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid md:grid-cols-3 gap-6", children: [
            {
              title: "Overall Awards",
              icon: Award,
              color: "text-[#E8A835]",
              bg: "bg-[#E8A835]/10",
              border: "border-[#E8A835]/30",
              items: [
                "1st / 2nd / 3rd Male — Marathon",
                "1st / 2nd / 3rd Female — Marathon",
                "1st / 2nd / 3rd Male — Half Marathon",
                "1st / 2nd / 3rd Female — Half Marathon",
                "Custom trophy + cash prize (TBD)"
              ]
            },
            {
              title: "Age Group Awards",
              icon: Users,
              color: "text-blue-400",
              bg: "bg-blue-400/10",
              border: "border-blue-400/20",
              items: [
                "Top 3 per 5-year age group",
                "Groups: 18–24, 25–29, 30–34, 35–39",
                "40–44, 45–49, 50–54, 55–59",
                "60–64, 65–69, 70+",
                "Custom plaque for each podium position"
              ]
            },
            {
              title: "Special Awards",
              icon: Flag,
              color: "text-green-400",
              bg: "bg-green-400/10",
              border: "border-green-400/20",
              items: [
                "Masters Champion (40+)",
                "Grandmasters Champion (50+)",
                "Local Hero — Top Idaho Finisher",
                "Course Record Holder (if broken)"
              ]
            }
          ].map(({ title, icon: Icon, color, bg, border, items }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(i * 0.1),
              className: `bg-card rounded-xl p-6 border ${border} elevation-card`,
              "data-ocid": `race_info.awards.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-12 h-12 ${bg} rounded-lg flex items-center justify-center mb-4`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${color}` })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-lg mb-3", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-2 text-muted-foreground text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-1.5 h-1.5 rounded-full ${bg.replace("/10", "")} flex-shrink-0`
                        }
                      ),
                      item
                    ]
                  },
                  item
                )) })
              ]
            },
            title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              ...fadeUp(0.3),
              className: "mt-8 p-5 bg-[#0A1628] rounded-xl border border-[#E8A835]/20 flex items-center gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-[#E8A835] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/80", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[#E8A835]", children: "Every finisher receives:" }),
                  " ",
                  "Custom finisher medal + personalized performance certificate with official time, pace, and age group placing."
                ] })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.weather.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Race Day Weather",
              subtitle: "Ideal marathon racing conditions await you in Malad Valley"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid md:grid-cols-2 gap-8 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.1), className: "space-y-4", children: [
              [
                {
                  icon: Thermometer,
                  label: "Morning (7 AM)",
                  value: "48–58°F",
                  sub: "Cool, perfect for racing",
                  color: "text-blue-400"
                },
                {
                  icon: Thermometer,
                  label: "Midday (12 PM)",
                  value: "65–75°F",
                  sub: "Warm but manageable",
                  color: "text-amber-400"
                },
                {
                  icon: Cloud,
                  label: "Humidity",
                  value: "Low",
                  sub: "Desert climate — ideal conditions",
                  color: "text-sky-400"
                },
                {
                  icon: Wind,
                  label: "Wind",
                  value: "5–10 mph",
                  sub: "Light winds from the west",
                  color: "text-teal-400"
                },
                {
                  icon: Cloud,
                  label: "Precipitation",
                  value: "< 5% chance",
                  sub: "Typically dry in June",
                  color: "text-green-400"
                }
              ].map(({ icon: Icon, label, value, sub, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-4 p-4 bg-card rounded-lg border border-border",
                  "data-ocid": `race_info.weather.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-6 h-6 ${color} flex-shrink-0` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: value })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs text-right", children: sub })
                  ]
                },
                label
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] font-semibold text-sm", children: '"Ideal marathon racing conditions — cool morning start, low humidity, light winds. Malad Valley is made for fast times."' }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(0.2), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border p-6 h-64 flex items-center justify-center elevation-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Cloud, { className: "w-12 h-12 text-sky-400 mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "Live Weather Widget" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground/60 mt-1", children: "Race day forecast loading…" })
            ] }) }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-muted/30",
        "data-ocid": "race_info.spectators.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Cheer on Your Runner",
              subtitle: "Best spots to see the action and support your favorite athlete"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid md:grid-cols-2 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(0.1), className: "space-y-4", children: spectatorSpots.map((spot, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-4 p-4 bg-card rounded-lg border border-border",
                "data-ocid": `race_info.spectators.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[#E8A835]/15 rounded-full flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-[#E8A835] text-xs", children: [
                    "M",
                    spot.mile
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: spot.location }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: spot.note })
                  ] })
                ]
              },
              spot.mile
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.2), className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-6 border border-border elevation-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-3", children: "Spectator Tips" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
                  "Arrive at viewing spots 20+ min before expected arrival",
                  "Park at Malad City High School and take the shuttle",
                  "Bring signs — your runner will see them from far away!",
                  "Kids zone with activities at the finish line area",
                  "Free coffee & food vendors near the finish"
                ].map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2 text-muted-foreground text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-[#E8A835] flex-shrink-0 mt-0.5" }),
                      tip
                    ]
                  },
                  tip
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0A1628] rounded-xl p-6 border border-[#E8A835]/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-[#E8A835] mb-2", children: "Family Activities" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm leading-relaxed", children: "Kids fun run at 8:30 AM • Live music at finish line • Local food trucks • Merchandise tent • Photo opportunities with finisher medals" })
              ] })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-background",
        "data-ocid": "race_info.rules_faq.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 md:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Course Rules" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, className: "mt-6 space-y-2", children: courseRules.map((rule, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              AccordionItem,
              {
                value: `rule-${i}`,
                className: "border border-border rounded-lg overflow-hidden",
                "data-ocid": `race_info.rules.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-4 py-3 hover:bg-muted/40 text-left text-sm font-medium text-foreground [&[data-state=open]]:text-[#E8A835]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-start gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-4 h-4 flex-shrink-0 mt-0.5 text-[#E8A835]" }),
                    rule.split(" — ")[0]
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { className: "px-4 pb-3 text-muted-foreground text-sm", children: rule })
                ]
              },
              `rule-${rule.slice(0, 15)}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.1), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Frequently Asked Questions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, className: "mt-6 space-y-2", children: faqItems.map((item, i) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                AccordionItem,
                {
                  value: `faq-${i}`,
                  className: "border border-border rounded-lg overflow-hidden",
                  "data-ocid": `race_info.faq.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionTrigger, { className: "px-4 py-3 hover:bg-muted/40 text-left text-sm font-medium text-foreground [&[data-state=open]]:text-[#E8A835]", children: item.q }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { className: "px-4 pb-3 text-muted-foreground text-sm leading-relaxed", children: item.a })
                  ]
                },
                `faq-${((_a = item.q) == null ? void 0 : _a.slice(0, 15)) ?? i}`
              );
            }) })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 bg-gradient-to-r from-[#0A1628] to-[#1A3A2A]",
        "data-ocid": "race_info.cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 md:px-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white mb-3", children: "Ready to Run Malad Valley?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 mb-8 max-w-xl mx-auto", children: "Secure your spot before the June 14 race sells out. Only 500 entries available." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "/register",
                className: "px-8 py-3 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#F5C96A] transition-smooth",
                "data-ocid": "race_info.cta.register_button",
                children: "Register Now"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "/course",
                className: "px-8 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-smooth",
                "data-ocid": "race_info.cta.course_button",
                children: "View Course"
              }
            )
          ] })
        ] }) })
      }
    )
  ] });
}
export {
  RaceInfo as default
};
