import { a as reactExports, j as jsxRuntimeExports, L as Link, m as motion, o as ue } from "./index-BNvozG0_.js";
import { P as PlaceholderImage } from "./PlaceholderImage-BCdVWVtx.js";
import { S as SectionHeader } from "./SectionHeader-BLcB6a6I.js";
const mockPosts = [
  {
    id: 1,
    slug: "training-for-your-first-bq",
    category: "Training Tips",
    title: "How to Train for a Boston Qualifier: A 16-Week Plan",
    excerpt: "Boston qualification is the dream of many marathon runners. Here's a practical guide to structuring your training for success.",
    date: "January 15, 2025",
    readTime: "8 min",
    author: "Coach Mike Torres",
    featured: true
  },
  {
    id: 2,
    slug: "course-updates-2025",
    category: "Course Updates",
    title: "2025 Course Announcement: New Aid Station at Mile 6",
    excerpt: "We've upgraded our aid station network for 2025, adding a new fully-stocked station at mile 6.",
    date: "January 8, 2025",
    readTime: "3 min",
    author: "Race Director",
    featured: false
  },
  {
    id: 3,
    slug: "meet-malad-city",
    category: "Local Stories",
    title: "Meet Malad City: Idaho's Best Kept Marathon Secret",
    excerpt: "Nestled between the Bear River Range and rolling high desert, Malad City is the kind of place that gets under your skin.",
    date: "December 20, 2024",
    readTime: "5 min",
    author: "Sarah Johnson",
    featured: false
  },
  {
    id: 4,
    slug: "runner-spotlight-james-hartwell",
    category: "Runner Spotlights",
    title: "Runner Spotlight: James Hartwell's Journey to 2:47",
    excerpt: "James didn't set out to run a 2:47 marathon. He set out to stop being sedentary. Six years later, he won the Malad Valley Marathon.",
    date: "December 12, 2024",
    readTime: "6 min",
    author: "Staff Writer",
    featured: false
  },
  {
    id: 5,
    slug: "race-week-checklist",
    category: "Training Tips",
    title: "The Ultimate Race Week Checklist for Marathon Day",
    excerpt: "Race week is finally here. You've put in the miles. Now it's about smart recovery, fueling, and preparation.",
    date: "November 30, 2024",
    readTime: "7 min",
    author: "Coach Mike Torres",
    featured: false
  },
  {
    id: 6,
    slug: "2025-registration-open",
    category: "Race Announcements",
    title: "2025 Registration Now Open — Early Bird Ends March 1",
    excerpt: "Secure your spot at Idaho's premier Boston-qualifying marathon. Early bird pricing is available through March 1st.",
    date: "November 1, 2024",
    readTime: "2 min",
    author: "Race Director",
    featured: false
  }
];
const CATEGORIES = [
  "All",
  "Training Tips",
  "Course Updates",
  "Race Announcements",
  "Local Stories",
  "Runner Spotlights"
];
const CATEGORY_COLORS = {
  "Training Tips": "bg-emerald-900/60 text-emerald-300 border-emerald-700/50",
  "Course Updates": "bg-blue-900/60 text-blue-300 border-blue-700/50",
  "Race Announcements": "bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/40",
  "Local Stories": "bg-purple-900/60 text-purple-300 border-purple-700/50",
  "Runner Spotlights": "bg-rose-900/60 text-rose-300 border-rose-700/50"
};
function CategoryBadge({ category }) {
  const cls = CATEGORY_COLORS[category] ?? "bg-muted text-muted-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide ${cls}`,
      children: category
    }
  );
}
function MetaRow({
  author,
  date,
  readTime
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground flex-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground/80", children: author }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: date }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      readTime,
      " read"
    ] })
  ] });
}
function Blog() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [email, setEmail] = reactExports.useState("");
  const featuredPost = mockPosts.find((p) => p.featured);
  const gridPosts = mockPosts.filter((p) => {
    if (p.featured) return false;
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });
  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    ue.success("You're subscribed! Race updates coming your way.");
    setEmail("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative h-64 flex items-end pb-10 px-6 overflow-hidden",
        "data-ocid": "blog.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(135deg, #0A1628 0%, #1a2d4a 50%, #0f2236 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "linear-gradient(rgba(232,168,53,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,53,0.3) 1px, transparent 1px)",
                backgroundSize: "60px 60px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-6xl mx-auto w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "nav",
              {
                className: "flex items-center gap-2 text-sm text-muted-foreground mb-3",
                "aria-label": "Breadcrumb",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/",
                      className: "hover:text-[#E8A835] transition-colors",
                      "data-ocid": "blog.breadcrumb.home",
                      children: "Home"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Blog" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h1,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "text-4xl md:text-5xl font-black text-white tracking-tight",
                children: "News & Training Hub"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.1 },
                className: "mt-2 text-muted-foreground text-lg",
                children: "Training advice, course updates, race announcements, and runner stories."
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6 py-12 space-y-14", children: [
      featuredPost && activeCategory === "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55 },
          "data-ocid": "blog.featured.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Featured", goldAccent: true, className: "mb-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/blog/$slug",
                params: { slug: featuredPost.slug },
                "data-ocid": "blog.featured.card",
                className: "group block bg-card border border-border rounded-2xl overflow-hidden hover:border-[#E8A835]/60 transition-all duration-300 elevation-card",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PlaceholderImage,
                    {
                      label: "Featured Story — Race Day, Malad Valley",
                      className: "h-64 md:h-full rounded-none",
                      minHeight: "256px"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 flex flex-col justify-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: featuredPost.category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground group-hover:text-[#E8A835] transition-colors leading-tight", children: featuredPost.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: featuredPost.excerpt }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      MetaRow,
                      {
                        author: featuredPost.author,
                        date: featuredPost.date,
                        readTime: featuredPost.readTime
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 text-[#E8A835] font-semibold text-sm mt-1 group-hover:gap-2 transition-all", children: "Read Full Article →" })
                  ] })
                ] })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "blog.filter.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "fieldset",
        {
          className: "flex flex-wrap gap-2",
          "aria-label": "Filter by category",
          children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveCategory(cat),
              "data-ocid": `blog.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
              className: `px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${activeCategory === cat ? "bg-[#E8A835] text-[#0A1628] border-[#E8A835] shadow-md" : "bg-card text-muted-foreground border-border hover:border-[#E8A835]/50 hover:text-foreground"}`,
              children: cat
            },
            cat
          ))
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "blog.grid.section", children: gridPosts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-20 text-center",
          "data-ocid": "blog.grid.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "svg",
              {
                width: "48",
                height: "48",
                viewBox: "0 0 24 24",
                fill: "none",
                className: "mb-4 opacity-30",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold text-foreground", children: "No posts in this category yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm", children: "Check back soon — more stories are on the way." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: gridPosts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.li,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.45, delay: i * 0.08 },
          "data-ocid": `blog.grid.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/blog/$slug",
              params: { slug: post.slug },
              className: "group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-[#E8A835]/50 hover:shadow-lg transition-all duration-300",
              "data-ocid": `blog.grid.card.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PlaceholderImage,
                  {
                    label: post.category,
                    className: "h-48 rounded-none",
                    minHeight: "192px"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col flex-1 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: post.category }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground leading-snug line-clamp-2 group-hover:text-[#E8A835] transition-colors", children: post.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-3 leading-relaxed flex-1", children: post.excerpt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MetaRow,
                    {
                      author: post.author,
                      date: post.date,
                      readTime: post.readTime
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E8A835] text-sm font-semibold inline-flex items-center gap-1 transition-all group-hover:gap-2", children: "Read More →" })
                ] })
              ]
            }
          )
        },
        post.id
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "-mx-6 px-6 py-14 rounded-2xl",
          style: { background: "#0A1628" },
          "data-ocid": "blog.newsletter.section",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                title: "Stay in the Loop",
                subtitle: "Get race updates, training tips, and course news delivered to your inbox.",
                centered: true,
                goldAccent: true,
                className: "mb-8 [&_h2]:text-[#E8A835]"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSubscribe,
                className: "flex flex-col sm:flex-row gap-3",
                "data-ocid": "blog.newsletter.form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "email",
                      required: true,
                      value: email,
                      onChange: (e) => setEmail(e.target.value),
                      placeholder: "your@email.com",
                      className: "flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E8A835]/60",
                      "data-ocid": "blog.newsletter.input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      className: "px-6 py-3 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#f5c96a] transition-colors whitespace-nowrap",
                      "data-ocid": "blog.newsletter.submit_button",
                      children: "Subscribe"
                    }
                  )
                ]
              }
            )
          ] })
        }
      )
    ] })
  ] });
}
export {
  Blog as default
};
