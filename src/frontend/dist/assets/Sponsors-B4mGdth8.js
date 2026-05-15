import { c as createLucideIcon, a as reactExports, j as jsxRuntimeExports, m as motion, C as Calendar, B as Button } from "./index-BNvozG0_.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
import { I as Input } from "./input-BPp4gtdX.js";
import { L as Label } from "./label-DmzS2BW-.js";
import { S as Select, b as SelectTrigger, c as SelectValue, d as SelectContent, e as SelectItem } from "./select-Ct1_SK4R.js";
import { T as Textarea } from "./textarea-B00w9hZV.js";
import { U as Users } from "./users-5tEv53gM.js";
import { E as Eye } from "./eye-Dqv8Y0vh.js";
import { C as Check } from "./check-t6bBHTHg.js";
import { D as Download } from "./download-CI2A6bVA.js";
import { C as CircleCheck } from "./circle-check-CnKVpppp.js";
import "./index-COYkks49.js";
import "./chevron-down-qXndRDZV.js";
import "./chevron-up-B-W2bFNH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode);
const audienceStats = [
  { value: "500+", label: "Race Participants", icon: Users },
  { value: "2,000+", label: "Spectators & Supporters", icon: Eye },
  { value: "15,000+", label: "Digital Reach", icon: Wifi },
  { value: "3 Days", label: "of Exposure (Fri–Sun)", icon: Calendar }
];
const tiers = [
  {
    name: "Title Sponsor",
    price: "$10,000",
    highlight: true,
    tagline: 'Naming rights — "Your Brand + Malad Valley Marathon"',
    color: "from-[#E8A835]/20 to-[#E8A835]/5",
    borderColor: "border-[#E8A835]/60",
    badgeColor: "bg-[#E8A835] text-[#0A1628]",
    badge: "Premium",
    benefits: [
      "Primary banner, finisher medals, timing bibs, website header",
      "20×20 ft prime finish-line booth",
      "Opening ceremony + PA announcements + live stream lower-third",
      "Primary logo on all emails (15,000+ subscribers)",
      "Dedicated social media posts",
      "10 complimentary race entries",
      "Private VIP area with catering"
    ]
  },
  {
    name: "Gold Sponsor",
    price: "$5,000",
    highlight: false,
    tagline: "Premium brand visibility throughout race weekend",
    color: "from-yellow-900/20 to-yellow-900/5",
    borderColor: "border-yellow-700/40",
    badgeColor: "bg-yellow-700/60 text-yellow-100",
    badge: "Gold",
    benefits: [
      "Logo on all print materials, race shirts (left chest), sponsors page",
      "10×10 ft finish-line booth",
      "PA announcements during race",
      "Logo in race emails + dedicated social post",
      "5 complimentary race entries"
    ]
  },
  {
    name: "Silver Sponsor",
    price: "$2,500",
    highlight: false,
    tagline: "Broad visibility across the course and digital channels",
    color: "from-slate-700/20 to-slate-700/5",
    borderColor: "border-slate-600/40",
    badgeColor: "bg-slate-600/60 text-slate-100",
    badge: "Silver",
    benefits: [
      "Logo on race website, event programs, aid station signage",
      "10×10 ft booth at expo",
      "Program listing",
      "Logo on website sponsors page",
      "2 complimentary race entries"
    ]
  },
  {
    name: "Community Sponsor",
    price: "$500",
    highlight: false,
    tagline: "Perfect for local businesses",
    color: "from-green-900/20 to-green-900/5",
    borderColor: "border-green-800/40",
    badgeColor: "bg-green-800/60 text-green-100",
    badge: "Community",
    benefits: [
      "Logo on race website sponsors page",
      "Event program listing",
      "Volunteer thank-you announcement",
      "1 complimentary race entry"
    ]
  }
];
const benefitsMatrix = [
  {
    benefit: "Named title rights",
    title: true,
    gold: false,
    silver: false,
    community: false
  },
  {
    benefit: "Finisher medal logo",
    title: true,
    gold: false,
    silver: false,
    community: false
  },
  {
    benefit: "Timing bib logo",
    title: true,
    gold: false,
    silver: false,
    community: false
  },
  {
    benefit: "Race shirt logo",
    title: true,
    gold: true,
    silver: false,
    community: false
  },
  {
    benefit: "Finish line booth",
    title: "20×20",
    gold: "10×10",
    silver: "10×10",
    community: false
  },
  {
    benefit: "PA announcements",
    title: true,
    gold: true,
    silver: false,
    community: false
  },
  {
    benefit: "Live stream lower-third",
    title: true,
    gold: false,
    silver: false,
    community: false
  },
  {
    benefit: "Email logo inclusion",
    title: true,
    gold: true,
    silver: true,
    community: true
  },
  {
    benefit: "Social media post",
    title: true,
    gold: true,
    silver: false,
    community: false
  },
  {
    benefit: "VIP area access",
    title: true,
    gold: false,
    silver: false,
    community: false
  },
  {
    benefit: "Comp race entries",
    title: "10",
    gold: "5",
    silver: "2",
    community: "1"
  }
];
const demographics = [
  { label: "Male / Female Split", value: "68% / 32%" },
  { label: "Average Participant Age", value: "38 years" },
  { label: "Average Household Income", value: "$85,000+" },
  { label: "Primary Markets", value: "Utah 45% · Idaho 30% · Other West 25%" },
  { label: "Travel >50 Miles to Race", value: "78%" },
  { label: "BQ-Focused Athletes", value: "52%" }
];
const barData = [
  { label: "Utah", value: 45, color: "#E8A835" },
  { label: "Idaho", value: 30, color: "#2D6A4A" },
  { label: "Other West", value: 25, color: "#1E40AF" }
];
const genderData = [
  { label: "Male", value: 68, color: "#E8A835" },
  { label: "Female", value: 32, color: "#2D6A4A" }
];
const levelOptions = [
  "Title Sponsor ($10,000)",
  "Gold Sponsor ($5,000)",
  "Silver Sponsor ($2,500)",
  "Community Sponsor ($500)",
  "Other / Custom"
];
function MatrixCell({ value }) {
  if (value === false)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-lg", children: "—" });
  if (value === true)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-[#E8A835] mx-auto" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-xs font-semibold", children: value });
}
function Sponsors() {
  const [form, setForm] = reactExports.useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    level: "",
    message: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.company.trim()) e.company = "Company is required";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      e.email = "Valid email required";
    if (!form.level) e.level = "Please select a sponsorship level";
    return e;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };
  const field = (key) => ({
    value: form[key],
    onChange: (e) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((err) => ({ ...err, [key]: void 0 }));
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-64 flex items-center justify-center overflow-hidden bg-[#0A1628]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D2040] to-[#1A3A2A] opacity-90" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            backgroundImage: "radial-gradient(circle at 70% 50%, rgba(232,168,53,0.14) 0%, transparent 60%), radial-gradient(circle at 20% 40%, rgba(26,58,42,0.3) 0%, transparent 60%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "relative z-10 text-center px-4",
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-sm font-semibold tracking-widest uppercase mb-3", children: "Partner With Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl md:text-6xl font-bold text-white tracking-tight", children: "Become a Sponsor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-lg mt-3 max-w-xl mx-auto", children: "Partner with Idaho's fastest-growing marathon and reach serious endurance athletes." })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: audienceStats.map((stat, i) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-[#E8A835]/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-[#E8A835]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl md:text-4xl font-bold text-[#E8A835] mb-1", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground text-xs uppercase tracking-wide leading-snug", children: stat.label })
          ]
        },
        stat.label
      );
    }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "mb-12",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Sponsorship Packages",
              subtitle: "Four tiers to fit every budget and visibility goal.",
              centered: true
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 xl:grid-cols-4 gap-6", children: tiers.map((tier, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": `sponsors.tier.item.${i + 1}`,
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.55 },
          className: `relative bg-gradient-to-br ${tier.color} border ${tier.borderColor} rounded-2xl p-6 flex flex-col ${tier.highlight ? "shadow-[0_0_40px_rgba(232,168,53,0.18)] ring-1 ring-[#E8A835]/30" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-bold px-2.5 py-1 rounded-full ${tier.badgeColor}`,
                  children: tier.badge
                }
              ),
              tier.highlight && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#E8A835] font-semibold", children: "Best Value" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground mb-1", children: tier.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold text-[#E8A835] mb-2", children: tier.price }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-5 leading-relaxed", children: tier.tagline }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 flex-1", children: tier.benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-start gap-2.5 text-xs text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-[#E8A835] flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
                ]
              },
              b
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "#contact",
                "data-ocid": `sponsors.tier_cta.item.${i + 1}`,
                className: `mt-6 block text-center py-2.5 rounded-lg text-sm font-semibold transition-smooth ${tier.highlight ? "bg-[#E8A835] text-[#0A1628] hover:bg-[#d4952d]" : "border border-[#E8A835]/40 text-[#E8A835] hover:bg-[#E8A835]/10"}`,
                children: "Get Started"
              }
            )
          ]
        },
        tier.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "mb-10",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Benefits at a Glance",
              subtitle: "See exactly what's included in each sponsorship tier.",
              centered: true
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          className: "overflow-x-auto",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "table",
            {
              "data-ocid": "sponsors.benefits_table",
              className: "w-full text-sm border-collapse",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 pr-6 text-muted-foreground font-medium text-xs uppercase tracking-wide", children: "Benefit" }),
                  ["Title", "Gold", "Silver", "Community"].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "text-center py-3 px-4 text-foreground font-bold text-xs uppercase tracking-wide",
                      children: col
                    },
                    col
                  ))
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: benefitsMatrix.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: `border-b border-border/50 transition-smooth hover:bg-muted/20 ${i % 2 === 0 ? "" : "bg-muted/10"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-6 text-sm text-muted-foreground", children: row.benefit }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MatrixCell, { value: row.title }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MatrixCell, { value: row.gold }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MatrixCell, { value: row.silver }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MatrixCell, { value: row.community }) })
                    ]
                  },
                  row.benefit
                )) })
              ]
            }
          )
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "mb-12",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Audience Demographics",
              subtitle: "Reach serious, high-income endurance athletes from across the western United States.",
              centered: true
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "space-y-4",
            children: demographics.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start justify-between gap-4 py-3 border-b border-border/50",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: item.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground text-right", children: item.value })
                ]
              },
              item.label
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "space-y-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-4", children: "Primary Markets" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: barData.map((bar, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bar.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "font-semibold",
                        style: { color: bar.color },
                        children: [
                          bar.value,
                          "%"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "h-full rounded-full",
                      style: { backgroundColor: bar.color },
                      initial: { width: 0 },
                      whileInView: { width: `${bar.value}%` },
                      viewport: { once: true },
                      transition: {
                        duration: 0.8,
                        delay: i * 0.15,
                        ease: "easeOut"
                      }
                    }
                  ) })
                ] }, bar.label)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-4", children: "Gender Split" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: genderData.map((bar, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bar.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "font-semibold",
                        style: { color: bar.color },
                        children: [
                          bar.value,
                          "%"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "h-full rounded-full",
                      style: { backgroundColor: bar.color },
                      initial: { width: 0 },
                      whileInView: { width: `${bar.value}%` },
                      viewport: { once: true },
                      transition: {
                        duration: 0.8,
                        delay: i * 0.15,
                        ease: "easeOut"
                      }
                    }
                  ) })
                ] }, bar.label)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-xl p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold text-[#E8A835] mb-1", children: "52%" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground font-medium", children: "BQ-Focused Athletes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: "Serious athletes with higher training budgets and disposable income" })
              ] })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "bg-[#0A1628] py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-1 bg-[#E8A835] rounded mb-4 mx-auto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white tracking-tight", children: "Ready to Partner With Us?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-base mt-2", children: "2025 sponsorship opportunities are limited. Secure your position today." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "sponsors.download_prospectus.button",
                className: "inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#E8A835] text-[#0A1628] font-bold text-sm hover:bg-[#d4952d] transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                  "Download Sponsor Prospectus (PDF)"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:sponsorships@maladvalleymarathon.com",
                "data-ocid": "sponsors.email.link",
                className: "text-[#E8A835] text-sm font-medium hover:underline",
                children: "sponsorships@maladvalleymarathon.com"
              }
            )
          ]
        }
      ),
      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": "sponsors.success_state",
          initial: { opacity: 0, scale: 0.96 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.4 },
          className: "bg-white/5 border border-[#E8A835]/30 rounded-2xl p-10 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-[#E8A835]/15 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-[#E8A835]" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-white mb-2", children: "Message Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-sm", children: [
              "We'll be in touch with you at",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: form.email }),
              " within 2 business days."
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.form,
        {
          "data-ocid": "sponsors.contact_form",
          onSubmit: handleSubmit,
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.15 },
          className: "bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "name", className: "text-white/80", children: [
                  "Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    "data-ocid": "sponsors.name.input",
                    placeholder: "Alex Johnson",
                    className: "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60",
                    ...field("name")
                  }
                ),
                errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "sponsors.name.field_error",
                    className: "text-red-400 text-xs",
                    children: errors.name
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "company", className: "text-white/80", children: [
                  "Company ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "company",
                    "data-ocid": "sponsors.company.input",
                    placeholder: "Acme Corp",
                    className: "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60",
                    ...field("company")
                  }
                ),
                errors.company && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "sponsors.company.field_error",
                    className: "text-red-400 text-xs",
                    children: errors.company
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "s-email", className: "text-white/80", children: [
                  "Email ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "s-email",
                    type: "email",
                    "data-ocid": "sponsors.email.input",
                    placeholder: "alex@company.com",
                    className: "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60",
                    ...field("email")
                  }
                ),
                errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "sponsors.email.field_error",
                    className: "text-red-400 text-xs",
                    children: errors.email
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-phone", className: "text-white/80", children: "Phone" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "s-phone",
                    type: "tel",
                    "data-ocid": "sponsors.phone.input",
                    placeholder: "(208) 555-0100",
                    className: "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60",
                    ...field("phone")
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-white/80", children: [
                "Sponsorship Level Interest",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835]", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.level,
                  onValueChange: (v) => {
                    setForm((f) => ({ ...f, level: v }));
                    if (errors.level)
                      setErrors((e) => ({ ...e, level: void 0 }));
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        "data-ocid": "sponsors.level.select",
                        className: "bg-white/10 border-white/20 text-white",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a tier..." })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: levelOptions.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: l, children: l }, l)) })
                  ]
                }
              ),
              errors.level && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "sponsors.level.field_error",
                  className: "text-red-400 text-xs",
                  children: errors.level
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-message", className: "text-white/80", children: "Message" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "s-message",
                  "data-ocid": "sponsors.message.textarea",
                  placeholder: "Tell us about your organization and goals for this sponsorship...",
                  rows: 4,
                  className: "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60 resize-none",
                  ...field("message")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                "data-ocid": "sponsors.submit_button",
                className: "w-full bg-[#E8A835] hover:bg-[#d4952d] text-[#0A1628] font-bold py-3 text-base transition-smooth",
                children: "Send Sponsorship Inquiry"
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Sponsors as default
};
