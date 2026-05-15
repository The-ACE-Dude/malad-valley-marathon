import PlaceholderImage from "@/components/ui/PlaceholderImage";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Medal,
  Printer,
  Search,
  Trophy,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type SortKey = "place" | "bib" | "name" | "netTime" | "pace";
type SortDir = "asc" | "desc";

interface ResultRow {
  place: number;
  placeLabel: string;
  bib: number;
  name: string;
  city: string;
  state: string;
  age: number;
  gender: string;
  ageGroup: string;
  category: string;
  netTime: string;
  pace: string;
  bq: boolean;
  year: number;
}

const ALL_RESULTS: ResultRow[] = [
  {
    place: 1,
    placeLabel: "1",
    bib: 42,
    name: "James Hartwell",
    city: "Boise",
    state: "ID",
    age: 32,
    gender: "M",
    ageGroup: "M30-34",
    category: "Marathon",
    netTime: "2:47:22",
    pace: "6:22/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 78,
    name: "Michael Chen",
    city: "Salt Lake City",
    state: "UT",
    age: 27,
    gender: "M",
    ageGroup: "M25-29",
    category: "Marathon",
    netTime: "2:51:08",
    pace: "6:32/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 3,
    placeLabel: "3",
    bib: 15,
    name: "Robert Thompson",
    city: "Portland",
    state: "OR",
    age: 37,
    gender: "M",
    ageGroup: "M35-39",
    category: "Marathon",
    netTime: "2:54:16",
    pace: "6:38/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 4,
    placeLabel: "1F",
    bib: 103,
    name: "Amanda Rodriguez",
    city: "Pocatello",
    state: "ID",
    age: 31,
    gender: "F",
    ageGroup: "F30-34",
    category: "Marathon",
    netTime: "3:12:44",
    pace: "7:21/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 5,
    placeLabel: "5",
    bib: 156,
    name: "Sarah Williams",
    city: "Provo",
    state: "UT",
    age: 26,
    gender: "F",
    ageGroup: "F25-29",
    category: "Marathon",
    netTime: "3:18:55",
    pace: "7:35/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 6,
    placeLabel: "6",
    bib: 91,
    name: "David Nakamura",
    city: "Seattle",
    state: "WA",
    age: 44,
    gender: "M",
    ageGroup: "M40-44",
    category: "Marathon",
    netTime: "3:09:11",
    pace: "7:14/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 7,
    placeLabel: "7",
    bib: 224,
    name: "Ethan Larsen",
    city: "Rexburg",
    state: "ID",
    age: 29,
    gender: "M",
    ageGroup: "M25-29",
    category: "Marathon",
    netTime: "3:22:47",
    pace: "7:44/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 8,
    placeLabel: "8",
    bib: 59,
    name: "Lauren Park",
    city: "Denver",
    state: "CO",
    age: 34,
    gender: "F",
    ageGroup: "F30-34",
    category: "Marathon",
    netTime: "3:28:12",
    pace: "7:58/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 9,
    placeLabel: "9",
    bib: 182,
    name: "Carlos Mendez",
    city: "Las Vegas",
    state: "NV",
    age: 51,
    gender: "M",
    ageGroup: "M50-54",
    category: "Marathon",
    netTime: "3:14:05",
    pace: "7:24/mi",
    bq: true,
    year: 2024,
  },
  {
    place: 10,
    placeLabel: "10",
    bib: 67,
    name: "Nicole Hess",
    city: "Spokane",
    state: "WA",
    age: 38,
    gender: "F",
    ageGroup: "F35-39",
    category: "Marathon",
    netTime: "3:35:40",
    pace: "8:13/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 301,
    name: "Tyler Brooks",
    city: "Logan",
    state: "UT",
    age: 24,
    gender: "M",
    ageGroup: "M18-24",
    category: "Half Marathon",
    netTime: "1:18:44",
    pace: "6:01/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 318,
    name: "Ryan McKay",
    city: "Twin Falls",
    state: "ID",
    age: 33,
    gender: "M",
    ageGroup: "M30-34",
    category: "Half Marathon",
    netTime: "1:22:11",
    pace: "6:17/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 3,
    placeLabel: "3",
    bib: 344,
    name: "Jordan Price",
    city: "Ogden",
    state: "UT",
    age: 28,
    gender: "M",
    ageGroup: "M25-29",
    category: "Half Marathon",
    netTime: "1:24:58",
    pace: "6:29/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 4,
    placeLabel: "1F",
    bib: 355,
    name: "Megan Foster",
    city: "Nampa",
    state: "ID",
    age: 27,
    gender: "F",
    ageGroup: "F25-29",
    category: "Half Marathon",
    netTime: "1:29:03",
    pace: "6:48/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 5,
    placeLabel: "5",
    bib: 372,
    name: "Brittany Cox",
    city: "Meridian",
    state: "ID",
    age: 31,
    gender: "F",
    ageGroup: "F30-34",
    category: "Half Marathon",
    netTime: "1:33:47",
    pace: "7:10/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 501,
    name: "Kevin Walsh",
    city: "Idaho Falls",
    state: "ID",
    age: 22,
    gender: "M",
    ageGroup: "M18-24",
    category: "10K",
    netTime: "34:12",
    pace: "5:31/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 514,
    name: "Emma Sullivan",
    city: "Caldwell",
    state: "ID",
    age: 26,
    gender: "F",
    ageGroup: "F25-29",
    category: "10K",
    netTime: "37:44",
    pace: "6:05/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 1,
    placeLabel: "1",
    bib: 601,
    name: "Wyatt Jensen",
    city: "Malad City",
    state: "ID",
    age: 19,
    gender: "M",
    ageGroup: "M18-24",
    category: "5K",
    netTime: "16:22",
    pace: "5:17/mi",
    bq: false,
    year: 2024,
  },
  {
    place: 2,
    placeLabel: "2",
    bib: 618,
    name: "Olivia Stone",
    city: "Preston",
    state: "ID",
    age: 23,
    gender: "F",
    ageGroup: "F18-24",
    category: "5K",
    netTime: "18:55",
    pace: "6:06/mi",
    bq: false,
    year: 2024,
  },
];

