import { c as createLucideIcon, a as reactExports, j as jsxRuntimeExports, m as motion, M as MapPin, S as Sun, B as Button } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { B as Badge } from "./badge-Czl-gbcj.js";
import { C as Clock, a as Cloud } from "./cloud-BqHx8ahS.js";
import { C as ChevronDown } from "./chevron-down-qXndRDZV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
];
const Car = createLucideIcon("car", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
      key: "nnexq3"
    }
  ],
  ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
];
const Leaf = createLucideIcon("leaf", __iconNode$2);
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
      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
      key: "1v9wt8"
    }
  ]
];
const Plane = createLucideIcon("plane", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }],
  ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }],
  ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }],
  ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }],
  ["path", { d: "m17 21-3-6h-4", key: "15hhxa" }],
  ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }],
  ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }],
  ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }],
  ["path", { d: "M22 12h-6.5L14 15", key: "1mxi28" }],
  ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }],
  ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }],
  ["path", { d: "m7 3 3 6h4", key: "1otusx" }]
];
const Snowflake = createLucideIcon("snowflake", __iconNode);
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const attractions = [
  {
    name: "Malad Gorge State Park",
    label: "Malad Gorge Canyon",
    dist: "12 mi from venue",
    badge: "Must See",
    desc: "Idaho's Little Grand Canyon — dramatic 250-ft deep canyon with hiking trails and stunning viewpoints."
  },
  {
    name: "Bear River Range",
    label: "Bear River Mountains",
    dist: "Adjacent",
    badge: "Scenic",
    desc: "Sweeping mountain hiking trails with panoramic valley views that frame the entire race course."
  },
  {
    name: "Oneida County Courthouse",
    label: "Historic Courthouse",
    dist: "Downtown",
    badge: "Historic",
    desc: "Stunning 1906 Victorian courthouse at the heart of historic downtown Malad City."
  },
  {
    name: "Crystal Springs",
    label: "Crystal Springs Idaho",
    dist: "10 mi N",
    badge: "Nature",
    desc: "Natural springs and wildlife area offering peaceful walks and outstanding birdwatching."
  }
];
const restaurants = [
  {
    name: "Grandma's Café",
    label: "Grandma's Cafe Idaho",
    cuisine: "American Breakfast",
    dist: "0.3 mi",
    price: "$$",
    tag: "Pre-race carbs"
  },
  {
    name: "The Pit Stop Diner",
    label: "Diner Malad Idaho",
    cuisine: "Burgers & Sandwiches",
    dist: "0.5 mi",
    price: "$",
    tag: "Quick & easy"
  },
  {
    name: "Malad Valley Steakhouse",
    label: "Steakhouse Idaho",
    cuisine: "Idaho Beef",
    dist: "1.2 mi",
    price: "$$$",
    tag: "Post-race celebration"
  },
  {
    name: "Pizza Station",
    label: "Pizza Malad Idaho",
    cuisine: "Pizza & Pasta",
    dist: "0.8 mi",
    price: "$$",
    tag: "Family-friendly"
  }
];
const lodging = [
  {
    name: "Malad City Inn",
    price: "$89/night",
    dist: "0.2 mi",
    badge: "Race Recommended",
    desc: "Closest hotel to race start. Block of 30 rooms reserved for runners — book early."
  },
  {
    name: "Pioneer Motel",
    price: "$65/night",
    dist: "0.5 mi",
    badge: "Budget Pick",
    desc: "Clean, comfortable rooms with free parking. Great budget-friendly option for solo runners."
  },
  {
    name: "Ranch View B&B",
    price: "$115/night",
    dist: "2 mi",
    badge: "Charming",
    desc: "Bed & breakfast on a working ranch. Full breakfast included — perfect carb loading!"
  },
  {
    name: "Holiday Inn Express Pocatello",
    price: "$119/night",
    dist: "45 min drive",
    badge: "Largest Option",
    desc: "Complimentary breakfast and runner-friendly early checkout. 45 minutes from start."
  }
];
const driveTimes = [
  { city: "Pocatello, ID", time: "45 min", dist: "35 miles" },
  { city: "Salt Lake City, UT", time: "2 hours", dist: "115 miles via I-15 N" },
  { city: "Boise, ID", time: "3 hours", dist: "215 miles via I-84 E + I-15 N" },
  { city: "Twin Falls, ID", time: "2.5 hours", dist: "165 miles via I-84 E" },
  { city: "Logan, UT", time: "1.5 hours", dist: "75 miles via US-91 N" }
];
const airports = [
  {
    code: "PIH",
    name: "Pocatello Regional",
    time: "45 min",
    note: "Closest, limited flights"
  },
  {
    code: "SLC",
    name: "Salt Lake International",
    time: "2.5 hrs",
    note: "Major hub, most options"
  },
  {
    code: "BOI",
    name: "Boise Airport",
    time: "3 hrs",
    note: "Western approach"
  }
];
const seasons = [
  {
    season: "Spring",
    months: "March–May",
    temp: "45–65°F",
    icon: Cloud,
    desc: "Occasional rain/snow, wildflowers blooming in the valley",
    highlight: false
  },
  {
    season: "Summer",
    months: "June–Aug",
    temp: "70–90°F",
    icon: Sun,
    desc: "Very low humidity, clear blue skies — RACE SEASON",
    highlight: true
  },
  {
    season: "Fall",
    months: "Sept–Nov",
    temp: "40–65°F",
    icon: Leaf,
    desc: "Golden foliage, crisp air, perfect hiking weather",
    highlight: false
  },
  {
    season: "Winter",
    months: "Dec–Feb",
    temp: "20–35°F",
    icon: Snowflake,
    desc: "Snow common, roads maintained year-round",
    highlight: false
  }
];
const faqs = [
  {
    q: "Is Malad City family-friendly?",
    a: "Absolutely. Malad City is a welcoming community with activities for all ages — from the finish line festival to local parks and attractions."
  },
  {
    q: "What's the nearest hospital?",
    a: "Oneida County Hospital is located in Malad City, just 0.5 miles from the finish line. Full medical support is available on race day."
  },
  {
    q: "Are there activities for non-runners?",
    a: "Yes! Spectator spots along the course, the finish line festival with food trucks and live music, and local attractions like Malad Gorge make for a full weekend."
  },
  {
    q: "What's the cell coverage like?",
    a: "Verizon and AT&T have solid coverage throughout the valley. T-Mobile coverage may be limited in some rural areas along the course."
  },
  {
    q: "Are pets welcome at the event?",
    a: "Leashed pets are welcome in spectator areas and at the finish line festival. Pets are not permitted on the race course for safety reasons."
  },
  {
    q: "Is there a race expo?",
    a: "We host a compact expo during packet pickup on Friday afternoon at the Recreation Center — featuring vendors, gear, and sponsor booths."
  }
];
const partners = [
  {
    name: "Malad Valley Running Club",
    label: "Running Club Idaho",
    desc: "Our local running community trains year-round for the marathon. Join us for a pre-race training run on Friday morning!"
  },
  {
    name: "Grandma's Café",
    label: "Local Restaurant Malad",
    desc: "Official pre-race breakfast partner. Special 5 AM opening on race day so early runners can fuel up before the gun goes off."
  },
  {
    name: "Oneida County Chamber",
    label: "Chamber of Commerce Idaho",
    desc: "Supporting local tourism and helping make race weekend an unforgettable experience for runners and their families."
  }
];
function AboutMalad() {
  const [openFaq, setOpenFaq] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative h-80 md:h-[500px] overflow-hidden",
        "data-ocid": "about-malad.hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceholderImage,
            {
              label: "Malad Valley, Idaho — Aerial View",
              className: "w-full h-full rounded-none",
              minHeight: "100%"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/50 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-center px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "nav",
              {
                className: "text-[#E8A835]/70 text-sm mb-4 flex gap-2",
                "aria-label": "Breadcrumb",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Home" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "About Malad" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7 },
                className: "text-4xl md:text-6xl font-bold text-white tracking-tight",
                children: "Discover Malad City"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.2 },
                className: "text-lg md:text-xl text-white/80 mt-3 max-w-xl",
                children: "Your destination for Idaho's premier marathon weekend"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Why Visit Malad City?",
          subtitle: "A small town with a big heart — and one incredible marathon course.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid md:grid-cols-3 gap-8 mt-12",
          children: [
            {
              icon: "🤝",
              title: "Western Hospitality",
              desc: "Small town with a big heart. Malad City's ~2,000 residents are known statewide for their warmth and friendliness toward visitors."
            },
            {
              icon: "🚗",
              title: "Easy Access",
              desc: "45 minutes from Pocatello, 2 hours from Salt Lake City, 3 hours from Boise. Easy I-15 access makes it a perfect destination."
            },
            {
              icon: "🏔️",
              title: "Scenic Beauty",
              desc: "Surrounded by the Bear River Range, Malad Gorge area, and rolling valleys that deliver unforgettable vistas at every mile."
            }
          ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeUp,
              className: "bg-card border border-border rounded-xl p-6 text-center hover:border-[#E8A835]/50 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: f.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-lg text-foreground mb-2", children: f.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: f.desc })
              ]
            },
            f.title
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          transition: { duration: 0.8, delay: 0.3 },
          className: "mt-12 text-muted-foreground leading-relaxed max-w-3xl mx-auto text-center",
          children: "Nestled at the foot of the Bear River Range in southeastern Idaho, Malad City is one of the West's most welcoming small towns. Founded in 1863 by Welsh immigrants drawn to the fertile valley, the city retains its pioneering spirit while offering modern comforts for race visitors. Whether you're chasing a Boston qualifier or simply seeking a fast PR on a stunning course, Malad City will exceed every expectation — on and off the road."
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Scenic Attractions",
          subtitle: "Explore what makes this corner of Idaho truly special.",
          centered: true,
          className: "text-white [&_h2]:text-white [&_p]:text-white/60"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12",
          children: attractions.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeUp,
              className: "bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-[#E8A835]/40 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: a.label,
                    className: "rounded-none",
                    minHeight: "160px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 text-xs", children: a.badge }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/50 text-xs flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 10 }),
                      a.dist
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-white text-sm mb-1", children: a.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs leading-relaxed", children: a.desc })
                ] })
              ]
            },
            a.name
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Where to Eat",
          subtitle: "Fuel up before the race or celebrate after with local Malad favorites.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12",
          children: restaurants.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeUp,
              className: "bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow",
              "data-ocid": `restaurant.item.${restaurants.indexOf(r) + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: r.label,
                    className: "rounded-none",
                    minHeight: "140px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: r.price }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 10 }),
                      r.dist
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground text-sm mt-2 mb-1", children: r.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-3", children: r.cuisine }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block bg-[#1A3A2A] text-[#4CAF50] text-xs px-2 py-0.5 rounded-full", children: r.tag })
                ] })
              ]
            },
            r.name
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628]/50 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Where to Stay",
          subtitle: "Race weekend fills up fast — book early to secure your spot.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid sm:grid-cols-2 gap-6 mt-12",
          children: lodging.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeUp,
              className: "bg-card border border-border rounded-xl p-6 hover:border-[#E8A835]/40 transition-colors",
              "data-ocid": `lodging.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 text-xs mb-2", children: l.badge }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground", children: l.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#E8A835] font-bold", children: l.price }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground text-xs flex items-center gap-1 mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 10 }),
                      l.dist
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: l.desc })
              ]
            },
            l.name
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, delay: 0.4 },
          className: "mt-6 bg-card border border-border rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "⛺" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground", children: "Gate City Campground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Camping" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Tent & RV sites available — $25/night, 1 mile from start. Book at Oneida County Parks." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#E8A835] font-bold", children: "$25/night" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground text-xs flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 10 }),
                "1 mi from start"
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm mt-6 italic", children: "⚠️ Race weekend accommodations fill up quickly — book as early as possible." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Getting to Malad City",
          subtitle: "Conveniently located along I-15 with easy access from Utah and Idaho.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10 mt-12", children: [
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
                label: "Malad City Area Map — Travel Routes",
                minHeight: "320px",
                className: "w-full"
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
            transition: { duration: 0.7 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-foreground text-lg mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { size: 18, className: "text-[#E8A835]" }),
                "Drive Times"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-8", children: driveTimes.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center justify-between py-2 border-b border-border last:border-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: d.city }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#E8A835] font-bold text-sm", children: d.time }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: d.dist })
                    ] })
                  ]
                },
                d.city
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-foreground text-lg mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { size: 18, className: "text-[#E8A835]" }),
                "Nearest Airports"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: airports.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-[#E8A835]/20 text-[#E8A835] font-bold text-xs px-2 py-1 rounded", children: a.code }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground text-sm font-medium truncate", children: a.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs", children: a.note })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[#E8A835] text-sm font-bold shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12 }),
                      a.time
                    ] })
                  ]
                },
                a.code
              )) })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Malad Valley Weather",
          subtitle: "Plan your trip with confidence — race morning averages 48–58°F with low humidity.",
          centered: true,
          className: "text-white [&_h2]:text-white [&_p]:text-white/60"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12",
          children: seasons.map((s) => {
            const Icon = s.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                variants: fadeUp,
                className: `rounded-xl p-6 border transition-colors ${s.highlight ? "bg-[#E8A835]/10 border-[#E8A835]/40" : "bg-white/5 border-white/10"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      size: 32,
                      className: s.highlight ? "text-[#E8A835]" : "text-white/50"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: `font-bold text-lg mt-3 mb-1 ${s.highlight ? "text-[#E8A835]" : "text-white"}`,
                      children: s.season
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/60 text-xs mb-3", children: s.months }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-bold text-white mb-2", children: s.temp }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm leading-relaxed", children: s.desc }),
                  s.highlight && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-3 bg-[#E8A835] text-[#0A1628] text-xs", children: "Race Season" })
                ]
              },
              s.season
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-white/50 text-sm mt-8", children: "Race Day typical: 48–58°F at gun time, clear skies, very low humidity — ideal marathon conditions." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Race Weekend Activities",
          subtitle: "Make the most of your trip to Malad City with this weekend itinerary.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-10 mt-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-lg text-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "Friday" }),
                " — Pre-Race Day"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: [
                ["10 AM", "Arrive & check in to your hotel"],
                ["12 PM", "Explore historic downtown Malad City"],
                ["2 PM", "Packet pickup at Recreation Center"],
                ["4 PM", "Community pasta dinner at race venue ($15/person)"],
                ["6 PM", "Pre-race briefing for marathon runners"],
                ["8 PM", "Rest and final gear prep"]
              ].map(([time, activity]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-bold text-sm w-12 shrink-0 pt-0.5", children: time }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm border-l border-border pl-4", children: activity })
              ] }, time)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6, delay: 0.15 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-bold text-lg text-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "Saturday–Sunday" }),
                " — Race Day & Beyond"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-6", children: [
                [
                  "Race Day",
                  "Finish line festival: food trucks, live music, awards ceremony"
                ],
                [
                  "Afternoon",
                  "Post-race soak at nearby hot springs (45 min drive)"
                ],
                ["Sunday", "Morning hike at Malad Gorge before heading home"]
              ].map(([time, activity]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-bold text-sm w-20 shrink-0 pt-0.5", children: time }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm border-l border-border pl-4", children: activity })
              ] }, time)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
                "🏔️ Malad Gorge Hike",
                "🏛️ Downtown Walking Tour",
                "🌾 Local Farm Visit",
                "♨️ Hot Springs"
              ].map((act) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "bg-card border border-border rounded-lg p-3 text-sm text-foreground font-medium",
                  children: act
                },
                act
              )) })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Community Partners",
          subtitle: "Local businesses and organizations that make race weekend possible.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          className: "grid md:grid-cols-3 gap-6 mt-12",
          children: partners.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeUp,
              className: "bg-card border border-border rounded-xl overflow-hidden",
              "data-ocid": `partner.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: p.label,
                    className: "rounded-none",
                    minHeight: "180px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-2", children: p.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: p.desc }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      type: "button",
                      "data-ocid": `partner.link.${i + 1}`,
                      children: "Visit Website"
                    }
                  )
                ] })
              ]
            },
            p.name
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Visitor FAQs",
          subtitle: "Everything you need to know before you arrive in Malad City.",
          centered: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-3", "data-ocid": "about-malad.faq", children: faqs.map((faq, i) => {
        var _a;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            transition: { delay: i * 0.07 },
            className: "bg-card border border-border rounded-xl overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setOpenFaq(openFaq === i ? null : i),
                  className: "w-full px-5 py-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors",
                  "data-ocid": `faq.toggle.${i + 1}`,
                  "aria-expanded": openFaq === i,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: faq.q }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChevronDown,
                      {
                        size: 18,
                        className: `text-[#E8A835] transition-transform shrink-0 ml-3 ${openFaq === i ? "rotate-180" : ""}`
                      }
                    )
                  ]
                }
              ),
              openFaq === i && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  transition: { duration: 0.25 },
                  className: "px-5 pb-4",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: faq.a })
                }
              )
            ]
          },
          `faq-${((_a = faq.q) == null ? void 0 : _a.slice(0, 20)) ?? i}`
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-gradient-to-r from-[#1A3A2A] to-[#0A1628] py-20",
        "data-ocid": "about-malad.cta",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.h2,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-3xl md:text-4xl font-bold text-white mb-4",
              children: "Plan Your Race Weekend"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { delay: 0.2 },
              className: "text-white/70 text-lg mb-8",
              children: "Limited hotel rooms available. Book early to secure your spot in Malad City."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: 0.35 },
              className: "flex flex-col sm:flex-row gap-4 justify-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    className: "bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold",
                    type: "button",
                    "data-ocid": "about-malad.register_button",
                    children: "Register Now"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    variant: "outline",
                    className: "border-white/30 text-white hover:bg-white/10",
                    type: "button",
                    "data-ocid": "about-malad.lodging_button",
                    children: "View Lodging Options"
                  }
                )
              ]
            }
          )
        ] })
      }
    )
  ] });
}
export {
  AboutMalad as default
};
