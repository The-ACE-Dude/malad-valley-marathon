import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Check,
  CheckCircle2,
  Download,
  Eye,
  Users,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const audienceStats = [
  { value: "500+", label: "Race Participants", icon: Users },
  { value: "2,000+", label: "Spectators & Supporters", icon: Eye },
  { value: "15,000+", label: "Digital Reach", icon: Wifi },
  { value: "3 Days", label: "of Exposure (Fri–Sun)", icon: Calendar },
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
      "Private VIP area with catering",
    ],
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
      "5 complimentary race entries",
    ],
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
      "2 complimentary race entries",
    ],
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
      "1 complimentary race entry",
    ],
  },
];

const benefitsMatrix = [
  {
    benefit: "Named title rights",
    title: true,
    gold: false,
    silver: false,
    community: false,
  },
  {
    benefit: "Finisher medal logo",
    title: true,
    gold: false,
    silver: false,
    community: false,
  },
  {
    benefit: "Timing bib logo",
    title: true,
    gold: false,
    silver: false,
    community: false,
  },
  {
    benefit: "Race shirt logo",
    title: true,
    gold: true,
    silver: false,
    community: false,
  },
  {
    benefit: "Finish line booth",
    title: "20×20",
    gold: "10×10",
    silver: "10×10",
    community: false,
  },
  {
    benefit: "PA announcements",
    title: true,
    gold: true,
    silver: false,
    community: false,
  },
  {
    benefit: "Live stream lower-third",
    title: true,
    gold: false,
    silver: false,
    community: false,
  },
  {
    benefit: "Email logo inclusion",
    title: true,
    gold: true,
    silver: true,
    community: true,
  },
  {
    benefit: "Social media post",
    title: true,
    gold: true,
    silver: false,
    community: false,
  },
  {
    benefit: "VIP area access",
    title: true,
    gold: false,
    silver: false,
    community: false,
  },
  {
    benefit: "Comp race entries",
    title: "10",
    gold: "5",
    silver: "2",
    community: "1",
  },
];

const demographics = [
  { label: "Male / Female Split", value: "68% / 32%" },
  { label: "Average Participant Age", value: "38 years" },
  { label: "Average Household Income", value: "$85,000+" },
  { label: "Primary Markets", value: "Utah 45% · Idaho 30% · Other West 25%" },
  { label: "Travel >50 Miles to Race", value: "78%" },
  { label: "BQ-Focused Athletes", value: "52%" },
];

const barData = [
  { label: "Utah", value: 45, color: "#E8A835" },
  { label: "Idaho", value: 30, color: "#2D6A4A" },
  { label: "Other West", value: 25, color: "#1E40AF" },
];

const genderData = [
  { label: "Male", value: 68, color: "#E8A835" },
  { label: "Female", value: 32, color: "#2D6A4A" },
];

const levelOptions = [
  "Title Sponsor ($10,000)",
  "Gold Sponsor ($5,000)",
  "Silver Sponsor ($2,500)",
  "Community Sponsor ($500)",
  "Other / Custom",
];

interface ContactForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  level: string;
  message: string;
}

function MatrixCell({ value }: { value: boolean | string }) {
  if (value === false)
    return <span className="text-muted-foreground/40 text-lg">—</span>;
  if (value === true)
    return <Check className="w-4 h-4 text-[#E8A835] mx-auto" />;
  return <span className="text-foreground text-xs font-semibold">{value}</span>;
}

