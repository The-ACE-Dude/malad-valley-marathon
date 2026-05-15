import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle,
  Award,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  Cloud,
  Flag,
  Heart,
  MapPin,
  Thermometer,
  Users,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const scheduleItems = [
  { time: "5:00 AM", event: "Parking & Shuttle Opens", highlight: false },
  {
    time: "5:30 AM",
    event: "Gear Check Opens (Finish Line Area)",
    highlight: false,
  },
  {
    time: "6:00 AM",
    event: "Runner Check-In / Bib Pickup (Packet Pickup Closes)",
    highlight: false,
  },
  {
    time: "6:45 AM",
    event: "Opening Ceremony & Pre-Race Briefing",
    highlight: false,
  },
  { time: "7:00 AM", event: "MARATHON START (Corral A)", highlight: true },
  { time: "7:30 AM", event: "HALF MARATHON START", highlight: true },
  { time: "8:00 AM", event: "10K START", highlight: true },
  { time: "8:15 AM", event: "5K START", highlight: true },
  {
    time: "9:00 AM",
    event: "First Marathon Finishers Expected",
    highlight: false,
  },
  {
    time: "10:00 AM",
    event: "Awards Ceremony Begins (Rolling)",
    highlight: false,
  },
  {
    time: "11:30 AM",
    event: "MARATHON COURSE CLOSES (7-hour cutoff)",
    highlight: false,
  },
  {
    time: "12:00 PM",
    event: "Results Finalized & Posted Online",
    highlight: false,
  },
  { time: "1:00 PM", event: "Event Closes", highlight: false },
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
    halfwayPoint: true,
  },
  { mile: 15, supplies: "Water, Gatorade, GU Gels, Bananas" },
  { mile: 17, supplies: "Water, Gatorade, GU Gels, Bananas", medical: true },
  {
    mile: 19,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels",
    dropBag: true,
  },
  {
    mile: 21,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth",
    medical: true,
  },
  { mile: 23, supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth" },
  {
    mile: 25,
    supplies: "Water, Gatorade, GU Gels, Bananas, Pretzels, Broth",
    medical: true,
  },
];

const cutoffTimes = [
  {
    mile: 6,
    location: "Early Checkpoint",
    cutoff: "8:30 AM",
    pace: "15:00/mi",
  },
  { mile: 10, location: "Pine Creek Rd", cutoff: "9:15 AM", pace: "14:15/mi" },
  {
    mile: 13.1,
    location: "Halfway Point",
    cutoff: "10:00 AM",
    pace: "13:45/mi",
  },
  { mile: 17, location: "Valley Road", cutoff: "10:45 AM", pace: "13:30/mi" },
  {
    mile: 20,
    location: "Malad Approach",
    cutoff: "11:30 AM",
    pace: "13:30/mi",
  },
  {
    mile: 23,
    location: "Centennial Ave",
    cutoff: "12:30 PM",
    pace: "13:30/mi",
  },
  {
    mile: 26.2,
    location: "Finish Line",
    cutoff: "2:00 PM",
    pace: "7-hour cutoff",
  },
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
  "6:00",
];
const halfPacers = ["1:45", "2:00", "2:15", "2:30", "2:45", "3:00"];

const spectatorSpots = [
  { mile: 3, location: "Peat Mountain Rd pullout", note: "Accessible by car" },
  { mile: 8, location: "Malad River Bridge", note: "Walking from parking" },
  {
    mile: 13.1,
    location: "Half Marathon start area",
    note: "Center of activity",
  },
  { mile: 20, location: "Malad City entrance", note: "Family zone" },
  { mile: 26.2, location: "Finish Line", note: "Main event area" },
];

const courseRules = [
  "Official timing chip required — wear on provided ankle strap at all times",
  "Course is USATF certified and precisely measured",
  "Headphones allowed in one ear only per USATF safety rules",
  "Pacers must wear official pace group bibs assigned at packet pickup",
  "No bicycles, rollerblades, or animals on the course (service animals excepted)",
  "Littering prohibited — please use cups at aid stations",
  "DNF runners must notify a course marshal for safe SAG pickup",
];

