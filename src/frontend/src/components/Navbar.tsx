import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Registration", href: "/register" },
  { label: "Race Info", href: "/race-info" },
  { label: "Course", href: "/course" },
  { label: "About Malad", href: "/about-malad" },
  { label: "Gallery", href: "/gallery" },
  { label: "Results", href: "/results" },
  { label: "Blog", href: "/blog" },
  { label: "Sponsors", href: "/sponsors" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A1628]/95 backdrop-blur-md border-b border-[#E8A835]/20 shadow-lg"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group shrink-0"
          data-ocid="navbar.logo_link"
        >
          <img
            src="/assets/images/mvm-logo.png"
            alt="Malad Valley Marathon"
            className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              const t = e.currentTarget;
              t.style.display = "none";
              const next = t.nextElementSibling as HTMLElement | null;
              if (next) next.style.display = "flex";
            }}
          />
          <span
            className="hidden items-center gap-2"
            style={{ display: "none" }}
          >
            <span className="text-xl font-black text-[#E8A835] tracking-tight">
              MVM
            </span>
            <span className="hidden sm:block text-sm font-medium text-white/80">
              Malad Valley Marathon
            </span>
          </span>
        </Link>

        {/* Desktop Nav — visible lg+ */}
        <nav
          className="hidden md:flex items-center gap-0.5 flex-1 justify-center"
          data-ocid="navbar.desktop_nav"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                data-ocid={`navbar.nav_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                className={`relative px-3 py-2 text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap group ${
                  isActive ? "text-[#E8A835]" : "text-white/75 hover:text-white"
                }`}
              >
                {link.label}
                {/* Active underline */}
                <span
                  className={`absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#E8A835] transition-all duration-200 ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0 group-hover:opacity-40 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-white/70 hover:text-[#E8A835] hover:bg-white/10"
            aria-label="Toggle theme"
            data-ocid="navbar.theme_toggle"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>

          {/* Register CTA — desktop only */}
          <Link
            to="/register"
            data-ocid="navbar.register_button"
            className="hidden md:flex items-center bg-[#E8A835] text-[#0A1628] hover:bg-[#F5C96A] font-bold text-sm px-4 py-2 rounded-md transition-all duration-200 hover:scale-105 shadow-md whitespace-nowrap"
          >
            Register Now
          </Link>

          {/* Mobile Hamburger — hidden lg+ */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="md:hidden text-white/80 hover:text-white hover:bg-white/10"
                aria-label="Open menu"
                data-ocid="navbar.mobile_menu_button"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 bg-[#0A1628] border-l border-[#E8A835]/20 px-0"
            >
              <div
                className="flex flex-col h-full"
                data-ocid="navbar.mobile_menu"
              >
                {/* Mobile Header */}
                <div className="flex items-center px-6 py-4 border-b border-[#E8A835]/20">
                  <img
                    src="/assets/images/mvm-logo.png"
                    alt="MVM"
                    className="h-9 w-auto object-contain"
                    onError={(e) => {
                      const t = e.currentTarget;
                      t.style.display = "none";
                    }}
                  />
                  <div className="ml-2">
                    <span className="text-base font-black text-[#E8A835]">
                      MVM
                    </span>
                    <p className="text-xs text-white/60 leading-none mt-0.5">
                      Malad Valley Marathon
                    </p>
                  </div>
                </div>

                {/* Mobile Links */}
                <nav className="flex-1 px-4 py-4 space-y-0.5 overflow-y-auto">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      data-ocid={`navbar.mobile_nav_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200 ${
                        pathname === link.href
                          ? "text-[#E8A835] bg-[#E8A835]/10"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Register */}
                <div className="px-4 pb-6 pt-2 border-t border-[#E8A835]/10">
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    data-ocid="navbar.mobile_register_button"
                    className="flex items-center justify-center w-full bg-[#E8A835] text-[#0A1628] hover:bg-[#F5C96A] font-bold text-sm py-3 rounded-md transition-all duration-200"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
