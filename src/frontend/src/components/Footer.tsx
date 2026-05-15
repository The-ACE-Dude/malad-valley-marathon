import { Link } from "@tanstack/react-router";
import {
  Award,
  Calendar,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Twitter,
  Youtube,
} from "lucide-react";

const quickLinks = [
  { label: "Register", href: "/register" },
  { label: "Race Info", href: "/race-info" },
  { label: "Course Map", href: "/course" },
  { label: "About Malad", href: "/about-malad" },
  { label: "Results", href: "/results" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Blog", href: "/blog" },
];

const raceInfo = [
  { icon: Calendar, text: "June 14, 2025" },
  { icon: MapPin, text: "Malad City, Idaho" },
  { icon: Mail, text: "info@maladvalleymarathon.com" },
  { icon: Award, text: "USATF Certified BQ Course" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter / X" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-[#0A1628] text-white py-16 px-4" data-ocid="footer">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-black text-[#E8A835]">MVM</span>
              <span className="text-lg font-bold text-white">
                Malad Valley Marathon
              </span>
            </div>
            <p className="italic text-gray-400 text-sm mb-3">
              "Where Idaho Begins"
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              A fast, scenic Boston-qualifying marathon through the heart of the
              beautiful Malad Valley, Idaho.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid={`footer.social_${label.toLowerCase().split("/")[0].trim()}_link`}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 text-gray-400 hover:text-[#E8A835] hover:border-[#E8A835]/50 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="text-[#E8A835] font-bold uppercase tracking-widest text-sm mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    data-ocid={`footer.quick_link.${link.label.toLowerCase().replace(/\s/g, "_")}`}
                    className="text-gray-400 text-sm hover:text-[#E8A835] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Race Info */}
          <div>
            <h3 className="text-[#E8A835] font-bold uppercase tracking-widest text-sm mb-4">
              Race Info
            </h3>
            <ul className="space-y-3">
              {raceInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon size={16} className="text-[#E8A835] mt-0.5 shrink-0" />
                  <span className="text-gray-400 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Newsletter */}
          <div>
            <h3 className="text-[#E8A835] font-bold uppercase tracking-widest text-sm mb-4">
              Stay Connected
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get race updates, training tips, and early-bird alerts delivered
              to your inbox.
            </p>
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => e.preventDefault()}
              data-ocid="footer.newsletter_form"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8A835]/60 focus:ring-1 focus:ring-[#E8A835]/30 transition-all"
                data-ocid="footer.newsletter_input"
              />
              <button
                type="submit"
                className="bg-[#E8A835] text-[#0A1628] font-bold text-sm py-2 rounded-md hover:bg-[#F5C96A] transition-colors duration-200"
                data-ocid="footer.newsletter_submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Sponsor Strip */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <p className="text-[#E8A835] text-xs uppercase tracking-widest text-center mb-4">
            Official Sponsors
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Title Sponsor",
              "Gold Partner",
              "Silver Partner",
              "Community",
            ].map((tier) => (
              <div
                key={tier}
                className="w-32 h-12 bg-white/5 border border-white/10 rounded-md flex items-center justify-center"
              >
                <span className="text-gray-500 text-xs">{tier}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {year} Malad Valley Marathon. All rights reserved. Built with love
            using{" "}
            <a
              href={`https://caffeine.ai?${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8A835] hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map(
              (label) => (
                <button
                  key={label}
                  type="button"
                  className="text-gray-500 text-xs hover:text-[#E8A835] transition-colors duration-200 bg-transparent border-0 p-0 cursor-pointer"
                >
                  {label}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
