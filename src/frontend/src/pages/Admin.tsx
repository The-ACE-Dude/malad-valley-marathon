import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BarChart2,
  Calendar,
  CheckCircle,
  DollarSign,
  Download,
  ExternalLink,
  Eye,
  GalleryHorizontalEnd,
  Heart,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Trash2,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import SlideshowManager from "./admin/SlideshowManager";

// ─── Types ───────────────────────────────────────────────────────────────────

type Section =
  | "dashboard"
  | "settings"
  | "fees"
  | "registrations"
  | "volunteers"
  | "email"
  | "analytics"
  | "merchandise"
  | "slideshow";

interface PricingTier {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  modifier: "flat" | "percent";
  amount: number;
}

interface DistancePricing {
  earlyBird: number;
  regular: number;
  lateRaceDay: number;
}

interface RegistrationRow {
  bib: string;
  name: string;
  email: string;
  distance: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  date: string;
  amount: number;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_REGISTRATIONS: RegistrationRow[] = [
  {
    bib: "001",
    name: "Sarah Mitchell",
    email: "sarah.m@email.com",
    distance: "Marathon",
    status: "Confirmed",
    date: "2025-01-15",
    amount: 125,
  },
  {
    bib: "002",
    name: "James Thornton",
    email: "jthornton@email.com",
    distance: "Half Marathon",
    status: "Confirmed",
    date: "2025-01-18",
    amount: 85,
  },
  {
    bib: "003",
    name: "Elena Rodriguez",
    email: "elena.r@email.com",
    distance: "Marathon",
    status: "Pending",
    date: "2025-02-01",
    amount: 125,
  },
  {
    bib: "004",
    name: "Marcus Webb",
    email: "mwebb@email.com",
    distance: "10K",
    status: "Confirmed",
    date: "2025-02-05",
    amount: 55,
  },
  {
    bib: "005",
    name: "Priya Nair",
    email: "priya.n@email.com",
    distance: "5K",
    status: "Confirmed",
    date: "2025-02-10",
    amount: 35,
  },
  {
    bib: "006",
    name: "Logan Carter",
    email: "lcarter@email.com",
    distance: "Half Marathon",
    status: "Cancelled",
    date: "2025-02-12",
    amount: 85,
  },
  {
    bib: "007",
    name: "Mei-Lin Zhang",
    email: "mzhang@email.com",
    distance: "Marathon",
    status: "Confirmed",
    date: "2025-02-20",
    amount: 125,
  },
  {
    bib: "008",
    name: "Devon Harper",
    email: "dharper@email.com",
    distance: "10K",
    status: "Pending",
    date: "2025-02-28",
    amount: 55,
  },
  {
    bib: "009",
    name: "Olivia Spencer",
    email: "ospencer@email.com",
    distance: "Marathon",
    status: "Confirmed",
    date: "2025-03-02",
    amount: 145,
  },
  {
    bib: "010",
    name: "Ryan Kowalski",
    email: "rkowalski@email.com",
    distance: "Half Marathon",
    status: "Confirmed",
    date: "2025-03-10",
    amount: 100,
  },
];

const MONTHLY_DATA = [
  { month: "Oct", registrations: 12 },
  { month: "Nov", registrations: 28 },
  { month: "Dec", registrations: 45 },
  { month: "Jan", registrations: 78 },
  { month: "Feb", registrations: 95 },
  { month: "Mar", registrations: 62 },
  { month: "Apr", registrations: 22 },
];

const DISTANCE_DATA = [
  { name: "Marathon", value: 45, color: "#E8A835" },
  { name: "Half", value: 30, color: "#2D5A27" },
  { name: "10K", value: 15, color: "#1B3A5C" },
  { name: "5K", value: 10, color: "#6B8CAE" },
];

const STATE_DATA = [
  { state: "Utah", runners: 154, percent: 45 },
  { state: "Idaho", runners: 103, percent: 30 },
  { state: "Montana", runners: 27, percent: 8 },
  { state: "Nevada", runners: 17, percent: 5 },
  { state: "Other", runners: 41, percent: 12 },
];

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: "t1",
    name: "Early Bird",
    startDate: "2024-10-01",
    endDate: "2025-02-28",
    modifier: "flat",
    amount: 0,
  },
  {
    id: "t2",
    name: "Regular",
    startDate: "2025-03-01",
    endDate: "2025-04-30",
    modifier: "flat",
    amount: 20,
  },
  {
    id: "t3",
    name: "Late Registration",
    startDate: "2025-05-01",
    endDate: "2025-06-10",
    modifier: "flat",
    amount: 40,
  },
  {
    id: "t4",
    name: "Race Day",
    startDate: "2025-06-11",
    endDate: "2025-06-14",
    modifier: "flat",
    amount: 60,
  },
];

