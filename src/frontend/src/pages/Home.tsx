import HeroSlideshow from "@/components/HeroSlideshow";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import BadgeBoston from "@/components/ui/BadgeBoston";
import CountdownTimer from "@/components/ui/CountdownTimer";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, Star } from "lucide-react";
import { motion } from "motion/react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

const RACE_DATE = new Date("2025-06-14T07:00:00");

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
  { mile: 26.2, elevation: 4800 },
];

const galleryItems = [
  { label: "Sunrise Over Malad Valley", height: "h-64" },
  { label: "Runners on Mountain Road", height: "h-48" },
  { label: "Idaho Range Vista", height: "h-56" },
  { label: "Aid Station Community", height: "h-48" },
  { label: "Finish Line Celebration", height: "h-64" },
  { label: "Valley at Dawn", height: "h-56" },
];

const testimonials = [
  {
    quote:
      "This course is absolutely stunning and genuinely fast. I PR'd by 8 minutes!",
    name: "Sarah K.",
    location: "Portland, OR",
    time: "3:24:18",
  },
  {
    quote:
      "The small-town atmosphere and volunteer support made this feel like home. BQ'd!",
    name: "Marcus T.",
    location: "Salt Lake City, UT",
    time: "2:58:45",
  },
  {
    quote:
      "Hidden gem of a race. Malad Valley is breathtaking from start to finish.",
    name: "Jennifer M.",
    location: "Boise, ID",
    time: "3:41:07",
  },
];

const raceCategories = [
  {
    name: "Marathon",
    distance: "26.2 miles",
    earlyBird: "$125",
    regular: "$145",
    startTime: "7:00 AM",
    featured: true,
  },
  {
    name: "Half Marathon",
    distance: "13.1 miles",
    earlyBird: "$85",
    regular: "$100",
    startTime: "7:30 AM",
    featured: false,
  },
  {
    name: "10K",
    distance: "6.2 miles",
    earlyBird: "$55",
    regular: "$65",
    startTime: "8:00 AM",
    featured: false,
  },
  {
    name: "5K",
    distance: "3.1 miles",
    earlyBird: "$35",
    regular: "$45",
    startTime: "8:15 AM",
    featured: false,
  },
];

// HeroSection replaced by HeroSlideshow component

