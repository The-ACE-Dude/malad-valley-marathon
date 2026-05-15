import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Car,
  ChevronDown,
  Clock,
  Cloud,
  DollarSign,
  Leaf,
  MapPin,
  Plane,
  Snowflake,
  Sun,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

const attractions = [
  {
    name: "Malad Gorge State Park",
    label: "Malad Gorge Canyon",
    dist: "12 mi from venue",
    badge: "Must See",
    desc: "Idaho's Little Grand Canyon — dramatic 250-ft deep canyon with hiking trails and stunning viewpoints.",
  },
  {
    name: "Bear River Range",
    label: "Bear River Mountains",
    dist: "Adjacent",
    badge: "Scenic",
    desc: "Sweeping mountain hiking trails with panoramic valley views that frame the entire race course.",
  },
  {
    name: "Oneida County Courthouse",
    label: "Historic Courthouse",
    dist: "Downtown",
    badge: "Historic",
    desc: "Stunning 1906 Victorian courthouse at the heart of historic downtown Malad City.",
  },
  {
    name: "Crystal Springs",
    label: "Crystal Springs Idaho",
    dist: "10 mi N",
    badge: "Nature",
    desc: "Natural springs and wildlife area offering peaceful walks and outstanding birdwatching.",
  },
];

const restaurants = [
  {
    name: "Grandma's Café",
    label: "Grandma's Cafe Idaho",
    cuisine: "American Breakfast",
    dist: "0.3 mi",
    price: "$$",
    tag: "Pre-race carbs",
  },
  {
    name: "The Pit Stop Diner",
    label: "Diner Malad Idaho",
    cuisine: "Burgers & Sandwiches",
    dist: "0.5 mi",
    price: "$",
    tag: "Quick & easy",
  },
  {
    name: "Malad Valley Steakhouse",
    label: "Steakhouse Idaho",
    cuisine: "Idaho Beef",
    dist: "1.2 mi",
    price: "$$$",
    tag: "Post-race celebration",
  },
  {
    name: "Pizza Station",
    label: "Pizza Malad Idaho",
    cuisine: "Pizza & Pasta",
    dist: "0.8 mi",
    price: "$$",
    tag: "Family-friendly",
  },
];

const lodging = [
  {
    name: "Malad City Inn",
    price: "$89/night",
    dist: "0.2 mi",
    badge: "Race Recommended",
    desc: "Closest hotel to race start. Block of 30 rooms reserved for runners — book early.",
  },
  {
    name: "Pioneer Motel",
    price: "$65/night",
    dist: "0.5 mi",
    badge: "Budget Pick",
    desc: "Clean, comfortable rooms with free parking. Great budget-friendly option for solo runners.",
  },
  {
    name: "Ranch View B&B",
    price: "$115/night",
    dist: "2 mi",
    badge: "Charming",
    desc: "Bed & breakfast on a working ranch. Full breakfast included — perfect carb loading!",
  },
  {
    name: "Holiday Inn Express Pocatello",
    price: "$119/night",
    dist: "45 min drive",
    badge: "Largest Option",
    desc: "Complimentary breakfast and runner-friendly early checkout. 45 minutes from start.",
  },
];

const driveTimes = [
  { city: "Pocatello, ID", time: "45 min", dist: "35 miles" },
  { city: "Salt Lake City, UT", time: "2 hours", dist: "115 miles via I-15 N" },
  { city: "Boise, ID", time: "3 hours", dist: "215 miles via I-84 E + I-15 N" },
  { city: "Twin Falls, ID", time: "2.5 hours", dist: "165 miles via I-84 E" },
  { city: "Logan, UT", time: "1.5 hours", dist: "75 miles via US-91 N" },
];

const airports = [
  {
    code: "PIH",
    name: "Pocatello Regional",
    time: "45 min",
    note: "Closest, limited flights",
  },
  {
    code: "SLC",
    name: "Salt Lake International",
    time: "2.5 hrs",
    note: "Major hub, most options",
  },
  {
    code: "BOI",
    name: "Boise Airport",
    time: "3 hrs",
    note: "Western approach",
  },
];

