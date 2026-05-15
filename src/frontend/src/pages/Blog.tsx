import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type Post = {
  id: number;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  featured: boolean;
};

const mockPosts: Post[] = [
  {
    id: 1,
    slug: "training-for-your-first-bq",
    category: "Training Tips",
    title: "How to Train for a Boston Qualifier: A 16-Week Plan",
    excerpt:
      "Boston qualification is the dream of many marathon runners. Here's a practical guide to structuring your training for success.",
    date: "January 15, 2025",
    readTime: "8 min",
    author: "Coach Mike Torres",
    featured: true,
  },
  {
    id: 2,
    slug: "course-updates-2025",
    category: "Course Updates",
    title: "2025 Course Announcement: New Aid Station at Mile 6",
    excerpt:
      "We've upgraded our aid station network for 2025, adding a new fully-stocked station at mile 6.",
    date: "January 8, 2025",
    readTime: "3 min",
    author: "Race Director",
    featured: false,
  },
  {
    id: 3,
    slug: "meet-malad-city",
    category: "Local Stories",
    title: "Meet Malad City: Idaho's Best Kept Marathon Secret",
    excerpt:
      "Nestled between the Bear River Range and rolling high desert, Malad City is the kind of place that gets under your skin.",
    date: "December 20, 2024",
    readTime: "5 min",
    author: "Sarah Johnson",
    featured: false,
  },
  {
    id: 4,
    slug: "runner-spotlight-james-hartwell",
    category: "Runner Spotlights",
    title: "Runner Spotlight: James Hartwell's Journey to 2:47",
    excerpt:
      "James didn't set out to run a 2:47 marathon. He set out to stop being sedentary. Six years later, he won the Malad Valley Marathon.",
    date: "December 12, 2024",
    readTime: "6 min",
    author: "Staff Writer",
    featured: false,
  },
  {
    id: 5,
    slug: "race-week-checklist",
    category: "Training Tips",
    title: "The Ultimate Race Week Checklist for Marathon Day",
    excerpt:
      "Race week is finally here. You've put in the miles. Now it's about smart recovery, fueling, and preparation.",
    date: "November 30, 2024",
    readTime: "7 min",
    author: "Coach Mike Torres",
    featured: false,
  },
  {
    id: 6,
    slug: "2025-registration-open",
    category: "Race Announcements",
    title: "2025 Registration Now Open — Early Bird Ends March 1",
    excerpt:
      "Secure your spot at Idaho's premier Boston-qualifying marathon. Early bird pricing is available through March 1st.",
    date: "November 1, 2024",
    readTime: "2 min",
    author: "Race Director",
    featured: false,
  },
];

const CATEGORIES = [
  "All",
  "Training Tips",
  "Course Updates",
  "Race Announcements",
  "Local Stories",
  "Runner Spotlights",
];

const CATEGORY_COLORS: Record<string, string> = {
  "Training Tips": "bg-emerald-900/60 text-emerald-300 border-emerald-700/50",
  "Course Updates": "bg-blue-900/60 text-blue-300 border-blue-700/50",
  "Race Announcements": "bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/40",
  "Local Stories": "bg-purple-900/60 text-purple-300 border-purple-700/50",
  "Runner Spotlights": "bg-rose-900/60 text-rose-300 border-rose-700/50",
};

