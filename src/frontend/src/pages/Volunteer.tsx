import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Coffee,
  Droplets,
  Eye,
  Flag,
  Heart,
  MapPin,
  Medal,
  Shirt,
  Star,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const stats = [
  { value: "120+", label: "Volunteers per Race" },
  { value: "13", label: "Aid Stations" },
  { value: "500+", label: "Runners Served" },
  { value: "100%", label: "Community-Powered" },
];

const roles = [
  {
    icon: Users,
    title: "Aid Station Captain",
    description:
      "Lead a team of 4–6 volunteers, coordinate supplies, ensure runner safety at your station.",
    time: "6:00 AM – 2:00 PM",
    groupSize: "Leads 4–6 people",
  },
  {
    icon: Droplets,
    title: "Aid Station Crew",
    description:
      "Serve water, Gatorade, and fuel to runners. Cheer loudly — your energy matters.",
    time: "6:30 AM – 1:00 PM",
    groupSize: "4–6 per station",
  },
  {
    icon: MapPin,
    title: "Course Marshal",
    description:
      "Guide runners at key turns and ensure safety at road crossings. Critical role.",
    time: "5:30 AM – 1:00 PM",
    groupSize: "1–2 per crossing",
  },
  {
    icon: Medal,
    title: "Finish Line Crew",
    description:
      "Help finishers cross the line, distribute medals, mylar blankets, and recovery food.",
    time: "8:00 AM – 3:00 PM",
    groupSize: "8–12 people",
  },
  {
    icon: ClipboardList,
    title: "Registration / Packet Pickup",
    description:
      "Check in runners Friday night and Saturday morning, distribute race bibs and swag bags.",
    time: "Fri 3–7 PM / Sat 5–7 AM",
    groupSize: "4–6 people",
  },
  {
    icon: Flag,
    title: "Start Corral",
    description:
      "Organize runners by wave, manage corral access, and create an electric start-line atmosphere.",
    time: "5:00 AM – 8:00 AM",
    groupSize: "4–6 people",
  },
];

const perks = [
  { icon: Medal, text: "Free race entry for the following year" },
  { icon: Shirt, text: "Official Malad Valley Marathon volunteer t-shirt" },
  { icon: Coffee, text: "Volunteer appreciation breakfast & lunch" },
  { icon: Star, text: "Volunteer recognition ceremony at awards" },
  { icon: Eye, text: "Behind-the-scenes race experience" },
  { icon: Heart, text: "Community impact — 100% volunteer-powered race" },
];

const groupTypes = [
  {
    title: "Schools",
    description:
      "Earn community service hours. We provide official volunteer documentation for all students.",
    color: "from-blue-900/30 to-blue-900/10",
  },
  {
    title: "Churches & Faith Communities",
    description:
      "Serve your community together on race day. A meaningful way to give back as a group.",
    color: "from-purple-900/30 to-purple-900/10",
  },
  {
    title: "Nonprofits",
    description:
      "Table and booth space available at the finish line for qualifying nonprofits who volunteer.",
    color: "from-green-900/30 to-green-900/10",
  },
  {
    title: "Corporate Teams",
    description:
      "Team building meets community service. An outstanding employee engagement activity.",
    color: "from-amber-900/30 to-amber-900/10",
  },
];

const shirtSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const roleOptions = [
  "Aid Station Captain",
  "Aid Station Crew",
  "Course Marshal",
  "Finish Line Crew",
  "Registration / Packet Pickup",
  "Start Corral",
  "Flexible — Assign me where needed",
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  availability: string;
  shirtSize: string;
  isGroup: boolean;
  groupName: string;
  groupSize: string;
  notes: string;
  agreeToTerms: boolean;
}

