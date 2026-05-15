import BadgeBoston from "@/components/ui/BadgeBoston";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Award,
  ChevronRight,
  Download,
  Map as MapIcon,
  MapPin,
  Mountain,
  Shield,
  Thermometer,
  TrendingDown,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ── Elevation data ────────────────────────────────────────────────────────────
const ELEVATION_DATA = [
  6800, 6650, 6550, 6500, 6420, 6380, 6200, 6050, 5900, 5800, 5750, 5680, 5600,
  5500, 5420, 5350, 5280, 5220, 5180, 5130, 5080, 5040, 5000, 4970, 4940, 4900,
  4800,
].map((elev, i) => ({ mile: i, elevation: elev }));

// ── Aid stations ──────────────────────────────────────────────────────────────
const AID_STATIONS = [
  {
    mile: 2,
    name: "Peat Mountain North",
    stock: "Water, Gatorade",
    dropBag: false,
  },
  {
    mile: 4,
    name: "Pine Ridge",
    stock: "Water, Gatorade, Gels",
    dropBag: false,
  },
  {
    mile: 6,
    name: "Valley Overlook",
    stock: "Water, Gatorade, Gels, Bananas",
    dropBag: false,
  },
  {
    mile: 8,
    name: "Malad River Bridge",
    stock: "Water, Gatorade, Gels, Bananas",
    dropBag: false,
  },
  {
    mile: 10,
    name: "Cottonwood Creek",
    stock: "Water, Gatorade, Gels, Bananas, Broth",
    dropBag: false,
  },
  {
    mile: 12,
    name: "High Desert Pass",
    stock: "Water, Gatorade, Gels, Bananas, Broth, Medical",
    dropBag: false,
  },
  {
    mile: 13.1,
    name: "Halfway Station ★",
    stock: "Full spread + Medical + Drop Bags",
    dropBag: true,
  },
  {
    mile: 15,
    name: "Juniper Ridge",
    stock: "Water, Gatorade, Gels, Bananas",
    dropBag: false,
  },
  {
    mile: 17,
    name: "Old Malad Road",
    stock: "Water, Gatorade, Gels, Bananas, Broth",
    dropBag: false,
  },
  {
    mile: 19,
    name: "Centennial Junction ★",
    stock: "Full spread + Medical + Drop Bags",
    dropBag: true,
  },
  {
    mile: 21,
    name: "Malad Heights",
    stock: "Water, Gatorade, Gels, Bananas, Broth",
    dropBag: false,
  },
  {
    mile: 23,
    name: "City Limits",
    stock: "Water, Gatorade, Gels, Bananas, Broth, Medical",
    dropBag: false,
  },
  {
    mile: 25,
    name: "Final Mile",
    stock: "Water, Gatorade, Gels, Cola",
    dropBag: false,
  },
];

// ── BQ standards ─────────────────────────────────────────────────────────────
const BQ_STANDARDS = [
  { group: "18–34", men: "3:00:00", women: "3:30:00" },
  { group: "35–39", men: "3:05:00", women: "3:35:00" },
  { group: "40–44", men: "3:10:00", women: "3:40:00" },
  { group: "45–49", men: "3:20:00", women: "3:50:00" },
  { group: "50–54", men: "3:25:00", women: "3:55:00" },
  { group: "55–59", men: "3:35:00", women: "4:05:00" },
  { group: "60–64", men: "3:50:00", women: "4:20:00" },
  { group: "65–69", men: "4:05:00", women: "4:35:00" },
  { group: "70–74", men: "4:20:00", women: "4:50:00" },
  { group: "75–79", men: "4:35:00", women: "5:05:00" },
  { group: "80+", men: "4:50:00", women: "5:20:00" },
];

// ── Scenic highlights ─────────────────────────────────────────────────────────
const HIGHLIGHTS = [
  {
    mile: 3,
    name: "Peat Mountain Vista",
    desc: "Sweeping panoramic views of Malad Valley from 6,500ft elevation.",
  },
  {
    mile: 8,
    name: "Malad River Bridge",
    desc: "Picturesque water crossing — top spectator viewing spot on course.",
  },
  {
    mile: 14,
    name: "Old Town Malad Approach",
    desc: "Historic downtown skyline views as you descend through the valley.",
  },
  {
    mile: 22,
    name: "Centennial Park Boulevard",
    desc: "Tree-lined boulevard with cheering crowds on the final home stretch.",
  },
];

