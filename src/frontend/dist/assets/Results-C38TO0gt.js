import { c as createLucideIcon, a as reactExports, j as jsxRuntimeExports, L as Link, B as Button, X, m as motion, o as ue } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { A as Accordion, a as AccordionItem, b as AccordionTrigger, c as AccordionContent } from "./accordion-BGszSnT_.js";
import { B as Badge } from "./badge-Czl-gbcj.js";
import { I as Input } from "./input-BPp4gtdX.js";
import { S as Select, b as SelectTrigger, c as SelectValue, d as SelectContent, e as SelectItem } from "./select-Ct1_SK4R.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-DSQwF18x.js";
import { S as Search, E as ExternalLink } from "./search-x0vBBAtL.js";
import { D as Download } from "./download-CI2A6bVA.js";
import { C as ChevronUp } from "./chevron-up-B-W2bFNH.js";
import { C as ChevronDown } from "./chevron-down-qXndRDZV.js";
import { T as Trophy } from "./trophy-BXGDRc6K.js";
import { M as Medal } from "./medal-FuwO9O3C.js";
import "./index-COYkks49.js";
import "./check-t6bBHTHg.js";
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
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
];
const Printer = createLucideIcon("printer", __iconNode);
const ALL_RESULTS = [
  {
    place: 1,
    placeLabel: "1",
    bib: 42,
    name: "James Hartwell",
    city: "Boise",
    state: "ID",
    age: 32,
    gender: "M",
    ageGroup: "M30-34",
    category: "Marathon",
    netTime: "2:47:22",
    pace: "6:22/mi",
    bq: true,
    year: 2024
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 78,
    name: "Michael Chen",
    city: "Salt Lake City",
    state: "UT",
    age: 27,
    gender: "M",
    ageGroup: "M25-29",
    category: "Marathon",
    netTime: "2:51:08",
    pace: "6:32/mi",
    bq: true,
    year: 2024
  },
  {
    place: 3,
    placeLabel: "3",
    bib: 15,
    name: "Robert Thompson",
    city: "Portland",
    state: "OR",
    age: 37,
    gender: "M",
    ageGroup: "M35-39",
    category: "Marathon",
    netTime: "2:54:16",
    pace: "6:38/mi",
    bq: true,
    year: 2024
  },
  {
    place: 4,
    placeLabel: "1F",
    bib: 103,
    name: "Amanda Rodriguez",
    city: "Pocatello",
    state: "ID",
    age: 31,
    gender: "F",
    ageGroup: "F30-34",
    category: "Marathon",
    netTime: "3:12:44",
    pace: "7:21/mi",
    bq: true,
    year: 2024
  },
  {
    place: 5,
    placeLabel: "5",
    bib: 156,
    name: "Sarah Williams",
    city: "Provo",
    state: "UT",
    age: 26,
    gender: "F",
    ageGroup: "F25-29",
    category: "Marathon",
    netTime: "3:18:55",
    pace: "7:35/mi",
    bq: true,
    year: 2024
  },
  {
    place: 6,
    placeLabel: "6",
    bib: 91,
    name: "David Nakamura",
    city: "Seattle",
    state: "WA",
    age: 44,
    gender: "M",
    ageGroup: "M40-44",
    category: "Marathon",
    netTime: "3:09:11",
    pace: "7:14/mi",
    bq: true,
    year: 2024
  },
  {
    place: 7,
    placeLabel: "7",
    bib: 224,
    name: "Ethan Larsen",
    city: "Rexburg",
    state: "ID",
    age: 29,
    gender: "M",
    ageGroup: "M25-29",
    category: "Marathon",
    netTime: "3:22:47",
    pace: "7:44/mi",
    bq: false,
    year: 2024
  },
  {
    place: 8,
    placeLabel: "8",
    bib: 59,
    name: "Lauren Park",
    city: "Denver",
    state: "CO",
    age: 34,
    gender: "F",
    ageGroup: "F30-34",
    category: "Marathon",
    netTime: "3:28:12",
    pace: "7:58/mi",
    bq: false,
    year: 2024
  },
  {
    place: 9,
    placeLabel: "9",
    bib: 182,
    name: "Carlos Mendez",
    city: "Las Vegas",
    state: "NV",
    age: 51,
    gender: "M",
    ageGroup: "M50-54",
    category: "Marathon",
    netTime: "3:14:05",
    pace: "7:24/mi",
    bq: true,
    year: 2024
  },
  {
    place: 10,
    placeLabel: "10",
    bib: 67,
    name: "Nicole Hess",
    city: "Spokane",
    state: "WA",
    age: 38,
    gender: "F",
    ageGroup: "F35-39",
    category: "Marathon",
    netTime: "3:35:40",
    pace: "8:13/mi",
    bq: false,
    year: 2024
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 301,
    name: "Tyler Brooks",
    city: "Logan",
    state: "UT",
    age: 24,
    gender: "M",
    ageGroup: "M18-24",
    category: "Half Marathon",
    netTime: "1:18:44",
    pace: "6:01/mi",
    bq: false,
    year: 2024
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 318,
    name: "Ryan McKay",
    city: "Twin Falls",
    state: "ID",
    age: 33,
    gender: "M",
    ageGroup: "M30-34",
    category: "Half Marathon",
    netTime: "1:22:11",
    pace: "6:17/mi",
    bq: false,
    year: 2024
  },
  {
    place: 3,
    placeLabel: "3",
    bib: 344,
    name: "Jordan Price",
    city: "Ogden",
    state: "UT",
    age: 28,
    gender: "M",
    ageGroup: "M25-29",
    category: "Half Marathon",
    netTime: "1:24:58",
    pace: "6:29/mi",
    bq: false,
    year: 2024
  },
  {
    place: 4,
    placeLabel: "1F",
    bib: 355,
    name: "Megan Foster",
    city: "Nampa",
    state: "ID",
    age: 27,
    gender: "F",
    ageGroup: "F25-29",
    category: "Half Marathon",
    netTime: "1:29:03",
    pace: "6:48/mi",
    bq: false,
    year: 2024
  },
  {
    place: 5,
    placeLabel: "5",
    bib: 372,
    name: "Brittany Cox",
    city: "Meridian",
    state: "ID",
    age: 31,
    gender: "F",
    ageGroup: "F30-34",
    category: "Half Marathon",
    netTime: "1:33:47",
    pace: "7:10/mi",
    bq: false,
    year: 2024
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 501,
    name: "Kevin Walsh",
    city: "Idaho Falls",
    state: "ID",
    age: 22,
    gender: "M",
    ageGroup: "M18-24",
    category: "10K",
    netTime: "34:12",
    pace: "5:31/mi",
    bq: false,
    year: 2024
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 514,
    name: "Emma Sullivan",
    city: "Caldwell",
    state: "ID",
    age: 26,
    gender: "F",
    ageGroup: "F25-29",
    category: "10K",
    netTime: "37:44",
    pace: "6:05/mi",
    bq: false,
    year: 2024
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 601,
    name: "Wyatt Jensen",
    city: "Malad City",
    state: "ID",
    age: 19,
    gender: "M",
    ageGroup: "M18-24",
    category: "5K",
    netTime: "16:22",
    pace: "5:17/mi",
    bq: false,
    year: 2024
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 618,
    name: "Olivia Stone",
    city: "Preston",
    state: "ID",
    age: 23,
    gender: "F",
    ageGroup: "F18-24",
    category: "5K",
    netTime: "18:55",
    pace: "6:06/mi",
    bq: false,
    year: 2024
  }
];
const AGE_GROUPS = [
  "M18-24",
  "M25-29",
  "M30-34",
  "M35-39",
  "M40-44",
  "M45-49",
  "M50-54",
  "M55-59",
  "M60-64",
  "M65+",
  "F18-24",
  "F25-29",
  "F30-34",
  "F35-39",
  "F40-44",
  "F45-49",
  "F50-54",
  "F55-59",
  "F60-64",
  "F65+"
];
const PODIUM_DATA = {
  marathonM: [
    {
      place: 1,
      name: "James Hartwell",
      time: "2:47:22",
      city: "Boise, ID",
      bq: true
    },
    {
      place: 2,
      name: "Michael Chen",
      time: "2:51:08",
      city: "Salt Lake City, UT",
      bq: true
    },
    {
      place: 3,
      name: "Robert Thompson",
      time: "2:54:16",
      city: "Portland, OR",
      bq: true
    }
  ],
  marathonF: [
    {
      place: 1,
      name: "Amanda Rodriguez",
      time: "3:12:44",
      city: "Pocatello, ID",
      bq: true
    },
    {
      place: 2,
      name: "Sarah Williams",
      time: "3:18:55",
      city: "Provo, UT",
      bq: true
    },
    {
      place: 3,
      name: "Lauren Park",
      time: "3:28:12",
      city: "Denver, CO",
      bq: false
    }
  ],
  halfM: [
    {
      place: 1,
      name: "Tyler Brooks",
      time: "1:18:44",
      city: "Logan, UT",
      bq: false
    },
    {
      place: 2,
      name: "Ryan McKay",
      time: "1:22:11",
      city: "Twin Falls, ID",
      bq: false
    },
    {
      place: 3,
      name: "Jordan Price",
      time: "1:24:58",
      city: "Ogden, UT",
      bq: false
    }
  ],
  halfF: [
    {
      place: 1,
      name: "Megan Foster",
      time: "1:29:03",
      city: "Nampa, ID",
      bq: false
    },
    {
      place: 2,
      name: "Brittany Cox",
      time: "1:33:47",
      city: "Meridian, ID",
      bq: false
    },
    {
      place: 3,
      name: "Nina Castillo",
      time: "1:37:12",
      city: "Provo, UT",
      bq: false
    }
  ]
};
const podiumStyle = (place) => {
  if (place === 1)
    return {
      icon: Trophy,
      color: "text-[#E8A835]",
      bg: "bg-[#E8A835]/10 border-[#E8A835]/40",
      label: "1st"
    };
  if (place === 2)
    return {
      icon: Medal,
      color: "text-slate-400",
      bg: "bg-slate-400/10 border-slate-400/30",
      label: "2nd"
    };
  return {
    icon: Medal,
    color: "text-amber-700",
    bg: "bg-amber-700/10 border-amber-700/30",
    label: "3rd"
  };
};
function Results() {
  const [selectedYear, setSelectedYear] = reactExports.useState("2024");
  const [search, setSearch] = reactExports.useState("");
  const [distanceFilter, setDistanceFilter] = reactExports.useState("all");
  const [ageFilter, setAgeFilter] = reactExports.useState("all");
  const [genderFilter, setGenderFilter] = reactExports.useState("all");
  const [sortKey, setSortKey] = reactExports.useState("place");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const [bibSearch, setBibSearch] = reactExports.useState("");
  const [certBib, setCertBib] = reactExports.useState("");
  const [certShown, setCertShown] = reactExports.useState(false);
  const yearResults = ALL_RESULTS.filter(
    (r) => r.year === Number(selectedYear)
  );
  const filtered = yearResults.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.name.toLowerCase().includes(q) || String(r.bib).includes(q);
    const matchDist = distanceFilter === "all" || r.category.toLowerCase().replace(" ", "-") === distanceFilter;
    const matchAge = ageFilter === "all" || r.ageGroup === ageFilter;
    const matchGender = genderFilter === "all" || r.gender === genderFilter;
    return matchSearch && matchDist && matchAge && matchGender;
  });
  const sorted = [...filtered].sort((a, b) => {
    let av = a[sortKey === "name" ? "name" : sortKey === "bib" ? "bib" : sortKey === "netTime" ? "netTime" : sortKey === "pace" ? "pace" : "place"];
    let bv = b[sortKey === "name" ? "name" : sortKey === "bib" ? "bib" : sortKey === "netTime" ? "netTime" : sortKey === "pace" ? "pace" : "place"];
    if (typeof av === "string" && typeof bv === "string") {
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    }
    return sortDir === "asc" ? av - bv : bv - av;
  });
  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }
  function SortIcon({ k }) {
    if (sortKey !== k) return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3 opacity-30" });
    return sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" });
  }
  function resetFilters() {
    setSearch("");
    setDistanceFilter("all");
    setAgeFilter("all");
    setGenderFilter("all");
  }
  const certRunner = yearResults.find((r) => String(r.bib) === certBib);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "h-64 bg-gradient-to-r from-[#0A1628] to-[#1A2F1A] flex flex-col justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center gap-2 text-sm text-muted-foreground mb-4",
          "aria-label": "Breadcrumb",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-[#E8A835] transition-colors", children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-40", children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "Results" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold text-white tracking-tight", children: "Race Results" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-lg", children: "Official timing results for all Malad Valley Marathon events" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] border-b border-[#1E3A5F]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: selectedYear, onValueChange: setSelectedYear, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      TabsList,
      {
        className: "bg-[#0D1F3C] border border-[#1E3A5F]",
        "data-ocid": "results.year.tab",
        children: ["2024", "2023", "2022", "2021"].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsTrigger,
          {
            value: y,
            className: "data-[state=active]:bg-[#E8A835] data-[state=active]:text-[#0A1628] data-[state=active]:font-bold",
            "data-ocid": `results.year.${y}`,
            children: y
          },
          y
        ))
      }
    ) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search runner name or bib #...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9",
            "data-ocid": "results.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: distanceFilter, onValueChange: setDistanceFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-44",
            "data-ocid": "results.distance.select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Distances" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Distances" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "marathon", children: "Marathon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "half-marathon", children: "Half Marathon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "10k", children: "10K" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "5k", children: "5K" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: ageFilter, onValueChange: setAgeFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "results.age.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Ages" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Ages" }),
          AGE_GROUPS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: g, children: g }, g))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: genderFilter, onValueChange: setGenderFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-28", "data-ocid": "results.gender.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "M", children: "Male" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "F", children: "Female" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: resetFilters,
          className: "border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]",
          "data-ocid": "results.reset_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 mr-1" }),
            " Reset"
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-6xl mx-auto px-6 py-10",
        "data-ocid": "results.table.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
              "Showing ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: sorted.length }),
              " ",
              "result",
              sorted.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-[#E8A835]/10 text-[#E8A835] border border-[#E8A835]/30", children: [
              selectedYear,
              " Season"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto rounded-xl border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-[#0A1628] text-muted-foreground uppercase text-xs tracking-wider", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("place"),
                    className: "flex items-center gap-1 hover:text-[#E8A835] transition-colors",
                    children: [
                      "Place ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { k: "place" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("bib"),
                    className: "flex items-center gap-1 hover:text-[#E8A835] transition-colors",
                    children: [
                      "Bib ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { k: "bib" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("name"),
                    className: "flex items-center gap-1 hover:text-[#E8A835] transition-colors",
                    children: [
                      "Name ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { k: "name" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left hidden md:table-cell", children: "City/State" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center hidden sm:table-cell", children: "Age" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center hidden sm:table-cell", children: "Gender" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left hidden lg:table-cell", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("netTime"),
                    className: "flex items-center gap-1 ml-auto hover:text-[#E8A835] transition-colors",
                    children: [
                      "Net Time ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { k: "netTime" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("pace"),
                    className: "flex items-center gap-1 ml-auto hover:text-[#E8A835] transition-colors",
                    children: [
                      "Pace ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { k: "pace" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center", children: "BQ?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center hidden md:table-cell", children: "Actions" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.tr,
                {
                  initial: { opacity: 0, x: -8 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.2, delay: idx * 0.03 },
                  className: `border-t border-border transition-colors hover:bg-muted/40 ${r.bq ? "bg-[#E8A835]/5" : ""}`,
                  "data-ocid": `results.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-bold text-[#E8A835]", children: r.placeLabel }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-muted-foreground", children: [
                      "#",
                      r.bib
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: r.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: [
                      r.city,
                      ", ",
                      r.state
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground hidden sm:table-cell", children: r.age }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground hidden sm:table-cell", children: r.gender }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: r.category }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono font-semibold", children: r.netTime }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-muted-foreground hidden sm:table-cell", children: r.pace }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: r.bq && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-[#E8A835] text-[#0A1628] font-bold text-xs px-2", children: "BQ ✓" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 justify-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "text-xs h-7 px-2",
                          onClick: () => ue.info(
                            "Certificate feature available after race day"
                          ),
                          "data-ocid": `results.certificate_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3 mr-1" }),
                            " Cert"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "text-xs h-7 px-2",
                          onClick: () => ue.info(
                            "Race photos will be available after race day"
                          ),
                          "data-ocid": `results.photo_button.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3 mr-1" }),
                            " Photo"
                          ]
                        }
                      )
                    ] }) })
                  ]
                },
                `${r.bib}-${r.year}`
              )) })
            ] }),
            sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center py-16 text-muted-foreground",
                "data-ocid": "results.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-medium", children: "No results found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Try adjusting your filters or search term" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Overall Champions",
          subtitle: "Top finishers by category — 2024 Malad Valley Marathon",
          className: "mb-10"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
        { label: "Marathon — Men", data: PODIUM_DATA.marathonM },
        { label: "Marathon — Women", data: PODIUM_DATA.marathonF },
        { label: "Half Marathon — Men", data: PODIUM_DATA.halfM },
        { label: "Half Marathon — Women", data: PODIUM_DATA.halfF }
      ].map((cat, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border p-6",
          "data-ocid": `results.podium.${ci + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-lg mb-5 text-[#E8A835]", children: cat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: cat.data.map((runner) => {
              const style = podiumStyle(runner.place);
              const Icon = style.icon;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-4 rounded-xl border p-4 ${style.bg}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Icon,
                      {
                        className: `w-6 h-6 flex-shrink-0 ${style.color}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground truncate", children: runner.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: runner.city })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-semibold text-foreground", children: runner.time }),
                      runner.bq && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-1 bg-[#E8A835] text-[#0A1628] text-xs font-bold", children: "BQ ✓" })
                    ] })
                  ]
                },
                runner.place
              );
            }) })
          ]
        },
        `podium-${cat.label}`
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Age Group Results",
          subtitle: "Top finishers in each age bracket",
          className: "mb-8"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Accordion,
        {
          type: "multiple",
          className: "space-y-2",
          "data-ocid": "results.age_groups.accordion",
          children: [
            {
              group: "M18-24",
              runners: [
                { name: "Kevin Walsh", time: "34:12", cat: "10K" },
                { name: "Wyatt Jensen", time: "16:22", cat: "5K" },
                { name: "Tyler Brooks", time: "1:18:44", cat: "Half" }
              ]
            },
            {
              group: "M25-29",
              runners: [
                { name: "Michael Chen", time: "2:51:08", cat: "Marathon" },
                { name: "Jordan Price", time: "1:24:58", cat: "Half" },
                { name: "Ethan Larsen", time: "3:22:47", cat: "Marathon" }
              ]
            },
            {
              group: "M30-34",
              runners: [
                { name: "James Hartwell", time: "2:47:22", cat: "Marathon" },
                { name: "Ryan McKay", time: "1:22:11", cat: "Half" },
                { name: "Daniel Green", time: "3:31:05", cat: "Marathon" }
              ]
            },
            {
              group: "M35-39",
              runners: [
                { name: "Robert Thompson", time: "2:54:16", cat: "Marathon" },
                { name: "Marcus Webb", time: "3:08:44", cat: "Marathon" },
                { name: "Chris Hamlin", time: "1:31:22", cat: "Half" }
              ]
            },
            {
              group: "M40-44",
              runners: [
                { name: "David Nakamura", time: "3:09:11", cat: "Marathon" },
                { name: "Frank Olsen", time: "3:18:45", cat: "Marathon" },
                { name: "Paul Ito", time: "1:28:38", cat: "Half" }
              ]
            },
            {
              group: "F18-24",
              runners: [
                { name: "Olivia Stone", time: "18:55", cat: "5K" },
                { name: "Paige Murray", time: "42:18", cat: "10K" },
                { name: "Cassie Hart", time: "1:38:55", cat: "Half" }
              ]
            },
            {
              group: "F25-29",
              runners: [
                { name: "Sarah Williams", time: "3:18:55", cat: "Marathon" },
                { name: "Megan Foster", time: "1:29:03", cat: "Half" },
                { name: "Emma Sullivan", time: "37:44", cat: "10K" }
              ]
            },
            {
              group: "F30-34",
              runners: [
                {
                  name: "Amanda Rodriguez",
                  time: "3:12:44",
                  cat: "Marathon"
                },
                { name: "Brittany Cox", time: "1:33:47", cat: "Half" },
                { name: "Tasha Reyes", time: "3:42:15", cat: "Marathon" }
              ]
            }
          ].map((ag, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            AccordionItem,
            {
              value: ag.group,
              className: "border border-border rounded-xl px-4",
              "data-ocid": `results.age_group.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AccordionTrigger, { className: "text-sm font-semibold hover:text-[#E8A835] hover:no-underline", children: [
                  "Age Group: ",
                  ag.group
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 pb-2", children: ag.runners.map((r, ri) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 bg-muted/40 rounded-lg p-3",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#E8A835] font-bold text-sm w-5", children: [
                        ri + 1,
                        "."
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: r.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
                          r.cat,
                          " · ",
                          r.time
                        ] })
                      ] })
                    ]
                  },
                  `runner-${r.name}-${r.time}`
                )) }) })
              ]
            },
            ag.group
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#0A1628] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-400 animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400 text-sm font-medium", children: "Race Day Timing System" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white mb-4", children: "Live Race Day Timing" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-lg mb-6", children: [
            "Real-time results will be available on race day via",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] font-semibold", children: "Ipico Live Timing" }),
            ". Results are updated every 30 seconds at each timing mat."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://ipicolive.com",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "results.timing.link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 mr-2" }),
                " Ipico Live Timing"
              ] })
            }
          )
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Finish Line Photos",
          subtitle: "Search for your finish line photos by bib number",
          className: "mb-8"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mb-8 max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Enter bib number...",
              value: bibSearch,
              onChange: (e) => setBibSearch(e.target.value),
              className: "pl-9",
              "data-ocid": "results.photos.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            className: "bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90",
            onClick: () => ue.info("Photo search will be available after race day"),
            "data-ocid": "results.photos.search_button",
            children: "Search"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6",
          "data-ocid": "results.photos.list",
          children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.96 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { duration: 0.3, delay: n * 0.06 },
              "data-ocid": `results.photo.item.${n}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlaceholderImage,
                {
                  label: `Finish Photo ${n}`,
                  className: "w-full rounded-xl",
                  minHeight: "180px"
                }
              )
            },
            n
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center", children: "Full photo gallery will be available within 48 hours of race day." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Download Your Finisher Certificate",
          subtitle: "Enter your bib number to generate a personalized certificate",
          centered: true,
          className: "mb-8"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 max-w-md mx-auto mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Enter your bib number...",
            value: certBib,
            onChange: (e) => {
              setCertBib(e.target.value);
              setCertShown(false);
            },
            "data-ocid": "results.cert.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            className: "bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90 whitespace-nowrap",
            onClick: () => {
              if (certBib) setCertShown(true);
            },
            "data-ocid": "results.cert.generate_button",
            children: "Generate"
          }
        )
      ] }),
      certShown && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          className: "bg-[#0A1628] border-2 border-[#E8A835]/60 rounded-2xl p-10 text-center",
          style: { boxShadow: "0 0 40px rgba(232,168,53,0.15)" },
          "data-ocid": "results.cert.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-1 bg-[#E8A835] rounded mx-auto mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs tracking-[0.3em] uppercase mb-2", children: "Certificate of Completion" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-black text-white mb-1", children: certRunner ? certRunner.name : `Bib #${certBib}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-lg font-semibold mb-6", children: "Official Finisher" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-white", children: certRunner ? certRunner.netTime : "--:--" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Finish Time" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-white", children: certRunner ? certRunner.category : "Marathon" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Race" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-white", children: "2024" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Year" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-white mb-1", children: "Malad Valley Marathon" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Malad City, Idaho · June 14, 2025" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 border-t border-[#E8A835]/20 pt-6 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-0.5 bg-muted-foreground/30 mb-1 mx-auto" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Race Director" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-0.5 bg-muted-foreground/30 mb-1 mx-auto" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Official Timer" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "mt-6 border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]",
                onClick: () => window.print(),
                "data-ocid": "results.cert.print_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "w-4 h-4 mr-2" }),
                  " Print / Download"
                ]
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Results as default
};