export default function Sponsors() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    company: "",
    email: "",
    phone: "",
    level: "",
    message: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactForm, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<Record<keyof ContactForm, string>> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.company.trim()) e.company = "Company is required";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      e.email = "Valid email required";
    if (!form.level) e.level = "Please select a sponsorship level";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const field = (key: keyof ContactForm) => ({
    value: form[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
    },
  });

  return (
    <>
      {/* HERO */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden bg-[#0A1628]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D2040] to-[#1A3A2A] opacity-90" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, rgba(232,168,53,0.14) 0%, transparent 60%), radial-gradient(circle at 20% 40%, rgba(26,58,42,0.3) 0%, transparent 60%)",
          }}
        />
        <motion.div
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#E8A835] text-sm font-semibold tracking-widest uppercase mb-3">
            Partner With Us
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Become a Sponsor
          </h1>
          <p className="text-white/70 text-lg mt-3 max-w-xl mx-auto">
            Partner with Idaho's fastest-growing marathon and reach serious
            endurance athletes.
          </p>
        </motion.div>
      </section>

      {/* WHY SPONSOR STATS */}
      <section className="bg-background py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {audienceStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E8A835]/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-[#E8A835]" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-[#E8A835] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wide leading-snug">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPONSORSHIP TIERS */}
      <section className="bg-muted/20 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <SectionHeader
              title="Sponsorship Packages"
              subtitle="Four tiers to fit every budget and visibility goal."
              centered
            />
          </motion.div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                data-ocid={`sponsors.tier.item.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                className={`relative bg-gradient-to-br ${tier.color} border ${tier.borderColor} rounded-2xl p-6 flex flex-col ${
                  tier.highlight
                    ? "shadow-[0_0_40px_rgba(232,168,53,0.18)] ring-1 ring-[#E8A835]/30"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${tier.badgeColor}`}
                  >
                    {tier.badge}
                  </span>
                  {tier.highlight && (
                    <span className="text-xs text-[#E8A835] font-semibold">
                      Best Value
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {tier.name}
                </h3>
                <div className="text-3xl font-bold text-[#E8A835] mb-2">
                  {tier.price}
                </div>
                <p className="text-muted-foreground text-xs mb-5 leading-relaxed">
                  {tier.tagline}
                </p>
                <ul className="space-y-2.5 flex-1">
                  {tier.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs text-muted-foreground"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E8A835] flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  data-ocid={`sponsors.tier_cta.item.${i + 1}`}
                  className={`mt-6 block text-center py-2.5 rounded-lg text-sm font-semibold transition-smooth ${
                    tier.highlight
                      ? "bg-[#E8A835] text-[#0A1628] hover:bg-[#d4952d]"
                      : "border border-[#E8A835]/40 text-[#E8A835] hover:bg-[#E8A835]/10"
                  }`}
                >
                  Get Started
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS MATRIX */}
      <section className="bg-background py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <SectionHeader
              title="Benefits at a Glance"
              subtitle="See exactly what's included in each sponsorship tier."
              centered
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="overflow-x-auto"
          >
            <table
              data-ocid="sponsors.benefits_table"
              className="w-full text-sm border-collapse"
            >
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 pr-6 text-muted-foreground font-medium text-xs uppercase tracking-wide">
                    Benefit
                  </th>
                  {["Title", "Gold", "Silver", "Community"].map((col) => (
                    <th
                      key={col}
                      className="text-center py-3 px-4 text-foreground font-bold text-xs uppercase tracking-wide"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {benefitsMatrix.map((row, i) => (
                  <tr
                    key={row.benefit}
                    className={`border-b border-border/50 transition-smooth hover:bg-muted/20 ${
                      i % 2 === 0 ? "" : "bg-muted/10"
                    }`}
                  >
                    <td className="py-3 pr-6 text-sm text-muted-foreground">
                      {row.benefit}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <MatrixCell value={row.title} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <MatrixCell value={row.gold} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <MatrixCell value={row.silver} />
                    </td>
                    <td className="py-3 px-4 text-center">
                      <MatrixCell value={row.community} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* AUDIENCE DEMOGRAPHICS */}
      <section className="bg-muted/20 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <SectionHeader
              title="Audience Demographics"
              subtitle="Reach serious, high-income endurance athletes from across the western United States."
              centered
            />
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {demographics.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 py-3 border-b border-border/50"
                >
                  <span className="text-sm text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-foreground text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Visual charts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Market breakdown bar chart */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">
                  Primary Markets
                </h4>
                <div className="space-y-3">
                  {barData.map((bar, i) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{bar.label}</span>
                        <span
                          className="font-semibold"
                          style={{ color: bar.color }}
                        >
                          {bar.value}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: bar.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.value}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: i * 0.15,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gender chart */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">
                  Gender Split
                </h4>
                <div className="space-y-3">
                  {genderData.map((bar, i) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{bar.label}</span>
                        <span
                          className="font-semibold"
                          style={{ color: bar.color }}
                        >
                          {bar.value}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: bar.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.value}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.8,
                            delay: i * 0.15,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BQ highlight */}
              <div className="bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-xl p-5">
                <div className="text-3xl font-bold text-[#E8A835] mb-1">
                  52%
                </div>
                <div className="text-sm text-foreground font-medium">
                  BQ-Focused Athletes
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Serious athletes with higher training budgets and disposable
                  income
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT & DOWNLOAD */}
      <section id="contact" className="bg-[#0A1628] py-20">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <div className="w-12 h-1 bg-[#E8A835] rounded mb-4 mx-auto" />
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Ready to Partner With Us?
            </h2>
            <p className="text-white/60 text-base mt-2">
              2025 sponsorship opportunities are limited. Secure your position
              today.
            </p>
          </motion.div>

          {/* Download CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button
              type="button"
              data-ocid="sponsors.download_prospectus.button"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#E8A835] text-[#0A1628] font-bold text-sm hover:bg-[#d4952d] transition-smooth"
            >
              <Download className="w-4 h-4" />
              Download Sponsor Prospectus (PDF)
            </button>
            <a
              href="mailto:sponsorships@maladvalleymarathon.com"
              data-ocid="sponsors.email.link"
              className="text-[#E8A835] text-sm font-medium hover:underline"
            >
              sponsorships@maladvalleymarathon.com
            </a>
          </motion.div>

          {/* Contact form */}
          {submitted ? (
            <motion.div
              data-ocid="sponsors.success_state"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-white/5 border border-[#E8A835]/30 rounded-2xl p-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#E8A835]/15 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-[#E8A835]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Message Received!
              </h3>
              <p className="text-white/60 text-sm">
                We'll be in touch with you at{" "}
                <span className="text-[#E8A835]">{form.email}</span> within 2
                business days.
              </p>
            </motion.div>
          ) : (
            <motion.form
              data-ocid="sponsors.contact_form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-white/80">
                    Name <span className="text-[#E8A835]">*</span>
                  </Label>
                  <Input
                    id="name"
                    data-ocid="sponsors.name.input"
                    placeholder="Alex Johnson"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60"
                    {...field("name")}
                  />
                  {errors.name && (
                    <p
                      data-ocid="sponsors.name.field_error"
                      className="text-red-400 text-xs"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company" className="text-white/80">
                    Company <span className="text-[#E8A835]">*</span>
                  </Label>
                  <Input
                    id="company"
                    data-ocid="sponsors.company.input"
                    placeholder="Acme Corp"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60"
                    {...field("company")}
                  />
                  {errors.company && (
                    <p
                      data-ocid="sponsors.company.field_error"
                      className="text-red-400 text-xs"
                    >
                      {errors.company}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="s-email" className="text-white/80">
                    Email <span className="text-[#E8A835]">*</span>
                  </Label>
                  <Input
                    id="s-email"
                    type="email"
                    data-ocid="sponsors.email.input"
                    placeholder="alex@company.com"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60"
                    {...field("email")}
                  />
                  {errors.email && (
                    <p
                      data-ocid="sponsors.email.field_error"
                      className="text-red-400 text-xs"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="s-phone" className="text-white/80">
                    Phone
                  </Label>
                  <Input
                    id="s-phone"
                    type="tel"
                    data-ocid="sponsors.phone.input"
                    placeholder="(208) 555-0100"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60"
                    {...field("phone")}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/80">
                  Sponsorship Level Interest{" "}
                  <span className="text-[#E8A835]">*</span>
                </Label>
                <Select
                  value={form.level}
                  onValueChange={(v) => {
                    setForm((f) => ({ ...f, level: v }));
                    if (errors.level)
                      setErrors((e) => ({ ...e, level: undefined }));
                  }}
                >
                  <SelectTrigger
                    data-ocid="sponsors.level.select"
                    className="bg-white/10 border-white/20 text-white"
                  >
                    <SelectValue placeholder="Select a tier..." />
                  </SelectTrigger>
                  <SelectContent>
                    {levelOptions.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.level && (
                  <p
                    data-ocid="sponsors.level.field_error"
                    className="text-red-400 text-xs"
                  >
                    {errors.level}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="s-message" className="text-white/80">
                  Message
                </Label>
                <Textarea
                  id="s-message"
                  data-ocid="sponsors.message.textarea"
                  placeholder="Tell us about your organization and goals for this sponsorship..."
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#E8A835]/60 resize-none"
                  {...field("message")}
                />
              </div>
              <Button
                type="submit"
                data-ocid="sponsors.submit_button"
                className="w-full bg-[#E8A835] hover:bg-[#d4952d] text-[#0A1628] font-bold py-3 text-base transition-smooth"
              >
                Send Sponsorship Inquiry
              </Button>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