const NAV_ITEMS: { id: Section; label: string; Icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "settings", label: "Race Settings", Icon: Settings },
  { id: "fees", label: "Entry Fees", Icon: DollarSign },
  { id: "registrations", label: "Registrations", Icon: Users },
  { id: "volunteers", label: "Volunteer Mgmt", Icon: Heart },
  { id: "email", label: "Email Announcements", Icon: Mail },
  { id: "analytics", label: "Analytics", Icon: BarChart2 },
  { id: "merchandise", label: "Merchandise", Icon: ShoppingBag },
  {
    id: "slideshow" as Section,
    label: "Slideshow",
    Icon: GalleryHorizontalEnd,
  },
];

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (email.includes("admin") && password === "admin123") {
        onLogin();
      } else {
        setError("Invalid credentials. Use the demo credentials shown above.");
      }
      setLoading(false);
    }, 600);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1628]">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E8A835]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#2D5A27]/10 rounded-full blur-3xl" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-sm mx-4"
      >
        <div className="bg-[#0D1F38] border border-white/10 rounded-2xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E8A835]/10 border border-[#E8A835]/30 mb-4">
              <span className="text-[#E8A835] font-black text-xl tracking-tight">
                MVM
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Admin Portal
            </h1>
            <p className="text-white/50 text-sm mt-1">Malad Valley Marathon</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="admin-email"
                className="text-white/70 text-xs uppercase tracking-wider"
              >
                Email
              </Label>
              <Input
                id="admin-email"
                type="email"
                placeholder="admin@maladvalleymarathon.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#E8A835]/50"
                data-ocid="admin.email_input"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="admin-password"
                className="text-white/70 text-xs uppercase tracking-wider"
              >
                Password
              </Label>
              <Input
                id="admin-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#E8A835]/50"
                data-ocid="admin.password_input"
                required
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-400 text-xs px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg"
                  data-ocid="admin.error_state"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#F5C96A] transition-colors duration-200 h-11"
              data-ocid="admin.submit_button"
            >
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 p-3 bg-white/5 rounded-lg border border-white/5">
            <p className="text-white/40 text-xs text-center leading-relaxed">
              Demo credentials:
              <br />
              <span className="text-[#E8A835]/70">
                admin@maladvalleymarathon.com
              </span>{" "}
              / <span className="text-[#E8A835]/70">admin123</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({
  active,
  onNavigate,
  onLogout,
}: {
  active: Section;
  onNavigate: (s: Section) => void;
  onLogout: () => void;
}) {
  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-[#0A1628] border-r border-white/10 flex-shrink-0">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#E8A835]/15 border border-[#E8A835]/30 flex items-center justify-center">
            <span className="text-[#E8A835] font-black text-xs">MVM</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">
              MVM Admin
            </p>
            <p className="text-white/40 text-[10px] leading-none mt-0.5">
              Race Management
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 py-3 px-3 space-y-0.5"
        aria-label="Admin navigation"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 text-left ${
                isActive
                  ? "bg-[#E8A835]/15 text-[#E8A835] border-l-2 border-[#E8A835] pl-[10px]"
                  : "text-white/60 hover:text-white/90 hover:bg-white/5"
              }`}
              data-ocid={`admin.nav_${id}`}
            >
              <Icon size={16} className="flex-shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
          data-ocid="admin.logout_button"
        >
          <LogOut size={16} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar({ section }: { section: Section }) {
  const label = NAV_ITEMS.find((n) => n.id === section)?.label ?? "Dashboard";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-background border-b border-border">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Admin
        </p>
        <h2 className="text-lg font-bold text-foreground">{label}</h2>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden sm:block text-xs text-muted-foreground">
          {today}
        </span>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8A835] hover:text-[#F5C96A] border border-[#E8A835]/30 hover:border-[#E8A835] px-3 py-1.5 rounded-lg transition-colors duration-200"
          data-ocid="admin.view_site_link"
        >
          <Eye size={13} />
          View Site
          <ExternalLink size={11} />
        </a>
      </div>
    </header>
  );
}

// ─── Section: Dashboard (overview) ───────────────────────────────────────────

function DashboardSection({
  onNavigate,
}: { onNavigate: (s: Section) => void }) {
  const daysUntil = Math.ceil(
    (new Date("2025-06-14").getTime() - Date.now()) / 86400000,
  );
  const stats = [
    {
      label: "Total Registrations",
      value: "342",
      icon: Users,
      color: "text-blue-400",
    },
    {
      label: "Total Revenue",
      value: "$38,450",
      icon: TrendingUp,
      color: "text-[#E8A835]",
    },
    {
      label: "Days Until Race",
      value: daysUntil > 0 ? `${daysUntil}` : "Race Day!",
      icon: Calendar,
      color: "text-green-400",
    },
    {
      label: "Capacity Filled",
      value: "68%",
      icon: Trophy,
      color: "text-purple-400",
    },
  ];
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-card border border-border rounded-xl p-4"
          >
            <div className={`${color} mb-2`}>
              <Icon size={20} />
            </div>
            <p className="text-2xl font-black text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("settings")}
          className="bg-card border border-border rounded-xl p-5 text-left hover:border-[#E8A835]/40 transition-colors duration-200"
          data-ocid="admin.dashboard.settings_card"
        >
          <Settings size={20} className="text-[#E8A835] mb-3" />
          <p className="font-bold text-foreground">Race Settings</p>
          <p className="text-sm text-muted-foreground mt-1">
            Update race date, location, course details, and contact info.
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("fees")}
          className="bg-card border border-border rounded-xl p-5 text-left hover:border-[#E8A835]/40 transition-colors duration-200"
          data-ocid="admin.dashboard.fees_card"
        >
          <DollarSign size={20} className="text-[#E8A835] mb-3" />
          <p className="font-bold text-foreground">Entry Fees</p>
          <p className="text-sm text-muted-foreground mt-1">
            Set tiered pricing by date — prices rise as the race approaches.
          </p>
        </button>
      </div>
    </div>
  );
}

// ─── Section: Race Settings ───────────────────────────────────────────────────

function RaceSettingsSection() {
  const [form, setForm] = useState({
    raceName: "Malad Valley Marathon",
    raceYear: "2025",
    raceDate: "2025-06-14",
    raceTime: "07:00",
    raceLocation: "Malad City, Idaho",
    venueAddress: "Malad City High School, 100 School Ln, Malad City, ID 83252",
    description:
      "A fast, scenic Boston-qualifying marathon through the beautiful Malad Valley.",
    marathonCap: 500,
    halfCap: 500,
    tenKCap: 300,
    fiveKCap: 300,
    usatfCert: "USATF 2024-ID-001-MVM",
    elevationDrop: 1800,
    courseType: "Point-to-Point",
    directorName: "John Whitmore",
    contactEmail: "info@maladvalleymarathon.com",
    contactPhone: "(208) 766-4900",
  });

  function update(k: keyof typeof form, v: string | number) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  function save() {
    toast.success("Race settings saved successfully!", {
      description: "Your changes have been applied.",
      icon: <CheckCircle size={16} />,
    });
  }

  return (
    <div className="p-6 max-w-3xl space-y-8">
      {/* Basic Info */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-4">
          Basic Information
        </h3>
        <div className="bg-card border border-border rounded-xl p-5 grid sm:grid-cols-2 gap-4">
          <Field label="Race Name" id="raceName">
            <Input
              value={form.raceName}
              onChange={(e) => update("raceName", e.target.value)}
              data-ocid="settings.race_name_input"
            />
          </Field>
          <Field label="Race Year" id="raceYear">
            <Input
              value={form.raceYear}
              onChange={(e) => update("raceYear", e.target.value)}
              data-ocid="settings.race_year_input"
            />
          </Field>
          <Field label="Race Date" id="raceDate">
            <Input
              type="date"
              value={form.raceDate}
              onChange={(e) => update("raceDate", e.target.value)}
              data-ocid="settings.race_date_input"
            />
          </Field>
          <Field label="Marathon Start Time" id="raceTime">
            <Input
              type="time"
              value={form.raceTime}
              onChange={(e) => update("raceTime", e.target.value)}
              data-ocid="settings.race_time_input"
            />
          </Field>
          <Field label="Race Location" id="raceLocation">
            <Input
              value={form.raceLocation}
              onChange={(e) => update("raceLocation", e.target.value)}
              data-ocid="settings.location_input"
            />
          </Field>
          <Field label="Venue / Start Address" id="venueAddress">
            <Input
              value={form.venueAddress}
              onChange={(e) => update("venueAddress", e.target.value)}
              data-ocid="settings.venue_input"
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Race Description / Tagline" id="description">
              <textarea
                id="description"
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                data-ocid="settings.description_textarea"
              />
            </Field>
          </div>
        </div>
      </section>

      {/* Capacities */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-4">
          Max Participants
        </h3>
        <div className="bg-card border border-border rounded-xl p-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Field label="Marathon" id="marathonCap">
            <Input
              type="number"
              value={form.marathonCap}
              onChange={(e) => update("marathonCap", Number(e.target.value))}
              data-ocid="settings.marathon_cap_input"
            />
          </Field>
          <Field label="Half Marathon" id="halfCap">
            <Input
              type="number"
              value={form.halfCap}
              onChange={(e) => update("halfCap", Number(e.target.value))}
              data-ocid="settings.half_cap_input"
            />
          </Field>
          <Field label="10K" id="tenKCap">
            <Input
              type="number"
              value={form.tenKCap}
              onChange={(e) => update("tenKCap", Number(e.target.value))}
              data-ocid="settings.tenk_cap_input"
            />
          </Field>
          <Field label="5K" id="fiveKCap">
            <Input
              type="number"
              value={form.fiveKCap}
              onChange={(e) => update("fiveKCap", Number(e.target.value))}
              data-ocid="settings.fivek_cap_input"
            />
          </Field>
        </div>
      </section>

      {/* Course Details */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-4">
          Course Details
        </h3>
        <div className="bg-card border border-border rounded-xl p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Field label="USATF Certification #" id="usatfCert">
            <Input
              value={form.usatfCert}
              onChange={(e) => update("usatfCert", e.target.value)}
              data-ocid="settings.usatf_input"
            />
          </Field>
          <Field label="Net Elevation Drop (ft)" id="elevationDrop">
            <Input
              type="number"
              value={form.elevationDrop}
              onChange={(e) => update("elevationDrop", Number(e.target.value))}
              data-ocid="settings.elevation_input"
            />
          </Field>
          <Field label="Course Type" id="courseType">
            <select
              id="courseType"
              value={form.courseType}
              onChange={(e) => update("courseType", e.target.value)}
              className="w-full px-3 py-2 text-sm bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="settings.course_type_select"
            >
              <option>Point-to-Point</option>
              <option>Loop</option>
              <option>Out-and-Back</option>
            </select>
          </Field>
        </div>
      </section>

      {/* Contact Info */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-4">
          Contact Information
        </h3>
        <div className="bg-card border border-border rounded-xl p-5 grid sm:grid-cols-3 gap-4">
          <Field label="Race Director Name" id="directorName">
            <Input
              value={form.directorName}
              onChange={(e) => update("directorName", e.target.value)}
              data-ocid="settings.director_input"
            />
          </Field>
          <Field label="Contact Email" id="contactEmail">
            <Input
              type="email"
              value={form.contactEmail}
              onChange={(e) => update("contactEmail", e.target.value)}
              data-ocid="settings.contact_email_input"
            />
          </Field>
          <Field label="Contact Phone" id="contactPhone">
            <Input
              type="tel"
              value={form.contactPhone}
              onChange={(e) => update("contactPhone", e.target.value)}
              data-ocid="settings.contact_phone_input"
            />
          </Field>
        </div>
      </section>

      <Button
        type="button"
        onClick={save}
        className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#F5C96A] transition-colors duration-200"
        data-ocid="settings.save_button"
      >
        Save Race Settings
      </Button>
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}

// ─── Section: Entry Fees ──────────────────────────────────────────────────────

type DistanceKey = "marathon" | "half" | "tenk" | "fivek";

const DISTANCE_LABELS: Record<DistanceKey, string> = {
  marathon: "Marathon",
  half: "Half Marathon",
  tenk: "10K",
  fivek: "5K",
};

function EntryFeesSection() {
  const [pricing, setPricing] = useState<Record<DistanceKey, DistancePricing>>({
    marathon: { earlyBird: 125, regular: 145, lateRaceDay: 165 },
    half: { earlyBird: 85, regular: 100, lateRaceDay: 115 },
    tenk: { earlyBird: 55, regular: 65, lateRaceDay: 75 },
    fivek: { earlyBird: 35, regular: 45, lateRaceDay: 55 },
  });

  const [tiers, setTiers] = useState<PricingTier[]>(DEFAULT_TIERS);

  function updatePrice(
    dist: DistanceKey,
    field: keyof DistancePricing,
    val: number,
  ) {
    setPricing((p) => ({ ...p, [dist]: { ...p[dist], [field]: val } }));
  }

  function updateTier(
    id: string,
    field: keyof PricingTier,
    val: string | number,
  ) {
    setTiers((ts) => ts.map((t) => (t.id === id ? { ...t, [field]: val } : t)));
  }

  function addTier() {
    const newId = `t${Date.now()}`;
    setTiers((ts) => [
      ...ts,
      {
        id: newId,
        name: "New Tier",
        startDate: "",
        endDate: "",
        modifier: "flat",
        amount: 0,
      },
    ]);
  }

  function removeTier(id: string) {
    setTiers((ts) => ts.filter((t) => t.id !== id));
  }

  function save() {
    toast.success("Entry fees saved!", {
      description: "Pricing tiers and base fees have been updated.",
    });
  }

  const distanceKeys = Object.keys(DISTANCE_LABELS) as DistanceKey[];

  // Build live preview
  const previewTierNames =
    tiers.length > 0
      ? tiers.map((t) => t.name)
      : ["Early Bird", "Regular", "Late"];
  const previewData = useMemo(() => {
    return distanceKeys.map((dk) => {
      const base = pricing[dk].earlyBird;
      return {
        label: DISTANCE_LABELS[dk],
        prices: tiers.map((tier) => {
          if (tier.modifier === "flat") return base + tier.amount;
          return Math.round(base * (1 + tier.amount / 100));
        }),
      };
    });
  }, [pricing, tiers, distanceKeys]);

  return (
    <div className="p-6 max-w-5xl space-y-8">
      {/* 1. Base pricing table */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-1">
          Base Pricing by Distance
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          These are the base prices used to calculate tiered pricing below.
        </p>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Distance
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Early Bird
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Regular
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Late / Race-Day
                  </th>
                </tr>
              </thead>
              <tbody>
                {distanceKeys.map((dk, i) => (
                  <tr key={dk} className={i % 2 === 1 ? "bg-muted/20" : ""}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {DISTANCE_LABELS[dk]}
                    </td>
                    {(
                      [
                        "earlyBird",
                        "regular",
                        "lateRaceDay",
                      ] as (keyof DistancePricing)[]
                    ).map((field) => (
                      <td key={field} className="px-4 py-2">
                        <div className="flex items-center gap-1">
                          <span className="text-muted-foreground text-xs">
                            $
                          </span>
                          <Input
                            type="number"
                            value={pricing[dk][field]}
                            onChange={(e) =>
                              updatePrice(dk, field, Number(e.target.value))
                            }
                            className="w-20 h-8 text-sm"
                            data-ocid={`fees.price_${dk}_${field}`}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Pricing tiers */}
      <section>
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835]">
            Price Increase Schedule
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addTier}
            className="gap-1.5 text-xs"
            data-ocid="fees.add_tier_button"
          >
            <Plus size={13} /> Add Tier
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          Prices automatically increase based on registration date. Each tier
          adds a flat amount or % to the Early Bird base price.
        </p>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {/* Desktop table */}
          <div className="overflow-x-auto hidden md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Tier Name
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Start Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    End Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Modifier
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Amount
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {tiers.map((tier, i) => (
                  <tr
                    key={tier.id}
                    className={i % 2 === 1 ? "bg-muted/20" : ""}
                  >
                    <td className="px-4 py-2">
                      <Input
                        value={tier.name}
                        onChange={(e) =>
                          updateTier(tier.id, "name", e.target.value)
                        }
                        className="h-8 text-sm w-36"
                        data-ocid={`fees.tier_name.${i + 1}`}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <Input
                        type="date"
                        value={tier.startDate}
                        onChange={(e) =>
                          updateTier(tier.id, "startDate", e.target.value)
                        }
                        className="h-8 text-sm w-36"
                        data-ocid={`fees.tier_start.${i + 1}`}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <Input
                        type="date"
                        value={tier.endDate}
                        onChange={(e) =>
                          updateTier(tier.id, "endDate", e.target.value)
                        }
                        className="h-8 text-sm w-36"
                        data-ocid={`fees.tier_end.${i + 1}`}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <select
                        value={tier.modifier}
                        onChange={(e) =>
                          updateTier(
                            tier.id,
                            "modifier",
                            e.target.value as "flat" | "percent",
                          )
                        }
                        className="h-8 px-2 text-sm bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                        data-ocid={`fees.tier_modifier.${i + 1}`}
                      >
                        <option value="flat">+ flat $</option>
                        <option value="percent">% increase</option>
                      </select>
                    </td>
                    <td className="px-4 py-2">
                      <Input
                        type="number"
                        value={tier.amount}
                        onChange={(e) =>
                          updateTier(tier.id, "amount", Number(e.target.value))
                        }
                        className="h-8 text-sm w-20"
                        data-ocid={`fees.tier_amount.${i + 1}`}
                      />
                    </td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => removeTier(tier.id)}
                        className="text-muted-foreground hover:text-red-400 transition-colors duration-150"
                        data-ocid={`fees.tier_delete.${i + 1}`}
                        aria-label={`Delete tier ${tier.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-border">
            {tiers.map((tier, i) => (
              <div key={tier.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Input
                    value={tier.name}
                    onChange={(e) =>
                      updateTier(tier.id, "name", e.target.value)
                    }
                    className="h-8 text-sm w-40"
                  />
                  <button
                    type="button"
                    onClick={() => removeTier(tier.id)}
                    className="text-muted-foreground hover:text-red-400 transition-colors"
                    aria-label={`Delete tier ${i + 1}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Start
                    </Label>
                    <Input
                      type="date"
                      value={tier.startDate}
                      onChange={(e) =>
                        updateTier(tier.id, "startDate", e.target.value)
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      End
                    </Label>
                    <Input
                      type="date"
                      value={tier.endDate}
                      onChange={(e) =>
                        updateTier(tier.id, "endDate", e.target.value)
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live preview */}
      <section>
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#E8A835] mb-1">
          Pricing Preview
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Live preview based on your current tiers and base prices.
        </p>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Distance
                  </th>
                  {previewTierNames.map((name) => (
                    <th
                      key={name}
                      className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.map(({ label, prices }, i) => (
                  <tr key={label} className={i % 2 === 1 ? "bg-muted/20" : ""}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {label}
                    </td>
                    {prices.map((p) => (
                      <td
                        key={`price-tier-${p}`}
                        className="px-4 py-3 text-foreground font-mono"
                      >
                        ${p}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Button
        type="button"
        onClick={save}
        className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#F5C96A] transition-colors duration-200"
        data-ocid="fees.save_button"
      >
        Save Entry Fees
      </Button>
    </div>
  );
}

// ─── Section: Registrations ───────────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  Confirmed: "bg-green-500/15 text-green-400 border border-green-500/20",
  Pending: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20",
  Cancelled: "bg-red-500/15 text-red-400 border border-red-500/20",
};

function RegistrationsSection() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [distanceFilter, setDistanceFilter] = useState("All");

  const filtered = MOCK_REGISTRATIONS.filter((r) => {
    const matchSearch =
      search === "" ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.bib.includes(search);
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchDist = distanceFilter === "All" || r.distance === distanceFilter;
    return matchSearch && matchStatus && matchDist;
  });

  const stats = {
    total: MOCK_REGISTRATIONS.length,
    revenue: MOCK_REGISTRATIONS.reduce((a, r) => a + r.amount, 0),
    marathonPct: Math.round(
      (MOCK_REGISTRATIONS.filter((r) => r.distance === "Marathon").length / 5) *
        10,
    ),
    halfPct: Math.round(
      (MOCK_REGISTRATIONS.filter((r) => r.distance === "Half Marathon").length /
        5) *
        10,
    ),
  };

  return (
    <div className="p-6 space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Registered", value: stats.total },
          {
            label: "Revenue (sample)",
            value: `$${stats.revenue.toLocaleString()}`,
          },
          { label: "Marathon Sold", value: `${stats.marathonPct}%` },
          { label: "Half Sold", value: `${stats.halfPct}%` },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-card border border-border rounded-xl p-4"
          >
            <p className="text-xl font-black text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search name or bib..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-9 text-sm"
            data-ocid="registrations.search_input"
          />
        </div>
        {["All", "Confirmed", "Pending", "Cancelled"].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
              statusFilter === s
                ? "bg-[#E8A835]/20 text-[#E8A835] border border-[#E8A835]/40"
                : "bg-muted/40 text-muted-foreground hover:bg-muted border border-transparent"
            }`}
            data-ocid={`registrations.status_filter.${s.toLowerCase()}`}
          >
            {s}
          </button>
        ))}
        {["All", "Marathon", "Half Marathon", "10K", "5K"].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDistanceFilter(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
              distanceFilter === d
                ? "bg-primary/20 text-primary border border-primary/40"
                : "bg-muted/40 text-muted-foreground hover:bg-muted border border-transparent"
            }`}
            data-ocid={`registrations.distance_filter.${d.toLowerCase().replace(" ", "_")}`}
          >
            {d}
          </button>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="gap-1.5 text-xs ml-auto"
          data-ocid="registrations.export_button"
        >
          <Download size={13} /> Export CSV
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {[
                  "Bib",
                  "Name",
                  "Email",
                  "Distance",
                  "Status",
                  "Date",
                  "Amount",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((r, i) => (
                <tr
                  key={r.bib}
                  className="hover:bg-muted/30 transition-colors duration-100"
                  data-ocid={`registrations.item.${i + 1}`}
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {r.bib}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                    {r.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    {r.email}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{r.distance}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_COLORS[r.status]}`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {r.date}
                  </td>
                  <td className="px-4 py-3 font-mono">${r.amount}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => toast.info(`Viewing ${r.name}`)}
                        className="px-2 py-1 text-[10px] font-medium rounded bg-muted/60 hover:bg-muted text-foreground transition-colors"
                        data-ocid={`registrations.view.${i + 1}`}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toast.success(`Email resent to ${r.email}`)
                        }
                        className="px-2 py-1 text-[10px] font-medium rounded bg-muted/60 hover:bg-muted text-foreground transition-colors"
                        data-ocid={`registrations.resend.${i + 1}`}
                      >
                        Resend
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div
            className="text-center py-12 text-muted-foreground text-sm"
            data-ocid="registrations.empty_state"
          >
            No registrations match your filters.
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Section: Analytics ───────────────────────────────────────────────────────

function AnalyticsSection() {
  const daysUntil = Math.ceil(
    (new Date("2025-06-14").getTime() - Date.now()) / 86400000,
  );
  const stats = [
    { label: "Total Registrations", value: "342", sub: "+12% vs last year" },
    { label: "Total Revenue", value: "$38,450", sub: "Early bird season" },
    {
      label: "Days Until Race",
      value: daysUntil > 0 ? `${daysUntil}` : "Today!",
      sub: "June 14, 2025",
    },
    {
      label: "Capacity Filled",
      value: "68%",
      sub: "342 of 500 marathon spots",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub }) => (
          <div
            key={label}
            className="bg-card border border-border rounded-xl p-4"
          >
            <p className="text-2xl font-black text-foreground">{value}</p>
            <p className="text-xs font-medium text-muted-foreground mt-0.5">
              {label}
            </p>
            <p className="text-[10px] text-[#E8A835] mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h4 className="text-sm font-bold text-foreground mb-4">
            Registrations by Month
          </h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_DATA} barCategoryGap="30%">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(var(--border))"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="registrations"
                fill="#E8A835"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h4 className="text-sm font-bold text-foreground mb-4">
            Registrations by Distance
          </h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={DISTANCE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {DISTANCE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(value) => [`${value}%`, ""]}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{ fontSize: 12 }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* State breakdown */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h4 className="text-sm font-bold text-foreground">
            Top States by Registration
          </h4>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                State
              </th>
              <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Runners
              </th>
              <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Share
              </th>
              <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Bar
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {STATE_DATA.map(({ state, runners, percent }, i) => (
              <tr key={state} className={i % 2 === 1 ? "bg-muted/10" : ""}>
                <td className="px-5 py-3 font-medium text-foreground">
                  {state}
                </td>
                <td className="px-5 py-3 font-mono">{runners}</td>
                <td className="px-5 py-3 text-muted-foreground">{percent}%</td>
                <td className="px-5 py-3 w-40">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E8A835] rounded-full"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Placeholder section ──────────────────────────────────────────────────────

function PlaceholderSection({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 flex items-center justify-center min-h-64">
      <div className="text-center max-w-sm">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-5">
          <Icon size={28} className="text-muted-foreground" />
        </div>
        <h3 className="font-bold text-foreground text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
        <div className="mt-5 inline-block px-4 py-2 rounded-lg bg-muted/60 text-xs font-medium text-muted-foreground border border-border">
          Coming in a future update
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Shell ──────────────────────────────────────────────────────────

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeSection, setActiveSection] = useState<Section>("settings");

  const content = {
    dashboard: <DashboardSection onNavigate={setActiveSection} />,
    settings: <RaceSettingsSection />,
    fees: <EntryFeesSection />,
    registrations: <RegistrationsSection />,
    analytics: <AnalyticsSection />,
    volunteers: (
      <PlaceholderSection
        icon={Heart}
        title="Volunteer Management"
        description="Coordinate aid station volunteers, group sign-ups, and school/nonprofit partnerships."
      />
    ),
    email: (
      <PlaceholderSection
        icon={Mail}
        title="Email Announcements"
        description="Send race updates, newsletters, and announcements to registered participants."
      />
    ),
    merchandise: (
      <PlaceholderSection
        icon={ShoppingBag}
        title="Merchandise Management"
        description="Manage t-shirt inventory, sizes, add-ons, and merchandise fulfillment."
      />
    ),
    slideshow: <SlideshowManager />,
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        active={activeSection}
        onNavigate={setActiveSection}
        onLogout={onLogout}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar section={activeSection} />
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {content[activeSection]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// ─── Root export ──────────────────────────────────────────────────────────────

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!isLoggedIn ? (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <LoginScreen onLogin={() => setIsLoggedIn(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AdminDashboard onLogout={() => setIsLoggedIn(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