export default function Volunteer() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "",
    availability: "",
    shirtSize: "",
    isGroup: false,
    groupName: "",
    groupSize: "",
    notes: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      newErrors.email = "Valid email is required";
    if (!form.role) newErrors.role = "Please select a volunteer role";
    if (!form.availability)
      newErrors.availability = "Please select your availability";
    if (!form.shirtSize) newErrors.shirtSize = "Please select a shirt size";
    if (!form.agreeToTerms)
      newErrors.agreeToTerms = "You must agree to volunteer";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const field = (key: keyof FormData) => ({
    value: form[key] as string,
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
              "radial-gradient(circle at 30% 50%, rgba(232,168,53,0.12) 0%, transparent 60%), radial-gradient(circle at 70% 30%, rgba(26,58,42,0.3) 0%, transparent 60%)",
          }}
        />
        <motion.div
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#E8A835] text-sm font-semibold tracking-widest uppercase mb-3">
            Join the Team
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Volunteer
          </h1>
          <p className="text-white/70 text-lg mt-3 max-w-xl mx-auto">
            Be part of Idaho's premier marathon. Every race runs on volunteers.
          </p>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="bg-background py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-[#E8A835] mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER ROLES */}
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
              title="Volunteer Opportunities"
              subtitle="Find the role that fits your energy and availability."
              centered
            />
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role, i) => {
              const Icon = role.icon;
              return (
                <motion.div
                  key={role.title}
                  data-ocid={`volunteer.role.item.${i + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="bg-card border border-border rounded-xl p-6 hover:border-[#E8A835]/40 transition-smooth group"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#E8A835]/10 flex items-center justify-center mb-4 group-hover:bg-[#E8A835]/20 transition-smooth">
                    <Icon className="w-5 h-5 text-[#E8A835]" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    {role.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {role.description}
                  </p>
                  <div className="flex flex-col gap-1 border-t border-border pt-4">
                    <span className="text-xs text-[#E8A835] font-medium">
                      ⏱ {role.time}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      👥 {role.groupSize}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VOLUNTEER PERKS */}
      <section className="bg-[#0A1628] py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="w-12 h-1 bg-[#E8A835] rounded mb-4 mx-auto" />
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Why Volunteer?
            </h2>
            <p className="text-white/60 text-lg mt-2">
              Great perks and an even better experience.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.text}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-5 hover:border-[#E8A835]/30 transition-smooth"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#E8A835]/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#E8A835]" />
                  </div>
                  <span className="text-white/85 text-sm leading-relaxed">
                    {perk.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNUP FORM */}
      <section className="bg-background py-20">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <SectionHeader
              title="Sign Up to Volunteer"
              subtitle="We'll confirm your spot via email within 48 hours."
              centered
            />
          </motion.div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                data-ocid="volunteer.success_state"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-card border border-[#E8A835]/30 rounded-2xl p-10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#E8A835]/15 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-[#E8A835]" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  You're Signed Up!
                </h3>
                <p className="text-muted-foreground text-base mb-1">
                  Thank you,{" "}
                  <span className="text-foreground font-semibold">
                    {form.firstName}
                  </span>
                  !
                </p>
                <p className="text-muted-foreground text-sm">
                  We'll send a confirmation to{" "}
                  <span className="text-[#E8A835]">{form.email}</span> within 48
                  hours.
                </p>
                <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
                  Role: <span className="text-foreground">{form.role}</span> ·
                  Date:{" "}
                  <span className="text-foreground">{form.availability}</span>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                data-ocid="volunteer.form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-card border border-border rounded-2xl p-8 space-y-6"
              >
                {/* Name row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName">
                      First Name <span className="text-[#E8A835]">*</span>
                    </Label>
                    <Input
                      id="firstName"
                      data-ocid="volunteer.first_name.input"
                      placeholder="Jane"
                      {...field("firstName")}
                    />
                    {errors.firstName && (
                      <p
                        data-ocid="volunteer.first_name.field_error"
                        className="text-destructive text-xs"
                      >
                        {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName">
                      Last Name <span className="text-[#E8A835]">*</span>
                    </Label>
                    <Input
                      id="lastName"
                      data-ocid="volunteer.last_name.input"
                      placeholder="Smith"
                      {...field("lastName")}
                    />
                    {errors.lastName && (
                      <p
                        data-ocid="volunteer.last_name.field_error"
                        className="text-destructive text-xs"
                      >
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Contact row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">
                      Email <span className="text-[#E8A835]">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="volunteer.email.input"
                      placeholder="jane@example.com"
                      {...field("email")}
                    />
                    {errors.email && (
                      <p
                        data-ocid="volunteer.email.field_error"
                        className="text-destructive text-xs"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      data-ocid="volunteer.phone.input"
                      placeholder="(208) 555-0100"
                      {...field("phone")}
                    />
                  </div>
                </div>

                {/* Role */}
                <div className="space-y-1.5">
                  <Label>
                    Volunteer Role Preference{" "}
                    <span className="text-[#E8A835]">*</span>
                  </Label>
                  <Select
                    value={form.role}
                    onValueChange={(v) => {
                      setForm((f) => ({ ...f, role: v }));
                      if (errors.role)
                        setErrors((e) => ({ ...e, role: undefined }));
                    }}
                  >
                    <SelectTrigger data-ocid="volunteer.role.select">
                      <SelectValue placeholder="Select a role..." />
                    </SelectTrigger>
                    <SelectContent>
                      {roleOptions.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p
                      data-ocid="volunteer.role.field_error"
                      className="text-destructive text-xs"
                    >
                      {errors.role}
                    </p>
                  )}
                </div>

                {/* Availability */}
                <div className="space-y-2.5">
                  <Label>
                    Available Date <span className="text-[#E8A835]">*</span>
                  </Label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {[
                      {
                        value: "Friday June 13 only",
                        label: "Friday, June 13",
                      },
                      {
                        value: "Saturday June 14 only",
                        label: "Saturday, June 14",
                      },
                      { value: "Both days", label: "Both Days" },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        data-ocid={`volunteer.availability.${opt.value.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
                        className={`flex items-center gap-2.5 px-4 py-3 rounded-lg border cursor-pointer transition-smooth ${
                          form.availability === opt.value
                            ? "border-[#E8A835] bg-[#E8A835]/10 text-foreground"
                            : "border-border hover:border-[#E8A835]/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="availability"
                          value={opt.value}
                          checked={form.availability === opt.value}
                          onChange={() => {
                            setForm((f) => ({ ...f, availability: opt.value }));
                            if (errors.availability)
                              setErrors((e) => ({
                                ...e,
                                availability: undefined,
                              }));
                          }}
                          className="accent-[#E8A835]"
                        />
                        <span className="text-sm font-medium">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.availability && (
                    <p
                      data-ocid="volunteer.availability.field_error"
                      className="text-destructive text-xs"
                    >
                      {errors.availability}
                    </p>
                  )}
                </div>

                {/* Shirt size */}
                <div className="space-y-1.5">
                  <Label>
                    Shirt Size <span className="text-[#E8A835]">*</span>
                  </Label>
                  <Select
                    value={form.shirtSize}
                    onValueChange={(v) => {
                      setForm((f) => ({ ...f, shirtSize: v }));
                      if (errors.shirtSize)
                        setErrors((e) => ({ ...e, shirtSize: undefined }));
                    }}
                  >
                    <SelectTrigger data-ocid="volunteer.shirt_size.select">
                      <SelectValue placeholder="Select size..." />
                    </SelectTrigger>
                    <SelectContent>
                      {shirtSizes.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.shirtSize && (
                    <p
                      data-ocid="volunteer.shirt_size.field_error"
                      className="text-destructive text-xs"
                    >
                      {errors.shirtSize}
                    </p>
                  )}
                </div>

                {/* Group toggle */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="isGroup"
                      data-ocid="volunteer.is_group.checkbox"
                      checked={form.isGroup}
                      onCheckedChange={(v) =>
                        setForm((f) => ({ ...f, isGroup: !!v }))
                      }
                    />
                    <Label
                      htmlFor="isGroup"
                      className="cursor-pointer text-sm font-normal"
                    >
                      I'm volunteering as part of a group or organization
                    </Label>
                  </div>
                  <AnimatePresence>
                    {form.isGroup && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="grid sm:grid-cols-2 gap-4 pt-2">
                          <div className="space-y-1.5">
                            <Label htmlFor="groupName">
                              Group / Organization Name
                            </Label>
                            <Input
                              id="groupName"
                              data-ocid="volunteer.group_name.input"
                              placeholder="Malad High School"
                              {...field("groupName")}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="groupSize">
                              Approximate Group Size
                            </Label>
                            <Input
                              id="groupSize"
                              type="number"
                              data-ocid="volunteer.group_size.input"
                              placeholder="10"
                              {...field("groupSize")}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <Label htmlFor="notes">
                    Additional Notes{" "}
                    <span className="text-muted-foreground text-xs">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="notes"
                    data-ocid="volunteer.notes.textarea"
                    placeholder="Special accommodations, questions, or anything else we should know..."
                    rows={3}
                    {...field("notes")}
                  />
                </div>

                {/* Agree */}
                <div className="space-y-1">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="agreeToTerms"
                      data-ocid="volunteer.agree.checkbox"
                      checked={form.agreeToTerms}
                      onCheckedChange={(v) => {
                        setForm((f) => ({ ...f, agreeToTerms: !!v }));
                        if (errors.agreeToTerms)
                          setErrors((e) => ({ ...e, agreeToTerms: undefined }));
                      }}
                    />
                    <Label
                      htmlFor="agreeToTerms"
                      className="cursor-pointer text-sm font-normal leading-relaxed"
                    >
                      I agree to volunteer at the Malad Valley Marathon and
                      understand I will receive a confirmation email with
                      further details.
                    </Label>
                  </div>
                  {errors.agreeToTerms && (
                    <p
                      data-ocid="volunteer.agree.field_error"
                      className="text-destructive text-xs pl-7"
                    >
                      {errors.agreeToTerms}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  data-ocid="volunteer.submit_button"
                  className="w-full bg-[#E8A835] hover:bg-[#d4952d] text-[#0A1628] font-bold py-3 text-base transition-smooth"
                >
                  Sign Up to Volunteer
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* GROUP VOLUNTEERING */}
      <section className="bg-[#1A3A2A]/20 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <SectionHeader
              title="Organizations & Groups"
              subtitle="We welcome schools, nonprofits, faith communities, and corporate teams to volunteer together."
              centered
            />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {groupTypes.map((group, i) => (
              <motion.div
                key={group.title}
                data-ocid={`volunteer.group_type.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`bg-gradient-to-br ${group.color} border border-border rounded-xl p-6 hover:border-[#E8A835]/30 transition-smooth`}
              >
                <h3 className="font-bold text-lg text-foreground mb-3">
                  {group.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {group.description}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="text-muted-foreground text-sm mb-3">
              Ready to bring your group?
            </p>
            <a
              href="mailto:groups@maladvalleymarathon.com"
              data-ocid="volunteer.group_contact.link"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#E8A835]/40 text-[#E8A835] text-sm font-semibold hover:bg-[#E8A835]/10 transition-smooth"
            >
              groups@maladvalleymarathon.com
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