const AGE_GROUPS = [
  "M18-24",
  "M25-29",
  "M30-34",
  "M35-39",
  "M40-44",
  "M45-49",
  "M50-54",
  "M55-59",
  "M60-64",
  "M65+",
  "F18-24",
  "F25-29",
  "F30-34",
  "F35-39",
  "F40-44",
  "F45-49",
  "F50-54",
  "F55-59",
  "F60-64",
  "F65+",
];

const PODIUM_DATA = {
  marathonM: [
    {
      place: 1,
      name: "James Hartwell",
      time: "2:47:22",
      city: "Boise, ID",
      bq: true,
    },
    {
      place: 2,
      name: "Michael Chen",
      time: "2:51:08",
      city: "Salt Lake City, UT",
      bq: true,
    },
    {
      place: 3,
      name: "Robert Thompson",
      time: "2:54:16",
      city: "Portland, OR",
      bq: true,
    },
  ],
  marathonF: [
    {
      place: 1,
      name: "Amanda Rodriguez",
      time: "3:12:44",
      city: "Pocatello, ID",
      bq: true,
    },
    {
      place: 2,
      name: "Sarah Williams",
      time: "3:18:55",
      city: "Provo, UT",
      bq: true,
    },
    {
      place: 3,
      name: "Lauren Park",
      time: "3:28:12",
      city: "Denver, CO",
      bq: false,
    },
  ],
  halfM: [
    {
      place: 1,
      name: "Tyler Brooks",
      time: "1:18:44",
      city: "Logan, UT",
      bq: false,
    },
    {
      place: 2,
      name: "Ryan McKay",
      time: "1:22:11",
      city: "Twin Falls, ID",
      bq: false,
    },
    {
      place: 3,
      name: "Jordan Price",
      time: "1:24:58",
      city: "Ogden, UT",
      bq: false,
    },
  ],
  halfF: [
    {
      place: 1,
      name: "Megan Foster",
      time: "1:29:03",
      city: "Nampa, ID",
      bq: false,
    },
    {
      place: 2,
      name: "Brittany Cox",
      time: "1:33:47",
      city: "Meridian, ID",
      bq: false,
    },
    {
      place: 3,
      name: "Nina Castillo",
      time: "1:37:12",
      city: "Provo, UT",
      bq: false,
    },
  ],
};

const podiumStyle = (place: number) => {
  if (place === 1)
    return {
      icon: Trophy,
      color: "text-[#E8A835]",
      bg: "bg-[#E8A835]/10 border-[#E8A835]/40",
      label: "1st",
    };
  if (place === 2)
    return {
      icon: Medal,
      color: "text-slate-400",
      bg: "bg-slate-400/10 border-slate-400/30",
      label: "2nd",
    };
  return {
    icon: Medal,
    color: "text-amber-700",
    bg: "bg-amber-700/10 border-amber-700/30",
    label: "3rd",
  };
};