function CountdownSection() {
  return (
    <section className="bg-[#0A1628] py-16" data-ocid="countdown.section">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
            Race Day Countdown
          </h2>
          <p className="text-[#E8A835] text-lg mb-8 tracking-wide">
            June 14, 2025 &bull; Malad City, Idaho &bull; 7:00 AM Start
          </p>
          <CountdownTimer targetDate={RACE_DATE} />
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section
      className="py-16"
      style={{ background: "linear-gradient(to right, #1A3A2A, #0A1628)" }}
      data-ocid="stats.section"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(
            [
              { end: 1800, suffix: "ft", label: "Net Elevation Drop" },
              { end: 58, suffix: "°F", label: "Avg Race Temp" },
              { end: 13, suffix: "", label: "Aid Stations" },
              { end: 26, suffix: " mi", label: "Marathon Distance" },
            ] as { end: number; suffix: string; label: string }[]
          ).map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-[#E8A835]/20 rounded-xl p-6 text-center backdrop-blur-sm"
              data-ocid={`stats.item.${i + 1}`}
            >
              <AnimatedCounter
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BostonSection() {
  return (
    <section className="bg-background py-20" data-ocid="boston.section">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <BadgeBoston size="lg" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="w-12 h-1 bg-[#E8A835] rounded mb-4" />
            <h2 className="text-3xl font-black text-foreground mb-4">
              Boston Marathon Qualifier
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              This is an officially recognized Boston Qualifying course, USATF
              certified and measured. Meet your qualifying standard and secure
              your spot at the world's most prestigious marathon.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "USATF Certified Course #2024-ID-001",
                "Official chip timing — results submitted to BAA",
                "1,800ft net downhill — maximum allowed for BQ",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#E8A835]/20 border border-[#E8A835]/50 flex items-center justify-center">
                    <Check size={12} className="text-[#E8A835]" />
                  </span>
                  <span className="text-foreground text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/course"
              data-ocid="boston.course_link"
              className="text-[#E8A835] font-bold hover:underline transition-colors duration-200"
            >
              View Course Details →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ElevationSection() {
  return (
    <section className="bg-[#0A1628] py-20" data-ocid="elevation.section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <SectionHeader
            title="A Natural Speed Course"
            subtitle="1,800 feet of net downhill sets the stage for your fastest marathon"
            centered
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white/5 border border-[#E8A835]/20 rounded-2xl p-6 max-w-4xl mx-auto"
        >
          <ResponsiveContainer width="100%" height={192}>
            <AreaChart
              data={elevationData}
              margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="elevGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8A835" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#E8A835" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{
                  background: "#0A1628",
                  border: "1px solid rgba(232,168,53,0.3)",
                  borderRadius: "8px",
                  color: "#E8A835",
                }}
                formatter={(value: number) => [`${value} ft`, "Elevation"]}
                labelFormatter={(label) => `Mile ${label}`}
              />
              <Area
                type="monotone"
                dataKey="elevation"
                stroke="#E8A835"
                strokeWidth={2}
                fill="url(#elevGradient)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          {["Start: 6,800ft", "1,800ft Drop", "Finish: 4,800ft"].map(
            (badge) => (
              <span
                key={badge}
                className="px-5 py-2 rounded-full border border-[#E8A835]/40 text-[#E8A835] text-sm font-semibold bg-[#E8A835]/10"
              >
                {badge}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-background py-20" data-ocid="gallery.section">
      <div className="container mx-auto px-6">
        <div className="mb-10">
          <SectionHeader title="The Malad Valley Experience" centered />
        </div>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="break-inside-avoid"
              data-ocid={`gallery.item.${i + 1}`}
            >
              <div className="overflow-hidden rounded-xl hover:scale-[1.03] transition-transform duration-300">
                <PlaceholderImage
                  label={item.label}
                  className={`${item.height} w-full rounded-xl`}
                  minHeight="0"
                />
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/gallery"
            data-ocid="gallery.view_all_button"
            className="inline-block border border-[#E8A835] text-[#E8A835] font-bold px-8 py-3 rounded-lg hover:bg-[#E8A835] hover:text-[#0A1628] transition-all duration-200"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-[#0A1628] py-20" data-ocid="testimonials.section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <SectionHeader title="What Runners Say" centered />
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="border border-[#E8A835]/20 rounded-xl p-6 bg-[#0A1628]/80 backdrop-blur-sm flex flex-col"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <span className="text-[#E8A835] text-4xl font-black leading-none mb-3">
                &ldquo;
              </span>
              <p className="text-foreground leading-relaxed mb-4 flex-1">
                {t.quote}
              </p>
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={`rating-star-${s}`}
                    size={14}
                    fill="#E8A835"
                    className="text-[#E8A835]"
                  />
                ))}
              </div>
              <p className="font-bold text-foreground">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.location}</p>
              <p className="text-[#E8A835] font-mono font-bold mt-1">
                {t.time}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RaceCategoriesSection() {
  return (
    <section className="bg-background py-20" data-ocid="categories.section">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <SectionHeader title="Choose Your Distance" centered />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {raceCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl border p-6 flex flex-col ${
                cat.featured
                  ? "border-[#E8A835] bg-[#E8A835]/5 shadow-lg shadow-[#E8A835]/10"
                  : "border-border bg-card"
              }`}
              data-ocid={`categories.item.${i + 1}`}
            >
              {cat.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E8A835] text-[#0A1628] text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              <span className="text-xs uppercase tracking-widest text-[#E8A835] font-semibold mb-1">
                {cat.distance}
              </span>
              <h3 className="text-xl font-black text-foreground mb-3">
                {cat.name}
              </h3>
              <div className="mb-1">
                <span className="text-[#E8A835] font-black text-2xl">
                  {cat.earlyBird}
                </span>
                <span className="text-muted-foreground text-sm ml-1">
                  early bird
                </span>
              </div>
              <div className="text-muted-foreground text-sm mb-4">
                {cat.regular} regular &bull; June 14 {cat.startTime}
              </div>
              <div className="mt-auto">
                <Link
                  to="/register"
                  data-ocid={`categories.register_button.${i + 1}`}
                  className={`block text-center py-2.5 rounded-lg font-bold text-sm transition-all duration-200 ${
                    cat.featured
                      ? "bg-[#E8A835] text-[#0A1628] hover:bg-[#F5C96A]"
                      : "border border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]"
                  }`}
                >
                  Register
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutRaceSection() {
  return (
    <section className="py-20 bg-muted/20" data-ocid="about_race.section">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <PlaceholderImage
              label="Malad City Idaho"
              minHeight="400px"
              className="rounded-2xl w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="w-12 h-1 bg-[#E8A835] rounded mb-4" />
            <h2 className="text-3xl font-black text-foreground mb-4">
              Idaho's Premier Destination Race
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nestled in the heart of southeastern Idaho, the Malad Valley
              Marathon takes runners through one of the West's most scenic and
              underrated landscapes. From the high desert plateaus above 6,800
              feet to the historic streets of Malad City, every mile tells a
              story.
            </p>
            <ul className="space-y-2 mb-8">
              {[
                "USATF Certified",
                "Chip Timing",
                "Aid Every 2 Miles",
                "Free Parking",
                "Finisher Medal + Shirt",
              ].map((fact) => (
                <li key={fact} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8A835] flex-shrink-0" />
                  <span className="text-foreground text-sm font-medium">
                    {fact}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/about-malad"
              data-ocid="about_race.learn_more_link"
              className="text-[#E8A835] font-bold hover:underline transition-colors duration-200"
            >
              Learn About Malad →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SponsorsSection() {
  return (
    <section className="bg-[#0A1628] py-16" data-ocid="sponsors.section">
      <div className="container mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
          Official Partners &amp; Sponsors
        </p>
        <div className="flex flex-wrap gap-4 justify-center items-center mb-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={`sponsor-slot-${i}`}
              className="w-32 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"
              data-ocid={`sponsors.item.${i}`}
            >
              <span className="text-white/20 text-xs uppercase tracking-widest">
                Sponsor
              </span>
            </div>
          ))}
        </div>
        <Link
          to="/sponsors"
          data-ocid="sponsors.become_link"
          className="text-[#E8A835] font-bold hover:underline text-sm tracking-wide"
        >
          Become a Sponsor →
        </Link>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section
      className="py-24 text-center"
      style={{ background: "linear-gradient(to right, #E8A835, #F5C96A)" }}
      data-ocid="final_cta.section"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-4">
            Ready to Run Idaho's Hidden Gem?
          </h2>
          <p className="text-[#0A1628]/80 text-lg mb-10">
            Limited entries available. Early bird pricing ends March 1, 2025.
          </p>
          <Link
            to="/register"
            data-ocid="final_cta.register_button"
            className="inline-block bg-[#0A1628] text-white font-black px-12 py-5 rounded-xl text-xl hover:bg-[#1A3A2A] transition-all duration-200 shadow-xl hover:-translate-y-1"
          >
            Register Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSlideshow />
      <CountdownSection />
      <StatsSection />
      <BostonSection />
      <ElevationSection />
      <GallerySection />
      <TestimonialsSection />
      <RaceCategoriesSection />
      <AboutRaceSection />
      <SponsorsSection />
      <FinalCtaSection />
    </>
  );
}