function CategoryBadge({ category }: { category: string }) {
  const cls =
    CATEGORY_COLORS[category] ?? "bg-muted text-muted-foreground border-border";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide ${cls}`}
    >
      {category}
    </span>
  );
}

function MetaRow({
  author,
  date,
  readTime,
}: {
  author: string;
  date: string;
  readTime: string;
}) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
      <span className="font-medium text-foreground/80">{author}</span>
      <span className="text-border">·</span>
      <span>{date}</span>
      <span className="text-border">·</span>
      <span>{readTime} read</span>
    </div>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");

  const featuredPost = mockPosts.find((p) => p.featured);
  const gridPosts = mockPosts.filter((p) => {
    if (p.featured) return false;
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("You're subscribed! Race updates coming your way.");
    setEmail("");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ── */}
      <section
        className="relative h-64 flex items-end pb-10 px-6 overflow-hidden"
        data-ocid="blog.hero.section"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0A1628 0%, #1a2d4a 50%, #0f2236 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(232,168,53,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,53,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <nav
            className="flex items-center gap-2 text-sm text-muted-foreground mb-3"
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-[#E8A835] transition-colors"
              data-ocid="blog.breadcrumb.home"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Blog</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            News &amp; Training Hub
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-muted-foreground text-lg"
          >
            Training advice, course updates, race announcements, and runner
            stories.
          </motion.p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-14">
        {/* ── Featured Post ── */}
        {featuredPost && activeCategory === "All" && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            data-ocid="blog.featured.section"
          >
            <SectionHeader title="Featured" goldAccent className="mb-6" />
            <Link
              to="/blog/$slug"
              params={{ slug: featuredPost.slug }}
              data-ocid="blog.featured.card"
              className="group block bg-card border border-border rounded-2xl overflow-hidden hover:border-[#E8A835]/60 transition-all duration-300 elevation-card"
            >
              <div className="grid md:grid-cols-2">
                <PlaceholderImage
                  label="Featured Story — Race Day, Malad Valley"
                  className="h-64 md:h-full rounded-none"
                  minHeight="256px"
                />
                <div className="p-8 flex flex-col justify-center gap-4">
                  <CategoryBadge category={featuredPost.category} />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-[#E8A835] transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <MetaRow
                    author={featuredPost.author}
                    date={featuredPost.date}
                    readTime={featuredPost.readTime}
                  />
                  <span className="inline-flex items-center gap-1 text-[#E8A835] font-semibold text-sm mt-1 group-hover:gap-2 transition-all">
                    Read Full Article →
                  </span>
                </div>
              </div>
            </Link>
          </motion.section>
        )}

        {/* ── Category Filter ── */}
        <section data-ocid="blog.filter.section">
          <fieldset
            className="flex flex-wrap gap-2"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-ocid={`blog.filter.${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#E8A835] text-[#0A1628] border-[#E8A835] shadow-md"
                    : "bg-card text-muted-foreground border-border hover:border-[#E8A835]/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </fieldset>
        </section>

        {/* ── Blog Grid ── */}
        <section data-ocid="blog.grid.section">
          {gridPosts.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="blog.grid.empty_state"
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                className="mb-4 opacity-30"
                aria-hidden="true"
              >
                <path
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-xl font-semibold text-foreground">
                No posts in this category yet.
              </p>
              <p className="text-muted-foreground mt-1 text-sm">
                Check back soon — more stories are on the way.
              </p>
            </div>
          ) : (
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridPosts.map((post, i) => (
                <motion.li
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  data-ocid={`blog.grid.item.${i + 1}`}
                >
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-[#E8A835]/50 hover:shadow-lg transition-all duration-300"
                    data-ocid={`blog.grid.card.${i + 1}`}
                  >
                    <PlaceholderImage
                      label={post.category}
                      className="h-48 rounded-none"
                      minHeight="192px"
                    />
                    <div className="p-5 flex flex-col flex-1 gap-3">
                      <CategoryBadge category={post.category} />
                      <h3 className="font-bold text-foreground leading-snug line-clamp-2 group-hover:text-[#E8A835] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                      <div className="pt-1 border-t border-border">
                        <MetaRow
                          author={post.author}
                          date={post.date}
                          readTime={post.readTime}
                        />
                      </div>
                      <span className="text-[#E8A835] text-sm font-semibold inline-flex items-center gap-1 transition-all group-hover:gap-2">
                        Read More →
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}
        </section>

        {/* ── Newsletter ── */}
        <section
          className="-mx-6 px-6 py-14 rounded-2xl"
          style={{ background: "#0A1628" }}
          data-ocid="blog.newsletter.section"
        >
          <div className="max-w-xl mx-auto text-center">
            <SectionHeader
              title="Stay in the Loop"
              subtitle="Get race updates, training tips, and course news delivered to your inbox."
              centered
              goldAccent
              className="mb-8 [&_h2]:text-[#E8A835]"
            />
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3"
              data-ocid="blog.newsletter.form"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E8A835]/60"
                data-ocid="blog.newsletter.input"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#f5c96a] transition-colors whitespace-nowrap"
                data-ocid="blog.newsletter.submit_button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
