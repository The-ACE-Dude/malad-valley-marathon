export type RaceCategory = "marathon" | "half-marathon" | "10k" | "5k";

export interface Runner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: "male" | "female" | "non-binary" | "prefer-not-to-say";
  city: string;
  state: string;
  country: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface Registration {
  id: string;
  runner: Runner;
  raceCategory: RaceCategory;
  pricingTier: "early-bird" | "regular" | "late";
  price: number;
  shirtSize: "XS" | "S" | "M" | "L" | "XL" | "XXL";
  teamName?: string;
  waiverAccepted: boolean;
  donationAmount?: number;
  merchandise?: MerchandiseItem[];
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
  bibNumber?: number;
  finishTime?: string;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  price: number;
  size?: string;
  quantity: number;
}

export interface RaceResult {
  id: string;
  runner: Pick<Runner, "id" | "firstName" | "lastName" | "city" | "state">;
  raceCategory: RaceCategory;
  bibNumber: number;
  finishTime: string;
  chipTime: string;
  pace: string;
  overallPlace: number;
  genderPlace: number;
  ageGroupPlace: number;
  ageGroup: string;
  isBostonQualifier: boolean;
  year: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  category:
    | "training"
    | "race-updates"
    | "announcements"
    | "local-stories"
    | "runner-spotlights";
  tags: string[];
  coverImage?: string;
  readTime: number;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: "title" | "gold" | "silver" | "community";
  logo?: string;
  website?: string;
  description?: string;
}

export interface VolunteerApplication {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredRole: string;
  organization?: string;
  shirtSize: string;
  experience: string;
  availability: string[];
  status: "pending" | "approved" | "rejected";
}

export interface AidStation {
  id: string;
  name: string;
  mile: number;
  offerings: string[];
  medicalSupport: boolean;
}

export interface PricingTier {
  tier: "early-bird" | "regular" | "late";
  label: string;
  endDate: string;
  prices: Record<RaceCategory, number>;
  available: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
