import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Facebook, Instagram, Play, Twitter } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type FilterCategory =
  | "All"
  | "Race Day"
  | "Scenery"
  | "Finish Line"
  | "Aid Stations"
  | "Volunteers"
  | "Crowd"
  | "Drone Shots";

const FILTERS: FilterCategory[] = [
  "All",
  "Race Day",
  "Scenery",
  "Finish Line",
  "Aid Stations",
  "Volunteers",
  "Crowd",
  "Drone Shots",
];

interface GalleryItem {
  id: number;
  title: string;
  category: Exclude<FilterCategory, "All">;
  height: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Marathon Runners at Dawn",
    category: "Race Day",
    height: "h-64",
  },
  { id: 2, title: "Malad Valley Sunrise", category: "Scenery", height: "h-80" },
  {
    id: 3,
    title: "Finish Line Cheers",
    category: "Finish Line",
    height: "h-56",
  },
  {
    id: 4,
    title: "Aid Station Mile 8",
    category: "Aid Stations",
    height: "h-48",
  },
  { id: 5, title: "Volunteer Team", category: "Volunteers", height: "h-64" },
  {
    id: 6,
    title: "Idaho Mountains Vista",
    category: "Scenery",
    height: "h-72",
  },
  { id: 7, title: "Marathon Podium", category: "Finish Line", height: "h-56" },
  {
    id: 8,
    title: "Drone: Valley Road",
    category: "Drone Shots",
    height: "h-64",
  },
  { id: 9, title: "Half Marathon Start", category: "Race Day", height: "h-48" },
  { id: 10, title: "Crowd at Mile 13", category: "Crowd", height: "h-56" },
  { id: 11, title: "Early Morning Fog", category: "Scenery", height: "h-80" },
  {
    id: 12,
    title: "Water Station Chaos",
    category: "Aid Stations",
    height: "h-48",
  },
  {
    id: 13,
    title: "Smiling Finisher",
    category: "Finish Line",
    height: "h-64",
  },
  {
    id: 14,
    title: "Top of Course Vista",
    category: "Drone Shots",
    height: "h-72",
  },
  {
    id: 15,
    title: "Aid Station at Dawn",
    category: "Aid Stations",
    height: "h-56",
  },
  { id: 16, title: "Spectators at Mile 20", category: "Crowd", height: "h-64" },
  { id: 17, title: "Bear River Range", category: "Scenery", height: "h-80" },
  {
    id: 18,
    title: "Volunteer Crew Group",
    category: "Volunteers",
    height: "h-56",
  },
];

const YEAR_DATA = [
  {
    year: "2024",
    finishers: 487,
    marathon: "2:47:22",
    half: "1:28:14",
    note: "",
  },
  {
    year: "2023",
    finishers: 412,
    marathon: "2:51:08",
    half: "1:31:55",
    note: "",
  },
  {
    year: "2022",
    finishers: 356,
    marathon: "2:54:16",
    half: "1:34:22",
    note: "",
  },
  {
    year: "2021",
    finishers: 298,
    marathon: "2:59:41",
    half: "1:34:22",
    note: "Inaugural Race",
  },
];

const DRONE_VIDEOS = [
  {
    id: 1,
    title: "Course Overview Flyover",
    duration: "4:32",
    desc: "Complete aerial course view from start to finish",
  },
  {
    id: 2,
    title: "Malad Valley at Sunrise",
    duration: "2:15",
    desc: "Drone footage of the valley at golden hour",
  },
  {
    id: 3,
    title: "Finish Line Celebrations 2024",
    duration: "1:48",
    desc: "Aerial footage of finish line atmosphere",
  },
];