// ── Pace calculator ───────────────────────────────────────────────────────────
function timeToSeconds(h: number, m: number, s: number) {
  return h * 3600 + m * 60 + s;
}
function secondsToHMS(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const SPLIT_CHECKPOINTS = [
  { label: "Mile 2", mile: 2 },
  { label: "Mile 4", mile: 4 },
  { label: "Mile 6", mile: 6 },
  { label: "Mile 8", mile: 8 },
  { label: "Mile 10", mile: 10 },
  { label: "Mile 12", mile: 12 },
  { label: "Half (13.1)", mile: 13.1 },
  { label: "Mile 15", mile: 15 },
  { label: "Mile 17", mile: 17 },
  { label: "Mile 19", mile: 19 },
  { label: "Mile 21", mile: 21 },
  { label: "Mile 23", mile: 23 },
  { label: "Mile 25", mile: 25 },
  { label: "Finish (26.2)", mile: 26.2 },
];

const HOUR_OPTIONS = Array.from({ length: 9 }, (_, i) => i + 2); // 2–10 hrs
const MIN_OPTIONS = Array.from({ length: 60 }, (_, i) => i);

// ── Custom tooltip ─────────────────────────────────────────────────────────────
interface TooltipPayloadEntry {
  value: number;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: number;
}
function ElevationTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0A1628] border border-[#E8A835]/40 rounded-lg px-3 py-2 text-sm">
      <div className="text-[#E8A835] font-semibold">Mile {label}</div>
      <div className="text-foreground">
        {payload[0].value.toLocaleString()} ft
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Course() {
  // Pace calculator state
  const [goalHours, setGoalHours] = useState(3);
  const [goalMins, setGoalMins] = useState(30);
  const [showSplits, setShowSplits] = useState(false);

  const totalSeconds = timeToSeconds(goalHours, goalMins, 0);
  const pacePerMile = totalSeconds / 26.2;

  const splits = SPLIT_CHECKPOINTS.map((cp, i) => {
    const cumSec = Math.round(cp.mile * pacePerMile);
    const prevSec =
      i === 0 ? 0 : Math.round(SPLIT_CHECKPOINTS[i - 1].mile * pacePerMile);
    return {
      ...cp,
      cumulative: secondsToHMS(cumSec),
      split: secondsToHMS(cumSec - prevSec),
    };
  });

  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section
        className="relative h-72 md:h-[50vh] overflow-hidden"
        data-ocid="course.hero"
      >
        <PlaceholderImage
          label="Malad Valley Course Overview"
          className="absolute inset-0 w-full h-full rounded-none"
          minHeight="100%"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/50 via-[#0A1628]/60 to-[#0A1628]/90" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-1 text-xs text-white/60 mb-4 tracking-wider uppercase"
            aria-label="Breadcrumb"
          >
            <a href="/" className="hover:text-[#E8A835] transition-colors">
              Home
            </a>
            <ChevronRight size={12} />
            <span className="text-[#E8A835]">Course</span>
          </nav>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#E8A835]/20 border border-[#E8A835]/50 text-[#E8A835] text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
              <Award size={12} /> USATF Certified &nbsp;|&nbsp; BQ Eligible
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none">
              The Course
            </h1>
            <p className="text-white/70 mt-3 text-lg">
              26.2 miles through Malad Valley, Idaho
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────────────── */}
      <section
        className="bg-[#0A1628] border-b border-[#E8A835]/20"
        data-ocid="course.stats_strip"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {[
            {
              icon: <MapPin size={22} className="text-[#E8A835]" />,
              value: "26.2",
              unit: "miles",
              label: "Total Distance",
            },
            {
              icon: <TrendingDown size={22} className="text-[#E8A835]" />,
              value: "1,800",
              unit: "ft",
              label: "Net Elevation Drop",
            },
            {
              icon: <ArrowRight size={22} className="text-[#E8A835]" />,
              value: "Point-to-Point",
              unit: "",
              label: "Course Type",
            },
            {
              icon: <Shield size={22} className="text-[#E8A835]" />,
              value: "USATF",
              unit: "2024-ID-001",
              label: "Certification",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col items-center justify-center py-8 px-4 border-r border-[#E8A835]/10 last:border-r-0 text-center"
            >
              <div className="mb-2">{s.icon}</div>
              <div className="text-2xl font-black text-white leading-none">
                {s.value}
              </div>
              {s.unit && (
                <div className="text-[#E8A835] text-xs uppercase tracking-widest mt-0.5">
                  {s.unit}
                </div>
              )}
              <div className="text-white/50 text-xs mt-1 uppercase tracking-wider">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ───────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="course.map_section">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Course Map"
            subtitle="Full point-to-point route from Peat Mountain to Malad City Finisher's Chute."
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full overflow-hidden rounded-2xl border border-border"
            style={{ aspectRatio: "16/9" }}
          >
            <PlaceholderImage
              label="Interactive Course Map"
              className="absolute inset-0 w-full h-full rounded-none"
              minHeight="100%"
            />
            <div className="absolute inset-0 pointer-events-none">
              {/* Start pin */}
              <div className="absolute top-[18%] left-[10%] flex flex-col items-center">
                <div className="bg-[#22C55E] text-white text-xs font-black px-2 py-0.5 rounded-full shadow-lg">
                  A — Start
                </div>
                <div className="w-0.5 h-4 bg-[#22C55E]/80" />
                <div className="w-3 h-3 rounded-full bg-[#22C55E] shadow-lg" />
              </div>
              {/* Aid station dots */}
              {[18, 28, 38, 48, 57, 66, 72, 80].map((left, i) => (
                <div
                  key={`dot-pos-${left}`}
                  className="absolute"
                  style={{ top: `${38 + i * 3}%`, left: `${left}%` }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full bg-[#E8A835] border-2 border-white shadow-md"
                    title={`Aid Station ${i + 1}`}
                  />
                </div>
              ))}
              {/* Finish pin */}
              <div className="absolute bottom-[20%] right-[8%] flex flex-col items-center">
                <div className="bg-[#E8A835] text-[#0A1628] text-xs font-black px-2 py-0.5 rounded-full shadow-lg">
                  B — Finish
                </div>
                <div className="w-0.5 h-4 bg-[#E8A835]/80" />
                <div className="w-3 h-3 rounded-full bg-[#E8A835] shadow-lg" />
              </div>
            </div>
          </motion.div>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button
              asChild
              className="bg-[#E8A835] text-[#0A1628] hover:bg-[#f5c96a] font-bold"
              data-ocid="course.download_gpx_button"
            >
              <button type="button" onClick={() => {}}>
                <Download size={16} className="mr-2" /> Download GPX File
              </button>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835]/10"
              data-ocid="course.google_maps_button"
            >
              <button type="button" onClick={() => {}}>
                <MapIcon size={16} className="mr-2" /> Open in Google Maps
              </button>
            </Button>
          </div>
        </div>
      </section>

      {/* ── ELEVATION PROFILE ─────────────────────────────────────────────── */}
      <section
        className="py-20 bg-[#0A1628]/60"
        data-ocid="course.elevation_section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Elevation Profile"
            subtitle="Net Downhill for 26 Miles — 1,800 ft of total descent."
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#0A1628] rounded-2xl p-6 border border-[#E8A835]/20"
          >
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart
                data={ELEVATION_DATA}
                margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
              >
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E8A835" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#E8A835" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.06)"
                />
                <XAxis
                  dataKey="mile"
                  label={{
                    value: "Mile",
                    position: "insideBottom",
                    offset: -4,
                    fill: "#9CA3AF",
                    fontSize: 12,
                  }}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  tickLine={false}
                />
                <YAxis
                  domain={[4600, 7000]}
                  label={{
                    value: "Elevation (ft)",
                    angle: -90,
                    position: "insideLeft",
                    offset: 10,
                    fill: "#9CA3AF",
                    fontSize: 12,
                  }}
                  tick={{ fill: "#9CA3AF", fontSize: 11 }}
                  tickLine={false}
                  width={80}
                />
                <Tooltip content={<ElevationTooltip />} />
                <ReferenceLine
                  y={5600}
                  stroke="#E8A835"
                  strokeDasharray="4 4"
                  strokeOpacity={0.4}
                  label={{
                    value: "Midpoint",
                    position: "right",
                    fill: "#E8A835",
                    fontSize: 11,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="elevation"
                  stroke="#E8A835"
                  strokeWidth={2.5}
                  fill="url(#goldGrad)"
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: "#E8A835",
                    stroke: "#0A1628",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
          {/* Callouts */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              {
                label: "Start",
                value: "6,800 ft",
                sub: "Mile 0 — Peat Mountain",
              },
              {
                label: "Midpoint",
                value: "~5,600 ft",
                sub: "Mile 13.1 — Halfway",
              },
              {
                label: "Finish",
                value: "4,800 ft",
                sub: "Mile 26.2 — Malad City",
              },
            ].map((c) => (
              <div
                key={c.label}
                className="text-center bg-[#0A1628] rounded-xl p-4 border border-[#E8A835]/20"
              >
                <div className="text-[#E8A835] text-xs uppercase tracking-widest mb-1">
                  {c.label}
                </div>
                <div className="text-2xl font-black text-foreground">
                  {c.value}
                </div>
                <div className="text-muted-foreground text-xs mt-0.5">
                  {c.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AID STATIONS ──────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="course.aid_stations_section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Aid Station Breakdown"
            subtitle="13 fully stocked aid stations. Drop bags accepted at miles 13.1 and 19."
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl border border-border"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#0A1628] text-white/70 text-xs uppercase tracking-wider">
                  <th className="px-4 py-3 text-left">Mile</th>
                  <th className="px-4 py-3 text-left">Station</th>
                  <th className="px-4 py-3 text-left hidden md:table-cell">
                    Stocked With
                  </th>
                  <th className="px-4 py-3 text-center">Drop Bag</th>
                </tr>
              </thead>
              <tbody>
                {AID_STATIONS.map((s, i) => (
                  <tr
                    key={s.mile}
                    className={`border-t border-border ${
                      s.dropBag
                        ? "bg-[#E8A835]/10"
                        : i % 2 === 0
                          ? "bg-card"
                          : "bg-background"
                    } transition-colors hover:bg-muted/30`}
                    data-ocid={`course.aid_station.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-bold text-[#E8A835]">
                      {s.mile}
                    </td>
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {s.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {s.stock}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {s.dropBag ? (
                        <span className="inline-flex items-center gap-1 bg-[#E8A835]/20 text-[#E8A835] text-xs px-2 py-0.5 rounded-full font-semibold">
                          ✓ Yes
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <p className="text-muted-foreground text-sm mt-4 italic">
            ★ Drop bags accepted at Miles 13.1 and 19. Bags must be clearly
            labeled with name and bib number.
          </p>
        </div>
      </section>

      {/* ── PACE CALCULATOR ───────────────────────────────────────────────── */}
      <section
        className="py-20 bg-[#0A1628]/60"
        data-ocid="course.pace_calculator_section"
      >
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeader
            title="Split Pace Calculator"
            subtitle="Enter your goal finish time and see your projected splits at each aid station."
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#0A1628] rounded-2xl p-6 border border-[#E8A835]/20"
          >
            <div className="flex flex-wrap items-end gap-4 mb-6">
              <div>
                <label
                  htmlFor="hours-select"
                  className="block text-xs uppercase tracking-widest text-muted-foreground mb-1"
                >
                  Hours
                </label>
                <select
                  id="hours-select"
                  value={goalHours}
                  onChange={(e) => setGoalHours(Number(e.target.value))}
                  className="bg-[#111D35] border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:border-[#E8A835]"
                  data-ocid="course.hours_select"
                >
                  {HOUR_OPTIONS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="mins-select"
                  className="block text-xs uppercase tracking-widest text-muted-foreground mb-1"
                >
                  Minutes
                </label>
                <select
                  id="mins-select"
                  value={goalMins}
                  onChange={(e) => setGoalMins(Number(e.target.value))}
                  className="bg-[#111D35] border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:border-[#E8A835]"
                  data-ocid="course.minutes_select"
                >
                  {MIN_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {String(m).padStart(2, "0")}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Pace / Mile
                </span>
                <span className="text-[#E8A835] font-bold text-sm bg-[#E8A835]/10 px-3 py-2 rounded-lg">
                  {secondsToHMS(Math.round(pacePerMile))} /mi
                </span>
              </div>
              <Button
                onClick={() => setShowSplits(!showSplits)}
                className="bg-[#E8A835] text-[#0A1628] hover:bg-[#f5c96a] font-bold"
                data-ocid="course.calculate_splits_button"
              >
                {showSplits ? "Hide Splits" : "Calculate My Splits"}
              </Button>
            </div>

            {showSplits && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#111D35] text-white/60 text-xs uppercase tracking-wider">
                        <th className="px-4 py-2 text-left">Location</th>
                        <th className="px-4 py-2 text-right">Mile</th>
                        <th className="px-4 py-2 text-right">Cumulative</th>
                        <th className="px-4 py-2 text-right">Split</th>
                      </tr>
                    </thead>
                    <tbody>
                      {splits.map((sp, i) => (
                        <tr
                          key={sp.label}
                          className={`border-t border-border ${i % 2 === 0 ? "bg-[#0A1628]" : "bg-[#0D1E38]"}`}
                          data-ocid={`course.split_row.${i + 1}`}
                        >
                          <td className="px-4 py-2 font-medium text-foreground">
                            {sp.label}
                          </td>
                          <td className="px-4 py-2 text-right text-muted-foreground">
                            {sp.mile}
                          </td>
                          <td className="px-4 py-2 text-right font-mono text-[#E8A835]">
                            {sp.cumulative}
                          </td>
                          <td className="px-4 py-2 text-right font-mono text-foreground">
                            {sp.split}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground text-xs mt-3 italic">
                  Based on 26.2 miles at even pace. Adjust for course grade
                  changes and your race strategy.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── BOSTON QUALIFIER ──────────────────────────────────────────────── */}
      <section className="py-20 bg-background" data-ocid="course.bq_section">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Boston Qualifier Standards"
            subtitle="2026 BAA qualifying standards. This course is fully certified and BQ eligible."
            className="mb-10"
          />
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Explanation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <BadgeBoston size="lg" />
              <div className="space-y-4">
                {[
                  {
                    title: "USATF Certified Course",
                    body: "Measured by a USATF-certified course measurer and submitted to USATF. Certification #2024-ID-001-MVM.",
                  },
                  {
                    title: "Official Chip Timing",
                    body: "Ipico bib-tag chip timing system. Results posted within hours of race finish and submitted to BAA within 7 days.",
                  },
                  {
                    title: "Point-to-Point Route",
                    body: "The course starts at Peat Mountain (6,800 ft) and finishes in Malad City (4,800 ft) — a net drop within BAA's 1,000m (3,281 ft) limit.",
                  },
                  {
                    title: "BAA Net Drop Compliance",
                    body: "1,800 ft net drop is well within the maximum allowed. The course also meets the start-to-finish separation rule.",
                  },
                ].map((pt) => (
                  <div key={pt.title} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E8A835] mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-foreground text-sm">
                        {pt.title}
                      </div>
                      <div className="text-muted-foreground text-sm leading-relaxed">
                        {pt.body}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-xl p-4 text-sm">
                <span className="text-[#E8A835] font-bold">Note: </span>
                <span className="text-muted-foreground">
                  This course has a 1,800 ft net downhill — within the maximum
                  allowed by BAA for BQ eligibility.
                </span>
              </div>
            </motion.div>
            {/* Standards table */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <div className="bg-[#0A1628] px-4 py-3 border-b border-border">
                <h3 className="text-white font-bold text-sm uppercase tracking-widest">
                  2026 BQ Standards — BAA
                </h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#111D35] text-white/60 text-xs uppercase tracking-wider">
                    <th className="px-4 py-2 text-left">Age Group</th>
                    <th className="px-4 py-2 text-right">Men</th>
                    <th className="px-4 py-2 text-right">Women</th>
                  </tr>
                </thead>
                <tbody>
                  {BQ_STANDARDS.map((row, i) => (
                    <tr
                      key={row.group}
                      className={`border-t border-border ${i % 2 === 0 ? "bg-[#0A1628]" : "bg-[#0D1E38]"}`}
                      data-ocid={`course.bq_row.${i + 1}`}
                    >
                      <td className="px-4 py-2 font-semibold text-foreground">
                        {row.group}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-[#E8A835]">
                        {row.men}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-[#E8A835]/80">
                        {row.women}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATION ─────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-[#0A1628]/60"
        data-ocid="course.certification_section"
      >
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeader
            title="Course Certification"
            subtitle="Official USATF certification details for race directors, athletes, and qualifying bodies."
            className="mb-10"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {[
              {
                icon: <Shield size={20} className="text-[#E8A835]" />,
                label: "Certification Number",
                value: "USATF 2024-ID-001-MVM",
              },
              {
                icon: <Award size={20} className="text-[#E8A835]" />,
                label: "Timing System",
                value: "Ipico Chip Timing (Bib Tag)",
              },
              {
                icon: <Mountain size={20} className="text-[#E8A835]" />,
                label: "Measurer",
                value: "USATF Certified Measurer",
              },
              {
                icon: <Zap size={20} className="text-[#E8A835]" />,
                label: "Results Submission",
                value: "Submitted to BAA within 7 days",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 bg-[#0A1628] rounded-xl p-5 border border-[#E8A835]/20"
              >
                <div className="mt-0.5">{item.icon}</div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">
                    {item.label}
                  </div>
                  <div className="font-bold text-foreground">{item.value}</div>
                </div>
              </div>
            ))}
          </motion.div>
          <div className="mt-6">
            <Button
              type="button"
              variant="outline"
              className="border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835]/10"
              data-ocid="course.download_cert_button"
              onClick={() => {}}
            >
              <Download size={16} className="mr-2" /> Download Certified Course
              Map
            </Button>
          </div>
        </div>
      </section>

      {/* ── SCENIC HIGHLIGHTS ─────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="course.highlights_section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Points of Interest Along the Course"
            subtitle="Four spectacular landmarks to watch for as you run through Malad Valley."
            centered
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.mile}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl overflow-hidden border border-border bg-card group hover:border-[#E8A835]/40 transition-smooth elevation-card"
                data-ocid={`course.highlight_card.${i + 1}`}
              >
                <div className="relative">
                  <PlaceholderImage
                    label={h.name}
                    minHeight="160px"
                    className="rounded-none"
                  />
                  <div className="absolute top-3 left-3 bg-[#E8A835] text-[#0A1628] text-xs font-black px-2 py-0.5 rounded-full">
                    Mile {h.mile}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground mb-1 group-hover:text-[#E8A835] transition-colors">
                    {h.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUILT FOR SPEED ───────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0A1628]" data-ocid="course.speed_section">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Built for Speed"
            subtitle="Every element of this course is designed to help you run your fastest marathon."
            centered
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <TrendingDown size={32} className="text-[#E8A835]" />,
                title: "Net Downhill",
                body: "1,800 ft net elevation drop — the maximum allowed by BAA for Boston qualifying. Gravity works for you from mile 1.",
                gradient: "from-[#E8A835]/20 to-[#E8A835]/5",
              },
              {
                icon: <MapPin size={32} className="text-[#22C55E]" />,
                title: "Paved & Certified",
                body: "100% paved surface. Closed course sections through Malad City. No trail hazards — pure road racing.",
                gradient: "from-[#22C55E]/20 to-[#22C55E]/5",
              },
              {
                icon: <Thermometer size={32} className="text-sky-400" />,
                title: "Cool Temperatures",
                body: "Average 58°F start temperature in May. Ideal conditions for marathon racing and chasing personal bests.",
                gradient: "from-sky-500/20 to-sky-500/5",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={`rounded-2xl p-8 bg-gradient-to-br ${card.gradient} border border-white/10 hover:border-white/20 transition-smooth`}
                data-ocid={`course.speed_card.${i + 1}`}
              >
                <div className="mb-5">{card.icon}</div>
                <h3 className="text-xl font-black text-white mb-3">
                  {card.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGISTER CTA ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-[#E8A835]" data-ocid="course.cta_section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-[#0A1628] mb-3">
            Ready to Run This Course?
          </h2>
          <p className="text-[#0A1628]/70 mb-8">
            Spots are limited. Secure your entry for the Malad Valley Marathon.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#0A1628] text-white hover:bg-[#111D35] font-bold px-8"
              data-ocid="course.register_cta_button"
            >
              <a href="/register">
                Register Now <ArrowRight size={16} className="ml-2" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#0A1628] text-[#0A1628] hover:bg-[#0A1628]/10 font-bold px-8"
              data-ocid="course.race_info_button"
            >
              <a href="/race-info">Race Information</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