const seasons = [
  {
    season: "Spring",
    months: "March–May",
    temp: "45–65°F",
    icon: Cloud,
    desc: "Occasional rain/snow, wildflowers blooming in the valley",
    highlight: false,
  },
  {
    season: "Summer",
    months: "June–Aug",
    temp: "70–90°F",
    icon: Sun,
    desc: "Very low humidity, clear blue skies — RACE SEASON",
    highlight: true,
  },
  {
    season: "Fall",
    months: "Sept–Nov",
    temp: "40–65°F",
    icon: Leaf,
    desc: "Golden foliage, crisp air, perfect hiking weather",
    highlight: false,
  },
  {
    season: "Winter",
    months: "Dec–Feb",
    temp: "20–35°F",
    icon: Snowflake,
    desc: "Snow common, roads maintained year-round",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is Malad City family-friendly?",
    a: "Absolutely. Malad City is a welcoming community with activities for all ages — from the finish line festival to local parks and attractions.",
  },
  {
    q: "What's the nearest hospital?",
    a: "Oneida County Hospital is located in Malad City, just 0.5 miles from the finish line. Full medical support is available on race day.",
  },
  {
    q: "Are there activities for non-runners?",
    a: "Yes! Spectator spots along the course, the finish line festival with food trucks and live music, and local attractions like Malad Gorge make for a full weekend.",
  },
  {
    q: "What's the cell coverage like?",
    a: "Verizon and AT&T have solid coverage throughout the valley. T-Mobile coverage may be limited in some rural areas along the course.",
  },
  {
    q: "Are pets welcome at the event?",
    a: "Leashed pets are welcome in spectator areas and at the finish line festival. Pets are not permitted on the race course for safety reasons.",
  },
  {
    q: "Is there a race expo?",
    a: "We host a compact expo during packet pickup on Friday afternoon at the Recreation Center — featuring vendors, gear, and sponsor booths.",
  },
];

const partners = [
  {
    name: "Malad Valley Running Club",
    label: "Running Club Idaho",
    desc: "Our local running community trains year-round for the marathon. Join us for a pre-race training run on Friday morning!",
  },
  {
    name: "Grandma's Café",
    label: "Local Restaurant Malad",
    desc: "Official pre-race breakfast partner. Special 5 AM opening on race day so early runners can fuel up before the gun goes off.",
  },
  {
    name: "Oneida County Chamber",
    label: "Chamber of Commerce Idaho",
    desc: "Supporting local tourism and helping make race weekend an unforgettable experience for runners and their families.",
  },
];