const faqItems = [
  {
    q: "Can I run with headphones?",
    a: "Yes — one ear only per USATF rules. We recommend keeping one ear open for safety, especially around vehicle traffic and course marshals.",
  },
  {
    q: "Is the course open to the public during the race?",
    a: "Portions of the course are closed to traffic during the race, while others share the road with vehicles. Marshals are positioned at all key intersections for your safety.",
  },
  {
    q: "What if weather is extreme?",
    a: "The event director will monitor conditions and communicate decisions via email and the website. In rare cases, the event may be modified or cancelled if conditions are deemed unsafe.",
  },
  {
    q: "Can I defer my entry?",
    a: "Yes — a one-time deferral to the following year is available if requested within 30 days of race day. Contact race@maladvalleymarathon.com to request a deferral.",
  },
  {
    q: "Are dogs allowed?",
    a: "Service animals are permitted on the course. Pet dogs and other animals are not allowed for runner and spectator safety.",
  },
  {
    q: "What's the minimum age requirement?",
    a: "Runners must be 18 or older for the marathon. Runners 15+ may enter the half marathon with a parent or guardian's signed consent form.",
  },
  {
    q: "Is the course wheelchair / handcycle accessible?",
    a: "Yes — the Malad Valley Marathon is WCMA certified accessible for handcycles. Please note your division at registration so we can prepare the appropriate course materials.",
  },
  {
    q: "What should I do if I need to drop out?",
    a: "Please notify the nearest course marshal immediately. SAG wagons patrol every 3 miles — do not leave the course without checking in so we can account for all participants.",
  },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      delay,
    },
  };
}

