import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RaceCategory } from "@/types";
import { CheckCircle2, Lock, RotateCcw, Shield } from "lucide-react";
import { useState } from "react";
import type { ExtrasData } from "./Step3Extras";

const RACE_LABELS: Record<RaceCategory, string> = {
  marathon: "Marathon (26.2 mi)",
  "half-marathon": "Half Marathon (13.1 mi)",
  "10k": "10K (6.2 mi)",
  "5k": "5K (3.1 mi)",
};

const ADDON_LABELS: Record<string, { label: string; price: number }> = {
  "extra-shirt": { label: "Performance Training T-Shirt", price: 22 },
  hat: { label: "Malad Valley Hat", price: 28 },
  bottle: { label: "Insulated Water Bottle", price: 18 },
  photos: { label: "Race Photo Package", price: 35 },
  plan: { label: "Training Plan (digital)", price: 15 },
};

interface ConfirmationProps {
  name: string;
  email: string;
  race: RaceCategory;
  startTime: string;
  confirmNumber: string;
}

function ConfirmationCard({
  name,
  email,
  race,
  startTime,
  confirmNumber,
}: ConfirmationProps) {
  return (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-[#E8A835]/10 border-2 border-[#E8A835] rounded-full flex items-center justify-center mx-auto">
        <CheckCircle2 size={40} className="text-[#E8A835]" />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Registration Complete!
        </h2>
        <p className="text-muted-foreground">
          You're officially registered for the Malad Valley Marathon 2025
        </p>
      </div>
      <div className="bg-muted/30 border border-border rounded-xl p-6 text-left space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Confirmation #</span>
          <span className="font-mono font-bold text-[#E8A835]">
            {confirmNumber}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Registered Name</span>
          <span className="font-semibold text-foreground">{name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Event</span>
          <span className="font-semibold text-foreground">
            {RACE_LABELS[race]}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Start Time</span>
          <span className="font-semibold text-foreground">{startTime}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Date</span>
          <span className="font-semibold text-foreground">June 14, 2025</span>
        </div>
      </div>
      <div className="bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-xl p-4 text-sm">
        <p className="text-foreground">
          📧 A confirmation email will be sent to{" "}
          <span className="font-semibold text-[#E8A835]">{email}</span>
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild variant="outline" data-ocid="confirm.race_info_button">
          <a href="/race-info">View Race Information</a>
        </Button>
        <Button asChild variant="outline" data-ocid="confirm.home_button">
          <a href="/">Go to Homepage</a>
        </Button>
        <Button variant="outline" data-ocid="confirm.calendar_button" disabled>
          Add to Calendar
        </Button>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 text-left">
        <h3 className="font-bold text-foreground text-lg mb-4">
          Your Participant Dashboard
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          {[
            { label: "Bib Number", value: "TBD", sub: "Assigned race week" },
            { label: "Wave Start", value: startTime, sub: "June 14, 2025" },
            { label: "Packet Pickup", value: "Jun 13", sub: "10am–6pm" },
            { label: "Event Location", value: "Malad City", sub: "Idaho" },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center bg-muted/30 rounded-lg p-3"
            >
              <p className="text-[#E8A835] font-bold text-lg">{item.value}</p>
              <p className="text-xs text-foreground font-medium">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground">{item.sub}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            data-ocid="dashboard.course_map_link"
            asChild
          >
            <a href="/course">View Course Map</a>
          </Button>
          <Button
            variant="outline"
            size="sm"
            data-ocid="dashboard.training_link"
            asChild
          >
            <a href="/blog">Training Resources</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

interface Step4Props {
  race: RaceCategory;
  racePrice: number;
  startTime: string;
  extras: ExtrasData;
  participantName: string;
  participantEmail: string;
  onBack: () => void;
}

export default function Step4Payment({
  race,
  racePrice,
  startTime,
  extras,
  participantName,
  participantEmail,
  onBack,
}: Step4Props) {
  const [cardName, setCardName] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmNumber] = useState(
    `MVM-2025-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
  );

  const addonTotal = extras.addons.reduce(
    (s, id) => s + (ADDON_LABELS[id]?.price ?? 0),
    0,
  );
  const total = racePrice + addonTotal + extras.donation;

  const handleComplete = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmed(true);
    }, 1800);
  };

  if (confirmed) {
    return (
      <ConfirmationCard
        name={participantName}
        email={participantEmail}
        race={race}
        startTime={startTime}
        confirmNumber={confirmNumber}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-muted/30 border border-border rounded-xl p-5">
        <h3 className="font-bold text-foreground text-lg mb-4">
          Order Summary
        </h3>
        <div className="space-y-2.5">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{RACE_LABELS[race]}</span>
            <span className="font-semibold">${racePrice}</span>
          </div>
          {extras.addons.map((id) =>
            ADDON_LABELS[id] ? (
              <div key={id} className="flex justify-between">
                <span className="text-muted-foreground">
                  {ADDON_LABELS[id].label}
                </span>
                <span className="font-semibold">${ADDON_LABELS[id].price}</span>
              </div>
            ) : null,
          )}
          {extras.donation > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Trail Fund Donation</span>
              <span className="font-semibold">${extras.donation}</span>
            </div>
          )}
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="font-bold text-foreground text-lg">Total</span>
            <span className="font-bold text-[#E8A835] text-2xl">${total}</span>
          </div>
        </div>
      </div>

      <div className="border border-border rounded-xl p-5 space-y-4">
        <div className="bg-[#E8A835]/10 border border-[#E8A835]/30 rounded-lg px-3 py-2 text-center text-sm text-[#E8A835] font-semibold">
          ⚠ DEMO MODE — No charges will be made
        </div>
        <div>
          <Label className="text-sm font-medium mb-1.5 block">
            Card Number
          </Label>
          <Input
            disabled
            value="4242 4242 4242 4242"
            className="bg-muted/20 text-muted-foreground"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-sm font-medium mb-1.5 block">Expiry</Label>
            <Input
              disabled
              value="MM / YY"
              className="bg-muted/20 text-muted-foreground"
            />
          </div>
          <div>
            <Label className="text-sm font-medium mb-1.5 block">CVC</Label>
            <Input
              disabled
              value="CVC"
              className="bg-muted/20 text-muted-foreground"
            />
          </div>
        </div>
        <div>
          <Label
            htmlFor="cardName"
            className="text-sm font-medium mb-1.5 block"
          >
            Cardholder Name
          </Label>
          <Input
            id="cardName"
            data-ocid="register.card_name_input"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="Name on card"
            className="bg-card"
          />
        </div>
        <Button
          type="button"
          data-ocid="register.complete_button"
          onClick={handleComplete}
          disabled={loading}
          className="w-full bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold py-3 text-base"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <title>Loading</title>
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="60"
                  strokeLinecap="round"
                />
              </svg>
              Processing...
            </span>
          ) : (
            `Complete Registration — $${total}`
          )}
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Shield size={14} className="text-[#E8A835]" /> Secured by Stripe
        </span>
        <span className="text-border">|</span>
        <span className="flex items-center gap-1.5">
          <Lock size={14} className="text-[#E8A835]" /> 256-bit SSL
        </span>
        <span className="text-border">|</span>
        <span className="flex items-center gap-1.5">
          <RotateCcw size={14} className="text-[#E8A835]" /> Money-back
          Guarantee
        </span>
      </div>

      <div className="flex justify-start">
        <Button
          type="button"
          variant="outline"
          data-ocid="register.back_step4_button"
          onClick={onBack}
        >
          ← Previous
        </Button>
      </div>
    </div>
  );
}