export default function AboutMalad() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* HERO */}
      <section
        className="relative h-80 md:h-[500px] overflow-hidden"
        data-ocid="about-malad.hero"
      >
        <PlaceholderImage
          label="Malad Valley, Idaho — Aerial View"
          className="w-full h-full rounded-none"
          minHeight="100%"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0A1628]/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <nav
            className="text-[#E8A835]/70 text-sm mb-4 flex gap-2"
            aria-label="Breadcrumb"
          >
            <span>Home</span>
            <span>/</span>
            <span className="text-[#E8A835]">About Malad</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
          >
            Discover Malad City
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 mt-3 max-w-xl"
          >
            Your destination for Idaho's premier marathon weekend
          </motion.p>
        </div>
      </section>

      {/* WHY VISIT */}
      <section className="bg-background py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Why Visit Malad City?"
            subtitle="A small town with a big heart — and one incredible marathon course."
            centered
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mt-12"
          >
            {[
              {
                icon: "🤝",
                title: "Western Hospitality",
                desc: "Small town with a big heart. Malad City's ~2,000 residents are known statewide for their warmth and friendliness toward visitors.",
              },
              {
                icon: "🚗",
                title: "Easy Access",
                desc: "45 minutes from Pocatello, 2 hours from Salt Lake City, 3 hours from Boise. Easy I-15 access makes it a perfect destination.",
              },
              {
                icon: "🏔️",
                title: "Scenic Beauty",
                desc: "Surrounded by the Bear River Range, Malad Gorge area, and rolling valleys that deliver unforgettable vistas at every mile.",
              },
            ].map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-[#E8A835]/50 transition-colors"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-lg text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 text-muted-foreground leading-relaxed max-w-3xl mx-auto text-center"
          >
            Nestled at the foot of the Bear River Range in southeastern Idaho,
            Malad City is one of the West's most welcoming small towns. Founded
            in 1863 by Welsh immigrants drawn to the fertile valley, the city
            retains its pioneering spirit while offering modern comforts for
            race visitors. Whether you're chasing a Boston qualifier or simply
            seeking a fast PR on a stunning course, Malad City will exceed every
            expectation — on and off the road.
          </motion.p>
        </div>
      </section>

      {/* SCENIC ATTRACTIONS */}
      <section className="bg-[#0A1628] py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Scenic Attractions"
            subtitle="Explore what makes this corner of Idaho truly special."
            centered
            className="text-white [&_h2]:text-white [&_p]:text-white/60"
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {attractions.map((a) => (
              <motion.div
                key={a.name}
                variants={fadeUp}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-[#E8A835]/40 transition-colors"
              >
                <PlaceholderImage
                  label={a.label}
                  className="rounded-none"
                  minHeight="160px"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 text-xs">
                      {a.badge}
                    </Badge>
                    <span className="text-white/50 text-xs flex items-center gap-1">
                      <MapPin size={10} />
                      {a.dist}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-sm mb-1">
                    {a.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {a.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* RESTAURANTS */}
      <section className="bg-background py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Where to Eat"
            subtitle="Fuel up before the race or celebrate after with local Malad favorites."
            centered
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {restaurants.map((r) => (
              <motion.div
                key={r.name}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                data-ocid={`restaurant.item.${restaurants.indexOf(r) + 1}`}
              >
                <PlaceholderImage
                  label={r.label}
                  className="rounded-none"
                  minHeight="140px"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <Badge variant="outline" className="text-xs">
                      {r.price}
                    </Badge>
                    <span className="text-muted-foreground text-xs flex items-center gap-1">
                      <MapPin size={10} />
                      {r.dist}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground text-sm mt-2 mb-1">
                    {r.name}
                  </h3>
                  <p className="text-muted-foreground text-xs mb-3">
                    {r.cuisine}
                  </p>
                  <span className="inline-block bg-[#1A3A2A] text-[#4CAF50] text-xs px-2 py-0.5 rounded-full">
                    {r.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* LODGING */}
      <section className="bg-[#0A1628]/50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Where to Stay"
            subtitle="Race weekend fills up fast — book early to secure your spot."
            centered
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6 mt-12"
          >
            {lodging.map((l, i) => (
              <motion.div
                key={l.name}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl p-6 hover:border-[#E8A835]/40 transition-colors"
                data-ocid={`lodging.item.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Badge className="bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 text-xs mb-2">
                      {l.badge}
                    </Badge>
                    <h3 className="font-bold text-foreground">{l.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-[#E8A835] font-bold">{l.price}</div>
                    <div className="text-muted-foreground text-xs flex items-center gap-1 mt-1">
                      <MapPin size={10} />
                      {l.dist}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {l.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 bg-card border border-border rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">⛺</span>
                <h3 className="font-bold text-foreground">
                  Gate City Campground
                </h3>
                <Badge variant="outline" className="text-xs">
                  Camping
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                Tent & RV sites available — $25/night, 1 mile from start. Book
                at Oneida County Parks.
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[#E8A835] font-bold">$25/night</div>
              <div className="text-muted-foreground text-xs flex items-center gap-1">
                <MapPin size={10} />1 mi from start
              </div>
            </div>
          </motion.div>
          <p className="text-center text-muted-foreground text-sm mt-6 italic">
            ⚠️ Race weekend accommodations fill up quickly — book as early as
            possible.
          </p>
        </div>
      </section>

      {/* TRAVEL GUIDE */}
      <section className="bg-background py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Getting to Malad City"
            subtitle="Conveniently located along I-15 with easy access from Utah and Idaho."
            centered
          />
          <div className="grid md:grid-cols-2 gap-10 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <PlaceholderImage
                label="Malad City Area Map — Travel Routes"
                minHeight="320px"
                className="w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="font-bold text-foreground text-lg mb-4 flex items-center gap-2">
                <Car size={18} className="text-[#E8A835]" />
                Drive Times
              </h3>
              <ul className="space-y-3 mb-8">
                {driveTimes.map((d) => (
                  <li
                    key={d.city}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-foreground font-medium">
                      {d.city}
                    </span>
                    <div className="text-right">
                      <div className="text-[#E8A835] font-bold text-sm">
                        {d.time}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {d.dist}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <h3 className="font-bold text-foreground text-lg mb-4 flex items-center gap-2">
                <Plane size={18} className="text-[#E8A835]" />
                Nearest Airports
              </h3>
              <ul className="space-y-2">
                {airports.map((a) => (
                  <li
                    key={a.code}
                    className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3"
                  >
                    <span className="bg-[#E8A835]/20 text-[#E8A835] font-bold text-xs px-2 py-1 rounded">
                      {a.code}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-foreground text-sm font-medium truncate">
                        {a.name}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {a.note}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[#E8A835] text-sm font-bold shrink-0">
                      <Clock size={12} />
                      {a.time}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WEATHER */}
      <section className="bg-[#0A1628] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Malad Valley Weather"
            subtitle="Plan your trip with confidence — race morning averages 48–58°F with low humidity."
            centered
            className="text-white [&_h2]:text-white [&_p]:text-white/60"
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {seasons.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.season}
                  variants={fadeUp}
                  className={`rounded-xl p-6 border transition-colors ${
                    s.highlight
                      ? "bg-[#E8A835]/10 border-[#E8A835]/40"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  <Icon
                    size={32}
                    className={s.highlight ? "text-[#E8A835]" : "text-white/50"}
                  />
                  <h3
                    className={`font-bold text-lg mt-3 mb-1 ${s.highlight ? "text-[#E8A835]" : "text-white"}`}
                  >
                    {s.season}
                  </h3>
                  <div className="text-white/60 text-xs mb-3">{s.months}</div>
                  <div className="text-2xl font-bold text-white mb-2">
                    {s.temp}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                  {s.highlight && (
                    <Badge className="mt-3 bg-[#E8A835] text-[#0A1628] text-xs">
                      Race Season
                    </Badge>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
          <p className="text-center text-white/50 text-sm mt-8">
            Race Day typical: 48–58°F at gun time, clear skies, very low
            humidity — ideal marathon conditions.
          </p>
        </div>
      </section>

      {/* RACE WEEKEND ACTIVITIES */}
      <section className="bg-background py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Race Weekend Activities"
            subtitle="Make the most of your trip to Malad City with this weekend itinerary."
            centered
          />
          <div className="grid md:grid-cols-2 gap-10 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <span className="text-[#E8A835]">Friday</span> — Pre-Race Day
              </h3>
              <ul className="space-y-3">
                {[
                  ["10 AM", "Arrive & check in to your hotel"],
                  ["12 PM", "Explore historic downtown Malad City"],
                  ["2 PM", "Packet pickup at Recreation Center"],
                  ["4 PM", "Community pasta dinner at race venue ($15/person)"],
                  ["6 PM", "Pre-race briefing for marathon runners"],
                  ["8 PM", "Rest and final gear prep"],
                ].map(([time, activity]) => (
                  <li key={time} className="flex gap-4">
                    <span className="text-[#E8A835] font-bold text-sm w-12 shrink-0 pt-0.5">
                      {time}
                    </span>
                    <span className="text-muted-foreground text-sm border-l border-border pl-4">
                      {activity}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <span className="text-[#E8A835]">Saturday–Sunday</span> — Race
                Day & Beyond
              </h3>
              <ul className="space-y-3 mb-6">
                {[
                  [
                    "Race Day",
                    "Finish line festival: food trucks, live music, awards ceremony",
                  ],
                  [
                    "Afternoon",
                    "Post-race soak at nearby hot springs (45 min drive)",
                  ],
                  ["Sunday", "Morning hike at Malad Gorge before heading home"],
                ].map(([time, activity]) => (
                  <li key={time} className="flex gap-4">
                    <span className="text-[#E8A835] font-bold text-sm w-20 shrink-0 pt-0.5">
                      {time}
                    </span>
                    <span className="text-muted-foreground text-sm border-l border-border pl-4">
                      {activity}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "🏔️ Malad Gorge Hike",
                  "🏛️ Downtown Walking Tour",
                  "🌾 Local Farm Visit",
                  "♨️ Hot Springs",
                ].map((act) => (
                  <div
                    key={act}
                    className="bg-card border border-border rounded-lg p-3 text-sm text-foreground font-medium"
                  >
                    {act}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMMUNITY PARTNERS */}
      <section className="bg-muted/40 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Community Partners"
            subtitle="Local businesses and organizations that make race weekend possible."
            centered
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            {partners.map((p, i) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl overflow-hidden"
                data-ocid={`partner.item.${i + 1}`}
              >
                <PlaceholderImage
                  label={p.label}
                  className="rounded-none"
                  minHeight="180px"
                />
                <div className="p-5">
                  <h3 className="font-bold text-foreground mb-2">{p.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    data-ocid={`partner.link.${i + 1}`}
                  >
                    Visit Website
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VISITOR FAQ */}
      <section className="bg-background py-20">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeader
            title="Visitor FAQs"
            subtitle="Everything you need to know before you arrive in Malad City."
            centered
          />
          <div className="mt-10 space-y-3" data-ocid="about-malad.faq">
            {faqs.map((faq, i) => (
              <motion.div
                key={`faq-${faq.q?.slice(0, 20) ?? i}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
                  data-ocid={`faq.toggle.${i + 1}`}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-foreground">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[#E8A835] transition-transform shrink-0 ml-3 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.25 }}
                    className="px-5 pb-4"
                  >
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-gradient-to-r from-[#1A3A2A] to-[#0A1628] py-20"
        data-ocid="about-malad.cta"
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Plan Your Race Weekend
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg mb-8"
          >
            Limited hotel rooms available. Book early to secure your spot in
            Malad City.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold"
              type="button"
              data-ocid="about-malad.register_button"
            >
              Register Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              type="button"
              data-ocid="about-malad.lodging_button"
            >
              View Lodging Options
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