export default function RaceInfo() {
  const [_activeTab, setActiveTab] = useState<"marathon" | "half">("marathon");

  return (
    <>
      {/* HERO */}
      <section
        className="relative h-64 md:h-80 flex items-center bg-gradient-to-r from-[#0A1628] to-[#1A3A2A] overflow-hidden"
        data-ocid="race_info.page"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(232,168,53,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,53,0.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative container mx-auto px-4 md:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/50 mb-4">
            <a href="/" className="hover:text-[#E8A835] transition-colors">
              Home
            </a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white/80">Race Info</span>
          </nav>
          <motion.div {...fadeUp(0)}>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
              Race Information
            </h1>
            <Badge className="bg-[#E8A835]/20 text-[#E8A835] border border-[#E8A835]/40 px-4 py-1 text-sm font-medium">
              June 14, 2025 &nbsp;|&nbsp; Malad City, Idaho
            </Badge>
          </motion.div>
        </div>
      </section>

      {/* QUICK FACTS STRIP */}
      <section
        className="bg-[#0A1628] border-y border-[#E8A835]/20"
        data-ocid="race_info.facts.section"
      >
        <div className="container mx-auto px-4 md:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Calendar, label: "Race Date", value: "June 14, 2025" },
              { icon: Clock, label: "Start Time", value: "7:00 AM (Marathon)" },
              { icon: MapPin, label: "Location", value: "Malad City, Idaho" },
              { icon: Users, label: "Max Participants", value: "500 Runners" },
            ].map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                {...fadeUp(i * 0.1)}
                className="flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#E8A835]/15 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#E8A835]" />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest">
                    {label}
                  </p>
                  <p className="text-white font-semibold mt-0.5">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.schedule.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Race Day Schedule"
              subtitle="Full timeline from parking to post-race awards"
            />
          </motion.div>
          <div className="mt-10 relative">
            <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-[#E8A835]/20 hidden md:block" />
            <div className="space-y-3">
              {scheduleItems.map((item, i) => (
                <motion.div
                  key={item.time}
                  {...fadeUp(i * 0.04)}
                  className={`flex items-start gap-4 md:gap-6 p-4 rounded-lg transition-smooth ${
                    item.highlight
                      ? "bg-[#E8A835]/10 border border-[#E8A835]/30"
                      : "bg-card hover:bg-muted/40"
                  }`}
                  data-ocid={`race_info.schedule.item.${i + 1}`}
                >
                  <div className="min-w-[4.5rem] md:min-w-[5rem] text-right">
                    <span
                      className={`text-sm font-mono font-semibold ${
                        item.highlight
                          ? "text-[#E8A835]"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item.time}
                    </span>
                  </div>
                  <div className="relative flex-1">
                    <div
                      className={`absolute -left-[1.85rem] top-1.5 w-3 h-3 rounded-full border-2 hidden md:block ${
                        item.highlight
                          ? "bg-[#E8A835] border-[#E8A835]"
                          : "bg-background border-[#E8A835]/40"
                      }`}
                    />
                    <p
                      className={`font-medium ${
                        item.highlight
                          ? "text-white font-bold"
                          : "text-foreground"
                      }`}
                    >
                      {item.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PACKET PICKUP */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="race_info.packet_pickup.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Packet Pickup"
              subtitle="Two convenient options — pick up your race bib before the big day"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {/* Pre-Race */}
            <motion.div
              {...fadeUp(0.1)}
              className="bg-card rounded-xl p-6 border border-border elevation-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E8A835]/15 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#E8A835]" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Pre-Race Pickup</h3>
                  <p className="text-sm text-muted-foreground">
                    Friday, June 13
                  </p>
                </div>
              </div>
              <p className="text-foreground font-semibold">
                Malad City Recreation Center
              </p>
              <p className="text-[#E8A835] text-lg font-bold mt-1">
                2:00 PM – 7:00 PM
              </p>
              <p className="text-muted-foreground text-sm mt-3">
                Recommended option — beat the race morning rush and get settled
                in for the big day.
              </p>
            </motion.div>
            {/* Race Morning */}
            <motion.div
              {...fadeUp(0.2)}
              className="bg-card rounded-xl p-6 border border-border elevation-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1A3A2A]/30 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">
                    Race Morning Pickup
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Saturday, June 14
                  </p>
                </div>
              </div>
              <p className="text-foreground font-semibold">Race Start Area</p>
              <p className="text-green-500 text-lg font-bold mt-1">
                5:30 AM – 6:45 AM
              </p>
              <p className="text-muted-foreground text-sm mt-3">
                Limited time — arrive early to avoid lines before the opening
                ceremony.
              </p>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 grid md:grid-cols-3 gap-6"
          >
            {/* What's included */}
            <div className="bg-card rounded-xl p-6 border border-border col-span-1 md:col-span-2">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#E8A835]" /> What's
                Included in Your Packet
              </h3>
              <ul className="space-y-2">
                {[
                  "Race bib with timing chip attached",
                  "Official event t-shirt",
                  "Goodie bag with sponsor items",
                  "Course map & safety guide",
                  "Finisher certificate (to be filled at finish)",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E8A835] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0A1628] rounded-xl p-6 border border-[#E8A835]/20">
              <h3 className="font-bold text-[#E8A835] mb-3">Important Notes</h3>
              <ul className="space-y-2 text-sm">
                {[
                  "Valid photo ID required",
                  "Can pick up for others with written authorization",
                  "Replacement bibs: $10 fee",
                ].map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2 text-white/70"
                  >
                    <AlertTriangle className="w-4 h-4 text-[#E8A835] flex-shrink-0 mt-0.5" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-8">
            <PlaceholderImage
              label="Malad City Recreation Center — Packet Pickup Location"
              minHeight="280px"
              className="rounded-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* LOGISTICS */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.logistics.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Logistics"
              subtitle="Everything you need to know to get there and get going"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: MapPin,
                title: "Parking",
                color: "text-[#E8A835]",
                bg: "bg-[#E8A835]/10",
                items: [
                  "Free parking at Malad City High School (0.5 mi from start)",
                  "Shuttle service every 15 min — 5:00–7:30 AM",
                  "Point-to-point course: buses return runners from finish area",
                  "ADA accessible parking near start and finish areas",
                ],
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
                  "Valuables kept at own risk — no liability assumed",
                ],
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
                  "Detailed shuttle schedule on event website",
                ],
              },
            ].map(({ icon: Icon, title, color, bg, items }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.1)}
                className="bg-card rounded-xl p-6 border border-border elevation-card"
                data-ocid={`race_info.logistics.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 ${bg} rounded-lg flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-3">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                    >
                      <ChevronRight
                        className={`w-4 h-4 ${color} flex-shrink-0 mt-0.5`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AID STATIONS */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="race_info.aid_stations.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Aid Station Map"
              subtitle="13 fully-stocked aid stations across the course"
            />
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="mt-8">
            <PlaceholderImage
              label="Interactive Aid Station Course Map"
              minHeight="340px"
              className="rounded-xl"
            />
          </motion.div>
          <motion.div
            {...fadeUp(0.2)}
            className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {aidStations.map((station, i) => (
              <div
                key={station.mile}
                className={`rounded-lg p-4 border ${
                  station.dropBag
                    ? "bg-[#E8A835]/10 border-[#E8A835]/40"
                    : station.medical
                      ? "bg-red-500/5 border-red-500/20"
                      : "bg-card border-border"
                }`}
                data-ocid={`race_info.aid_stations.item.${i + 1}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-foreground text-sm">
                    Mile {station.mile}
                  </span>
                  <div className="flex gap-1">
                    {station.dropBag && (
                      <Badge className="text-[10px] bg-[#E8A835]/20 text-[#E8A835] border-[#E8A835]/30 px-1.5 py-0.5">
                        Drop Bag
                      </Badge>
                    )}
                    {station.halfwayPoint && (
                      <Badge className="text-[10px] bg-blue-500/20 text-blue-400 border-blue-400/30 px-1.5 py-0.5">
                        Halfway
                      </Badge>
                    )}
                    {station.medical && (
                      <Badge className="text-[10px] bg-red-500/20 text-red-400 border-red-400/30 px-1.5 py-0.5">
                        Medical
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {station.supplies}
                </p>
              </div>
            ))}
          </motion.div>
          <motion.div
            {...fadeUp(0.3)}
            className="mt-6 p-4 bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg"
          >
            <p className="text-sm text-foreground">
              <span className="font-bold text-[#E8A835]">Drop Bags:</span>{" "}
              Available at Miles 13.1 and 19. Label clearly with your bib
              number. Bags delivered to finish by 3 PM. Use the drop bag form at
              packet pickup.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CUTOFF TIMES */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.cutoffs.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Course Cutoff Times"
              subtitle="Maintain these paces to continue on the certified course"
            />
          </motion.div>
          <motion.div
            {...fadeUp(0.1)}
            className="mt-10 rounded-xl border border-border overflow-hidden elevation-card"
          >
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0A1628] hover:bg-[#0A1628]">
                  <TableHead className="text-[#E8A835] font-bold">
                    Mile Marker
                  </TableHead>
                  <TableHead className="text-[#E8A835] font-bold">
                    Location
                  </TableHead>
                  <TableHead className="text-[#E8A835] font-bold text-right">
                    Cutoff Time
                  </TableHead>
                  <TableHead className="text-[#E8A835] font-bold text-right">
                    Pace Required
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cutoffTimes.map((row, i) => (
                  <TableRow
                    key={row.mile}
                    className={
                      row.mile === 26.2
                        ? "bg-[#E8A835]/10 border-t border-[#E8A835]/30"
                        : ""
                    }
                    data-ocid={`race_info.cutoffs.item.${i + 1}`}
                  >
                    <TableCell className="font-bold text-foreground">
                      Mile {row.mile}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {row.location}
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold text-foreground">
                      {row.cutoff}
                    </TableCell>
                    <TableCell className="text-right font-mono text-muted-foreground">
                      {row.pace}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>
          <motion.div
            {...fadeUp(0.2)}
            className="mt-4 flex items-start gap-2 text-sm text-muted-foreground"
          >
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p>
              Runners not meeting cutoff times will be safely transported to the
              finish line by SAG vehicles. Course timing is strictly enforced
              for runner safety.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MEDICAL & SAFETY */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="race_info.medical.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Medical Support"
              subtitle="Your safety is our top priority throughout the entire event"
            />
          </motion.div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Heart,
                title: "Licensed EMTs",
                desc: "Stationed at start, finish, and mobile on course throughout the race",
                color: "text-red-400",
                bg: "bg-red-500/10",
              },
              {
                icon: MapPin,
                title: "First Aid Stations",
                desc: "Full medical stations at Miles 6, 13.1, 20, and 26.2 finish line",
                color: "text-[#E8A835]",
                bg: "bg-[#E8A835]/10",
              },
              {
                icon: Clock,
                title: "Medical Vehicles",
                desc: "2 dedicated medical vehicles on course at all times during the event",
                color: "text-blue-400",
                bg: "bg-blue-400/10",
              },
              {
                icon: Users,
                title: "SAG Wagons",
                desc: "SAG support wagons patrol every 3 miles to assist runners in need",
                color: "text-green-500",
                bg: "bg-green-500/10",
              },
              {
                icon: Flag,
                title: "Course Marshals",
                desc: "Trained course marshals stationed every mile for real-time support",
                color: "text-purple-400",
                bg: "bg-purple-400/10",
              },
              {
                icon: AlertTriangle,
                title: "Emergency Line",
                desc: "Race emergency number: (208) 555-0199 — available on your bib",
                color: "text-amber-400",
                bg: "bg-amber-400/10",
              },
            ].map(({ icon: Icon, title, desc, color, bg }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.08)}
                className="bg-card rounded-xl p-5 border border-border elevation-card"
                data-ocid={`race_info.medical.item.${i + 1}`}
              >
                <div
                  className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-3`}
                >
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="font-bold text-foreground mb-1">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PACERS */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.pacers.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Official Pace Groups"
              subtitle="Run with an experienced pacer to hit your goal time"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-2 gap-8">
            {/* Marathon Pacers */}
            <motion.div {...fadeUp(0.1)}>
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E8A835]" />
                Marathon Pace Groups
              </h3>
              <ul
                className="flex flex-wrap gap-2"
                aria-label="Marathon pace groups"
              >
                {marathonPacers.map((pace) => (
                  <button
                    key={pace}
                    type="button"
                    onClick={() => setActiveTab("marathon")}
                    className="px-4 py-2 rounded-lg bg-[#0A1628] border border-[#E8A835]/30 text-[#E8A835] font-mono font-bold text-sm hover:bg-[#E8A835]/10 hover:border-[#E8A835] transition-smooth"
                    data-ocid="race_info.pacers.marathon.toggle"
                  >
                    {pace}
                  </button>
                ))}
              </ul>
            </motion.div>
            {/* Half Marathon Pacers */}
            <motion.div {...fadeUp(0.2)}>
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Half Marathon Pace Groups
              </h3>
              <ul
                className="flex flex-wrap gap-2"
                aria-label="Half marathon pace groups"
              >
                {halfPacers.map((pace) => (
                  <button
                    key={pace}
                    type="button"
                    onClick={() => setActiveTab("half")}
                    className="px-4 py-2 rounded-lg bg-[#0A1628] border border-green-500/30 text-green-400 font-mono font-bold text-sm hover:bg-green-500/10 hover:border-green-500 transition-smooth"
                    data-ocid="race_info.pacers.half.toggle"
                  >
                    {pace}
                  </button>
                ))}
              </ul>
            </motion.div>
          </div>
          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 p-6 bg-[#0A1628] rounded-xl border border-[#E8A835]/20"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#E8A835]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-[#E8A835]" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Meet Your Pacers</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Pacer bios coming soon — experienced runners who will guide
                  you to your goal time. All official pacers are RRCA-certified
                  and have run their target time multiple times.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AWARDS */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="race_info.awards.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Awards & Recognition"
              subtitle="Celebrating every finish and honoring top performers"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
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
                  "Custom trophy + cash prize (TBD)",
                ],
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
                  "Custom plaque for each podium position",
                ],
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
                  "Course Record Holder (if broken)",
                ],
              },
            ].map(({ title, icon: Icon, color, bg, border, items }, i) => (
              <motion.div
                key={title}
                {...fadeUp(i * 0.1)}
                className={`bg-card rounded-xl p-6 border ${border} elevation-card`}
                data-ocid={`race_info.awards.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 ${bg} rounded-lg flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-3">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-muted-foreground text-sm"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${bg.replace("/10", "")} flex-shrink-0`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 p-5 bg-[#0A1628] rounded-xl border border-[#E8A835]/20 flex items-center gap-4"
          >
            <CheckCircle className="w-8 h-8 text-[#E8A835] flex-shrink-0" />
            <p className="text-white/80">
              <span className="font-bold text-[#E8A835]">
                Every finisher receives:
              </span>{" "}
              Custom finisher medal + personalized performance certificate with
              official time, pace, and age group placing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WEATHER */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.weather.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Race Day Weather"
              subtitle="Ideal marathon racing conditions await you in Malad Valley"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-2 gap-8 items-start">
            <motion.div {...fadeUp(0.1)} className="space-y-4">
              {[
                {
                  icon: Thermometer,
                  label: "Morning (7 AM)",
                  value: "48–58°F",
                  sub: "Cool, perfect for racing",
                  color: "text-blue-400",
                },
                {
                  icon: Thermometer,
                  label: "Midday (12 PM)",
                  value: "65–75°F",
                  sub: "Warm but manageable",
                  color: "text-amber-400",
                },
                {
                  icon: Cloud,
                  label: "Humidity",
                  value: "Low",
                  sub: "Desert climate — ideal conditions",
                  color: "text-sky-400",
                },
                {
                  icon: Wind,
                  label: "Wind",
                  value: "5–10 mph",
                  sub: "Light winds from the west",
                  color: "text-teal-400",
                },
                {
                  icon: Cloud,
                  label: "Precipitation",
                  value: "< 5% chance",
                  sub: "Typically dry in June",
                  color: "text-green-400",
                },
              ].map(({ icon: Icon, label, value, sub, color }, i) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border"
                  data-ocid={`race_info.weather.item.${i + 1}`}
                >
                  <Icon className={`w-6 h-6 ${color} flex-shrink-0`} />
                  <div className="flex-1">
                    <p className="text-muted-foreground text-sm">{label}</p>
                    <p className="font-bold text-foreground">{value}</p>
                  </div>
                  <p className="text-muted-foreground text-xs text-right">
                    {sub}
                  </p>
                </div>
              ))}
              <div className="p-4 bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg">
                <p className="text-[#E8A835] font-semibold text-sm">
                  "Ideal marathon racing conditions — cool morning start, low
                  humidity, light winds. Malad Valley is made for fast times."
                </p>
              </div>
            </motion.div>
            <motion.div {...fadeUp(0.2)}>
              <div className="bg-card rounded-xl border border-border p-6 h-64 flex items-center justify-center elevation-card">
                <div className="text-center">
                  <Cloud className="w-12 h-12 text-sky-400 mx-auto mb-3" />
                  <p className="text-muted-foreground font-medium">
                    Live Weather Widget
                  </p>
                  <p className="text-sm text-muted-foreground/60 mt-1">
                    Race day forecast loading…
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SPECTATOR GUIDE */}
      <section
        className="py-16 bg-muted/30"
        data-ocid="race_info.spectators.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div {...fadeUp()}>
            <SectionHeader
              title="Cheer on Your Runner"
              subtitle="Best spots to see the action and support your favorite athlete"
            />
          </motion.div>
          <div className="mt-10 grid md:grid-cols-2 gap-8">
            <motion.div {...fadeUp(0.1)} className="space-y-4">
              {spectatorSpots.map((spot, i) => (
                <div
                  key={spot.mile}
                  className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border"
                  data-ocid={`race_info.spectators.item.${i + 1}`}
                >
                  <div className="w-10 h-10 bg-[#E8A835]/15 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-[#E8A835] text-xs">
                      M{spot.mile}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {spot.location}
                    </p>
                    <p className="text-muted-foreground text-sm">{spot.note}</p>
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div {...fadeUp(0.2)} className="space-y-4">
              <div className="bg-card rounded-xl p-6 border border-border elevation-card">
                <h3 className="font-bold text-foreground mb-3">
                  Spectator Tips
                </h3>
                <ul className="space-y-2">
                  {[
                    "Arrive at viewing spots 20+ min before expected arrival",
                    "Park at Malad City High School and take the shuttle",
                    "Bring signs — your runner will see them from far away!",
                    "Kids zone with activities at the finish line area",
                    "Free coffee & food vendors near the finish",
                  ].map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2 text-muted-foreground text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-[#E8A835] flex-shrink-0 mt-0.5" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0A1628] rounded-xl p-6 border border-[#E8A835]/20">
                <h3 className="font-bold text-[#E8A835] mb-2">
                  Family Activities
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Kids fun run at 8:30 AM • Live music at finish line • Local
                  food trucks • Merchandise tent • Photo opportunities with
                  finisher medals
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RULES & FAQ */}
      <section
        className="py-16 bg-background"
        data-ocid="race_info.rules_faq.section"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Course Rules */}
            <motion.div {...fadeUp()}>
              <SectionHeader title="Course Rules" />
              <Accordion type="single" collapsible className="mt-6 space-y-2">
                {courseRules.map((rule, i) => (
                  <AccordionItem
                    key={`rule-${rule.slice(0, 15)}`}
                    value={`rule-${i}`}
                    className="border border-border rounded-lg overflow-hidden"
                    data-ocid={`race_info.rules.item.${i + 1}`}
                  >
                    <AccordionTrigger className="px-4 py-3 hover:bg-muted/40 text-left text-sm font-medium text-foreground [&[data-state=open]]:text-[#E8A835]">
                      <span className="flex items-start gap-2">
                        <Flag className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#E8A835]" />
                        {rule.split(" — ")[0]}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-3 text-muted-foreground text-sm">
                      {rule}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* FAQ */}
            <motion.div {...fadeUp(0.1)}>
              <SectionHeader title="Frequently Asked Questions" />
              <Accordion type="single" collapsible className="mt-6 space-y-2">
                {faqItems.map((item, i) => (
                  <AccordionItem
                    key={`faq-${item.q?.slice(0, 15) ?? i}`}
                    value={`faq-${i}`}
                    className="border border-border rounded-lg overflow-hidden"
                    data-ocid={`race_info.faq.item.${i + 1}`}
                  >
                    <AccordionTrigger className="px-4 py-3 hover:bg-muted/40 text-left text-sm font-medium text-foreground [&[data-state=open]]:text-[#E8A835]">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-3 text-muted-foreground text-sm leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section
        className="py-16 bg-gradient-to-r from-[#0A1628] to-[#1A3A2A]"
        data-ocid="race_info.cta.section"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Ready to Run Malad Valley?
            </h2>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              Secure your spot before the June 14 race sells out. Only 500
              entries available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register"
                className="px-8 py-3 bg-[#E8A835] text-[#0A1628] font-bold rounded-lg hover:bg-[#F5C96A] transition-smooth"
                data-ocid="race_info.cta.register_button"
              >
                Register Now
              </a>
              <a
                href="/course"
                className="px-8 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-smooth"
                data-ocid="race_info.cta.course_button"
              >
                View Course
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