export default function Results() {
  const [selectedYear, setSelectedYear] = useState("2024");
  const [search, setSearch] = useState("");
  const [distanceFilter, setDistanceFilter] = useState("all");
  const [ageFilter, setAgeFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("place");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [bibSearch, setBibSearch] = useState("");
  const [certBib, setCertBib] = useState("");
  const [certShown, setCertShown] = useState(false);

  const yearResults = ALL_RESULTS.filter(
    (r) => r.year === Number(selectedYear),
  );

  const filtered = yearResults.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q || r.name.toLowerCase().includes(q) || String(r.bib).includes(q);
    const matchDist =
      distanceFilter === "all" ||
      r.category.toLowerCase().replace(" ", "-") === distanceFilter;
    const matchAge = ageFilter === "all" || r.ageGroup === ageFilter;
    const matchGender = genderFilter === "all" || r.gender === genderFilter;
    return matchSearch && matchDist && matchAge && matchGender;
  });

  const sorted = [...filtered].sort((a, b) => {
    let av: string | number =
      a[
        sortKey === "name"
          ? "name"
          : sortKey === "bib"
            ? "bib"
            : sortKey === "netTime"
              ? "netTime"
              : sortKey === "pace"
                ? "pace"
                : "place"
      ];
    let bv: string | number =
      b[
        sortKey === "name"
          ? "name"
          : sortKey === "bib"
            ? "bib"
            : sortKey === "netTime"
              ? "netTime"
              : sortKey === "pace"
                ? "pace"
                : "place"
      ];
    if (typeof av === "string" && typeof bv === "string") {
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    }
    return sortDir === "asc"
      ? (av as number) - (bv as number)
      : (bv as number) - (av as number);
  });

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function SortIcon({ k }: { k: SortKey }) {
    if (sortKey !== k) return <ChevronUp className="w-3 h-3 opacity-30" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3 h-3" />
    ) : (
      <ChevronDown className="w-3 h-3" />
    );
  }

  function resetFilters() {
    setSearch("");
    setDistanceFilter("all");
    setAgeFilter("all");
    setGenderFilter("all");
  }

  const certRunner = yearResults.find((r) => String(r.bib) === certBib);

  return (
    <div>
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
            <span className="opacity-40">/</span>
            <span className="text-[#E8A835]">Results</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Race Results
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Official timing results for all Malad Valley Marathon events
          </p>
        </div>
      </section>

      {/* YEAR SELECTOR */}
      <section className="bg-[#0A1628] border-b border-[#1E3A5F]">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Tabs value={selectedYear} onValueChange={setSelectedYear}>
            <TabsList
              className="bg-[#0D1F3C] border border-[#1E3A5F]"
              data-ocid="results.year.tab"
            >
              {["2024", "2023", "2022", "2021"].map((y) => (
                <TabsTrigger
                  key={y}
                  value={y}
                  className="data-[state=active]:bg-[#E8A835] data-[state=active]:text-[#0A1628] data-[state=active]:font-bold"
                  data-ocid={`results.year.${y}`}
                >
                  {y}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* SEARCH & FILTERS */}
      <section className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search runner name or bib #..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
                data-ocid="results.search_input"
              />
            </div>
            <Select value={distanceFilter} onValueChange={setDistanceFilter}>
              <SelectTrigger
                className="w-44"
                data-ocid="results.distance.select"
              >
                <SelectValue placeholder="All Distances" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Distances</SelectItem>
                <SelectItem value="marathon">Marathon</SelectItem>
                <SelectItem value="half-marathon">Half Marathon</SelectItem>
                <SelectItem value="10k">10K</SelectItem>
                <SelectItem value="5k">5K</SelectItem>
              </SelectContent>
            </Select>
            <Select value={ageFilter} onValueChange={setAgeFilter}>
              <SelectTrigger className="w-36" data-ocid="results.age.select">
                <SelectValue placeholder="All Ages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ages</SelectItem>
                {AGE_GROUPS.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={genderFilter} onValueChange={setGenderFilter}>
              <SelectTrigger className="w-28" data-ocid="results.gender.select">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="M">Male</SelectItem>
                <SelectItem value="F">Female</SelectItem>
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="outline"
              onClick={resetFilters}
              className="border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]"
              data-ocid="results.reset_button"
            >
              <X className="w-4 h-4 mr-1" /> Reset
            </Button>
          </div>
        </div>
      </section>

      {/* RESULTS TABLE */}
      <section
        className="max-w-6xl mx-auto px-6 py-10"
        data-ocid="results.table.section"
      >
        <div className="flex items-center justify-between mb-4">
          <p className="text-muted-foreground text-sm">
            Showing <strong className="text-foreground">{sorted.length}</strong>{" "}
            result{sorted.length !== 1 ? "s" : ""}
          </p>
          <Badge className="bg-[#E8A835]/10 text-[#E8A835] border border-[#E8A835]/30">
            {selectedYear} Season
          </Badge>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#0A1628] text-muted-foreground uppercase text-xs tracking-wider">
                <th className="px-4 py-3 text-left">
                  <button
                    type="button"
                    onClick={() => toggleSort("place")}
                    className="flex items-center gap-1 hover:text-[#E8A835] transition-colors"
                  >
                    Place <SortIcon k="place" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    type="button"
                    onClick={() => toggleSort("bib")}
                    className="flex items-center gap-1 hover:text-[#E8A835] transition-colors"
                  >
                    Bib <SortIcon k="bib" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    type="button"
                    onClick={() => toggleSort("name")}
                    className="flex items-center gap-1 hover:text-[#E8A835] transition-colors"
                  >
                    Name <SortIcon k="name" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left hidden md:table-cell">
                  City/State
                </th>
                <th className="px-4 py-3 text-center hidden sm:table-cell">
                  Age
                </th>
                <th className="px-4 py-3 text-center hidden sm:table-cell">
                  Gender
                </th>
                <th className="px-4 py-3 text-left hidden lg:table-cell">
                  Category
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort("netTime")}
                    className="flex items-center gap-1 ml-auto hover:text-[#E8A835] transition-colors"
                  >
                    Net Time <SortIcon k="netTime" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right hidden sm:table-cell">
                  <button
                    type="button"
                    onClick={() => toggleSort("pace")}
                    className="flex items-center gap-1 ml-auto hover:text-[#E8A835] transition-colors"
                  >
                    Pace <SortIcon k="pace" />
                  </button>
                </th>
                <th className="px-4 py-3 text-center">BQ?</th>
                <th className="px-4 py-3 text-center hidden md:table-cell">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r, idx) => (
                <motion.tr
                  key={`${r.bib}-${r.year}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className={`border-t border-border transition-colors hover:bg-muted/40 ${
                    r.bq ? "bg-[#E8A835]/5" : ""
                  }`}
                  data-ocid={`results.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 font-bold text-[#E8A835]">
                    {r.placeLabel}
                  </td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">
                    #{r.bib}
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {r.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                    {r.city}, {r.state}
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground hidden sm:table-cell">
                    {r.age}
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground hidden sm:table-cell">
                    {r.gender}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <Badge variant="outline" className="text-xs">
                      {r.category}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">
                    {r.netTime}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground hidden sm:table-cell">
                    {r.pace}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {r.bq && (
                      <Badge className="bg-[#E8A835] text-[#0A1628] font-bold text-xs px-2">
                        BQ ✓
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex gap-1 justify-center">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="text-xs h-7 px-2"
                        onClick={() =>
                          toast.info(
                            "Certificate feature available after race day",
                          )
                        }
                        data-ocid={`results.certificate_button.${idx + 1}`}
                      >
                        <Download className="w-3 h-3 mr-1" /> Cert
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="text-xs h-7 px-2"
                        onClick={() =>
                          toast.info(
                            "Race photos will be available after race day",
                          )
                        }
                        data-ocid={`results.photo_button.${idx + 1}`}
                      >
                        <Camera className="w-3 h-3 mr-1" /> Photo
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {sorted.length === 0 && (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="results.empty_state"
            >
              <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-lg font-medium">No results found</p>
              <p className="text-sm mt-1">
                Try adjusting your filters or search term
              </p>
            </div>
          )}
        </div>
      </section>

      {/* OVERALL CHAMPIONS */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Overall Champions"
            subtitle="Top finishers by category — 2024 Malad Valley Marathon"
            className="mb-10"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {(
              [
                { label: "Marathon — Men", data: PODIUM_DATA.marathonM },
                { label: "Marathon — Women", data: PODIUM_DATA.marathonF },
                { label: "Half Marathon — Men", data: PODIUM_DATA.halfM },
                { label: "Half Marathon — Women", data: PODIUM_DATA.halfF },
              ] as { label: string; data: typeof PODIUM_DATA.marathonM }[]
            ).map((cat, ci) => (
              <div
                key={`podium-${cat.label}`}
                className="bg-card rounded-2xl border border-border p-6"
                data-ocid={`results.podium.${ci + 1}`}
              >
                <h3 className="font-bold text-lg mb-5 text-[#E8A835]">
                  {cat.label}
                </h3>
                <div className="space-y-3">
                  {cat.data.map((runner) => {
                    const style = podiumStyle(runner.place);
                    const Icon = style.icon;
                    return (
                      <div
                        key={runner.place}
                        className={`flex items-center gap-4 rounded-xl border p-4 ${style.bg}`}
                      >
                        <Icon
                          className={`w-6 h-6 flex-shrink-0 ${style.color}`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-foreground truncate">
                            {runner.name}
                          </p>
                          <p className="text-muted-foreground text-xs mt-0.5">
                            {runner.city}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-mono font-semibold text-foreground">
                            {runner.time}
                          </p>
                          {runner.bq && (
                            <Badge className="mt-1 bg-[#E8A835] text-[#0A1628] text-xs font-bold">
                              BQ ✓
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGE GROUP STANDINGS */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Age Group Results"
            subtitle="Top finishers in each age bracket"
            className="mb-8"
          />
          <Accordion
            type="multiple"
            className="space-y-2"
            data-ocid="results.age_groups.accordion"
          >
            {[
              {
                group: "M18-24",
                runners: [
                  { name: "Kevin Walsh", time: "34:12", cat: "10K" },
                  { name: "Wyatt Jensen", time: "16:22", cat: "5K" },
                  { name: "Tyler Brooks", time: "1:18:44", cat: "Half" },
                ],
              },
              {
                group: "M25-29",
                runners: [
                  { name: "Michael Chen", time: "2:51:08", cat: "Marathon" },
                  { name: "Jordan Price", time: "1:24:58", cat: "Half" },
                  { name: "Ethan Larsen", time: "3:22:47", cat: "Marathon" },
                ],
              },
              {
                group: "M30-34",
                runners: [
                  { name: "James Hartwell", time: "2:47:22", cat: "Marathon" },
                  { name: "Ryan McKay", time: "1:22:11", cat: "Half" },
                  { name: "Daniel Green", time: "3:31:05", cat: "Marathon" },
                ],
              },
              {
                group: "M35-39",
                runners: [
                  { name: "Robert Thompson", time: "2:54:16", cat: "Marathon" },
                  { name: "Marcus Webb", time: "3:08:44", cat: "Marathon" },
                  { name: "Chris Hamlin", time: "1:31:22", cat: "Half" },
                ],
              },
              {
                group: "M40-44",
                runners: [
                  { name: "David Nakamura", time: "3:09:11", cat: "Marathon" },
                  { name: "Frank Olsen", time: "3:18:45", cat: "Marathon" },
                  { name: "Paul Ito", time: "1:28:38", cat: "Half" },
                ],
              },
              {
                group: "F18-24",
                runners: [
                  { name: "Olivia Stone", time: "18:55", cat: "5K" },
                  { name: "Paige Murray", time: "42:18", cat: "10K" },
                  { name: "Cassie Hart", time: "1:38:55", cat: "Half" },
                ],
              },
              {
                group: "F25-29",
                runners: [
                  { name: "Sarah Williams", time: "3:18:55", cat: "Marathon" },
                  { name: "Megan Foster", time: "1:29:03", cat: "Half" },
                  { name: "Emma Sullivan", time: "37:44", cat: "10K" },
                ],
              },
              {
                group: "F30-34",
                runners: [
                  {
                    name: "Amanda Rodriguez",
                    time: "3:12:44",
                    cat: "Marathon",
                  },
                  { name: "Brittany Cox", time: "1:33:47", cat: "Half" },
                  { name: "Tasha Reyes", time: "3:42:15", cat: "Marathon" },
                ],
              },
            ].map((ag, idx) => (
              <AccordionItem
                key={ag.group}
                value={ag.group}
                className="border border-border rounded-xl px-4"
                data-ocid={`results.age_group.${idx + 1}`}
              >
                <AccordionTrigger className="text-sm font-semibold hover:text-[#E8A835] hover:no-underline">
                  Age Group: {ag.group}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-2">
                    {ag.runners.map((r, ri) => (
                      <div
                        key={`runner-${r.name}-${r.time}`}
                        className="flex items-center gap-3 bg-muted/40 rounded-lg p-3"
                      >
                        <span className="text-[#E8A835] font-bold text-sm w-5">
                          {ri + 1}.
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">
                            {r.name}
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {r.cat} · {r.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* LIVE TIMING */}
      <section className="bg-[#0A1628] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">
                Race Day Timing System
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Live Race Day Timing
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Real-time results will be available on race day via{" "}
              <span className="text-[#E8A835] font-semibold">
                Ipico Live Timing
              </span>
              . Results are updated every 30 seconds at each timing mat.
            </p>
            <a
              href="https://ipicolive.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="results.timing.link"
            >
              <Button className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90">
                <ExternalLink className="w-4 h-4 mr-2" /> Ipico Live Timing
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* FINISH PHOTOS */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            title="Finish Line Photos"
            subtitle="Search for your finish line photos by bib number"
            className="mb-8"
          />
          <div className="flex gap-3 mb-8 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Enter bib number..."
                value={bibSearch}
                onChange={(e) => setBibSearch(e.target.value)}
                className="pl-9"
                data-ocid="results.photos.search_input"
              />
            </div>
            <Button
              type="button"
              className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90"
              onClick={() =>
                toast.info("Photo search will be available after race day")
              }
              data-ocid="results.photos.search_button"
            >
              Search
            </Button>
          </div>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6"
            data-ocid="results.photos.list"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: n * 0.06 }}
                data-ocid={`results.photo.item.${n}`}
              >
                <PlaceholderImage
                  label={`Finish Photo ${n}`}
                  className="w-full rounded-xl"
                  minHeight="180px"
                />
              </motion.div>
            ))}
          </div>
          <p className="text-muted-foreground text-sm text-center">
            Full photo gallery will be available within 48 hours of race day.
          </p>
        </div>
      </section>

      {/* FINISHER CERTIFICATES */}
      <section className="bg-muted/30 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            title="Download Your Finisher Certificate"
            subtitle="Enter your bib number to generate a personalized certificate"
            centered
            className="mb-8"
          />
          <div className="flex gap-3 max-w-md mx-auto mb-8">
            <Input
              placeholder="Enter your bib number..."
              value={certBib}
              onChange={(e) => {
                setCertBib(e.target.value);
                setCertShown(false);
              }}
              data-ocid="results.cert.input"
            />
            <Button
              type="button"
              className="bg-[#E8A835] text-[#0A1628] font-bold hover:bg-[#E8A835]/90 whitespace-nowrap"
              onClick={() => {
                if (certBib) setCertShown(true);
              }}
              data-ocid="results.cert.generate_button"
            >
              Generate
            </Button>
          </div>
          {certShown && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-[#0A1628] border-2 border-[#E8A835]/60 rounded-2xl p-10 text-center"
              style={{ boxShadow: "0 0 40px rgba(232,168,53,0.15)" }}
              data-ocid="results.cert.card"
            >
              <div className="w-16 h-1 bg-[#E8A835] rounded mx-auto mb-6" />
              <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-2">
                Certificate of Completion
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-1">
                {certRunner ? certRunner.name : `Bib #${certBib}`}
              </h2>
              <p className="text-[#E8A835] text-lg font-semibold mb-6">
                Official Finisher
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div>
                  <p className="text-3xl font-bold text-white">
                    {certRunner ? certRunner.netTime : "--:--"}
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">
                    Finish Time
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">
                    {certRunner ? certRunner.category : "Marathon"}
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">Race</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">2024</p>
                  <p className="text-muted-foreground text-xs mt-1">Year</p>
                </div>
              </div>
              <p className="text-xl font-bold text-white mb-1">
                Malad Valley Marathon
              </p>
              <p className="text-muted-foreground text-sm mb-8">
                Malad City, Idaho · June 14, 2025
              </p>
              <div className="flex gap-4 border-t border-[#E8A835]/20 pt-6 justify-center">
                <div className="text-center">
                  <div className="w-24 h-0.5 bg-muted-foreground/30 mb-1 mx-auto" />
                  <p className="text-xs text-muted-foreground">Race Director</p>
                </div>
                <div className="text-center">
                  <div className="w-24 h-0.5 bg-muted-foreground/30 mb-1 mx-auto" />
                  <p className="text-xs text-muted-foreground">
                    Official Timer
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                className="mt-6 border-[#E8A835] text-[#E8A835] hover:bg-[#E8A835] hover:text-[#0A1628]"
                onClick={() => window.print()}
                data-ocid="results.cert.print_button"
              >
                <Printer className="w-4 h-4 mr-2" /> Print / Download
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