const SOCIAL = [
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@maladvalleymarathon",
    desc: "Follow for daily training inspiration and race updates",
    icon: Instagram,
    color: "#E1306C",
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Malad Valley Marathon",
    desc: "Join our community, share your stories",
    icon: Facebook,
    color: "#1877F2",
  },
  {
    id: "twitter",
    platform: "X / Twitter",
    handle: "@maladmarathon",
    desc: "Live race day updates and announcements",
    icon: Twitter,
    color: "#1DA1F2",
  },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [activeYear, setActiveYear] = useState("2024");
  const [email, setEmail] = useState("");

  const filtered =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeFilter);

  function handlePhotoSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch about featuring your photos.");
    setEmail("");
  }

  return (
    <>
      {/* HERO */}
      <section className="h-64 bg-gradient-to-r from-[#0A1628] to-[#1A2F1A] flex flex-col justify-center px-6">
        <div className="max-w-6xl mx-auto w-full">
          <nav
            className="flex items-center gap-2 text-sm text-muted-foreground mb-4"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-[#E8A835] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E8A835]">Gallery</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Gallery
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Race day moments from the Malad Valley
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="sticky top-16 z-20 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-3">
          <div
            className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
            style={{ scrollbarWidth: "none" }}
            data-ocid="gallery.filter.bar"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                data-ocid="gallery.filter.tab"
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-[#E8A835] text-[#0A1628] font-bold shadow"
                    : "border border-border text-muted-foreground hover:border-[#E8A835] hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
          <PlaceholderImage
            label="Race Day Hero Shot"
            className="w-full h-full rounded-2xl"
            minHeight="400px"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-[#E8A835] text-[#0A1628] font-bold text-sm px-3 py-1">
              2024 Race Highlights
            </Badge>
          </div>
        </div>
      </section>

      {/* MASONRY GALLERY */}
      <section
        className="max-w-6xl mx-auto px-6 pb-16"
        data-ocid="gallery.section"
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground text-sm">
            Showing {filtered.length} of {GALLERY_ITEMS.length} photos
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="columns-1 sm:columns-2 md:columns-3 gap-4"
            data-ocid="gallery.list"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="break-inside-avoid mb-4 group cursor-pointer"
                onClick={() => setLightbox(item)}
                data-ocid={`gallery.item.${idx + 1}`}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <PlaceholderImage
                    label={item.title}
                    className={`w-full ${item.height} rounded-xl transition-transform duration-300 group-hover:scale-[1.03]`}
                    minHeight="0px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-end p-3">
                    <p className="text-white text-sm font-semibold leading-tight">
                      {item.title}
                    </p>
                    <Badge className="mt-1 w-fit bg-[#E8A835]/90 text-[#0A1628] text-xs">
                      {item.category}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="gallery.empty_state"
          >
            <p className="text-lg">No photos in this category yet.</p>
          </div>
        )}
      </section>

      {/* LIGHTBOX */}
      <Dialog
        open={!!lightbox}
        onOpenChange={(open) => !open && setLightbox(null)}
      >
        <DialogContent
          className="max-w-3xl bg-[#0A1628] border-[#1E3A5F] p-4"
          data-ocid="gallery.dialog"
        >
          <DialogTitle className="text-white">{lightbox?.title}</DialogTitle>
          {lightbox && (
            <div className="space-y-3">
              <PlaceholderImage
                label={lightbox.title}
                className="w-full rounded-xl"
                minHeight="380px"
              />
              <div className="flex items-center gap-3">
                <Badge className="bg-[#E8A835] text-[#0A1628]">
                  {lightbox.category}
                </Badge>
                <span className="text-muted-foreground text-sm">
                  Malad Valley Marathon Photo
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* RACE YEAR HIGHLIGHTS */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Race Year Highlights"
            subtitle="A look back at each year of the Malad Valley Marathon"
            className="mb-8"
          />
          <Tabs value={activeYear} onValueChange={setActiveYear}>
            <TabsList
              className="bg-[#0A1628] border border-[#1E3A5F] mb-8"
              data-ocid="gallery.year.tab"
            >
              {YEAR_DATA.map((y) => (
                <TabsTrigger
                  key={y.year}
                  value={y.year}
                  className="data-[state=active]:bg-[#E8A835] data-[state=active]:text-[#0A1628] data-[state=active]:font-bold"
                >
                  {y.year}
                </TabsTrigger>
              ))}
            </TabsList>
            {YEAR_DATA.map((y) => (
              <TabsContent key={y.year} value={y.year}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {[1, 2, 3].map((n) => (
                      <PlaceholderImage
                        key={n}
                        label={`${y.year} Race Highlight ${n}`}
                        className="w-full rounded-xl"
                        minHeight="220px"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]">
                      <p className="text-3xl font-bold text-[#E8A835]">
                        {y.finishers}
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Finishers
                      </p>
                    </div>
                    <div className="bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]">
                      <p className="text-2xl font-bold text-white">
                        {y.marathon}
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Marathon Winner
                      </p>
                    </div>
                    <div className="bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]">
                      <p className="text-2xl font-bold text-white">{y.half}</p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Half Winner
                      </p>
                    </div>
                    <div className="bg-[#0A1628] rounded-xl p-4 text-center border border-[#1E3A5F]">
                      <p className="text-lg font-bold text-[#E8A835]">
                        {y.note || "BQ Certified"}
                      </p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Highlight
                      </p>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* DRONE FOOTAGE */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Aerial Views"
            subtitle="Breathtaking drone footage over the Malad Valley course"
            className="mb-10"
          />
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="gallery.drone.list"
          >
            {DRONE_VIDEOS.map((v, idx) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group cursor-pointer"
                data-ocid={`gallery.drone.item.${idx + 1}`}
                onClick={() =>
                  toast.info("Video coming soon — check back after race day!")
                }
              >
                <div className="relative rounded-xl overflow-hidden">
                  <PlaceholderImage
                    label={v.title}
                    className="w-full rounded-xl"
                    minHeight="200px"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#E8A835]/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                      <Play className="w-6 h-6 text-[#0A1628] fill-[#0A1628] ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <Badge className="bg-black/70 text-white text-xs">
                      {v.duration}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="font-semibold text-foreground">{v.title}</p>
                  <p className="text-muted-foreground text-sm mt-1">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Follow the Journey"
            subtitle="Stay connected across all platforms"
            centered
            className="mb-10"
          />
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            data-ocid="gallery.social.list"
          >
            {SOCIAL.map((s, idx) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="bg-card rounded-2xl border border-border p-6 flex flex-col gap-4"
                data-ocid={`gallery.social.item.${idx + 1}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: `${s.color}22` }}
                  >
                    <s.icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{s.platform}</p>
                    <p className="text-[#E8A835] text-sm">{s.handle}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm flex-1">{s.desc}</p>
                <a
                  href={`https://${s.id}.com/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`gallery.social.follow_button.${idx + 1}`}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]"
                  >
                    Follow
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-muted-foreground text-base">
              Use{" "}
              <span className="text-[#E8A835] font-bold">
                #MaladValleyMarathon
              </span>{" "}
              to share your experience!
            </p>
          </div>

          {/* Instagram grid mockup */}
          <div
            className="grid grid-cols-3 gap-2 max-w-sm mx-auto"
            data-ocid="gallery.instagram.grid"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="relative aspect-square group cursor-pointer overflow-hidden rounded"
              >
                <PlaceholderImage
                  label={`Post ${n}`}
                  className="w-full h-full rounded"
                  minHeight="0px"
                />
                <div className="absolute inset-0 bg-[#E1306C]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUBMIT YOUR PHOTOS */}
      <section className="bg-[#0A1628] py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Share Your Race Photos
            </h2>
            <p className="text-muted-foreground mb-2">
              Tag us{" "}
              <span className="text-[#E8A835] font-semibold">
                @maladvalleymarathon
              </span>{" "}
              or email your photos to
            </p>
            <a
              href="mailto:photos@maladvalleymarathon.com"
              className="text-[#E8A835] hover:underline font-semibold"
            >
              photos@maladvalleymarathon.com
            </a>
            <form
              onSubmit={handlePhotoSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              data-ocid="gallery.submit.form"
            >
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#0D1F3C] border-[#1E3A5F] text-white placeholder:text-muted-foreground"
                data-ocid="gallery.submit.input"
              />
              <Button
                type="submit"
                className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90"
                data-ocid="gallery.submit.submit_button"
              >
                Submit Photos
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
