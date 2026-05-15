import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const ADDONS = [
  {
    id: "extra-shirt",
    label: "Performance Training T-Shirt",
    price: 22,
    description: "Moisture-wicking premium fabric",
  },
  {
    id: "hat",
    label: "Malad Valley Hat",
    price: 28,
    description: "Structured athletic cap",
  },
  {
    id: "bottle",
    label: "Insulated Water Bottle (branded)",
    price: 18,
    description: "32oz BPA-free steel bottle",
  },
  {
    id: "photos",
    label: "Race Photo Package",
    price: 35,
    description: "All finish line photos, digital download",
  },
  {
    id: "plan",
    label: "Training Plan (digital)",
    price: 15,
    description: "16-week Boston-qualifier plan",
  },
];

const WAIVER_TEXT = `PARTICIPANT WAIVER AND RELEASE OF LIABILITY — MALAD VALLEY MARATHON 2025

In consideration of being permitted to participate in the Malad Valley Marathon (the "Event"), I hereby agree to the following terms and conditions:

1. ASSUMPTION OF RISK: I acknowledge that participation in the Event involves risks including, but not limited to, physical exertion, muscle strains, sprains, heart attacks, and other health issues. I am voluntarily participating in this Event and assume all risks associated with it.

2. MEDICAL CONDITION: I certify that I am physically fit and have not been advised by a medical professional against participating in this Event. I agree to seek medical clearance if there is any doubt about my fitness to participate.

3. RELEASE OF LIABILITY: I release, discharge, and hold harmless the Malad Valley Marathon, Oneida County, Malad City, their officers, employees, agents, and volunteers from any and all claims, demands, causes of action, or liability arising from my participation in the Event, including claims of negligence.

4. MEDICAL AUTHORIZATION: In the event of an emergency, I authorize Event officials to arrange for medical treatment or transportation at my expense.

5. PHOTO RELEASE: I grant permission to the Malad Valley Marathon to use any photographs or videos taken of me during the Event for promotional purposes without compensation.

6. COURSE RULES: I agree to follow all posted rules, instructions from officials, and safety guidelines. I understand that violations may result in disqualification.

7. BYSTANDER SAFETY: I understand this is a public road event and agree not to engage in conduct that endangers spectators, volunteers, or other participants.

8. GOVERNING LAW: This agreement shall be governed by the laws of the State of Idaho.

By checking the box below, I acknowledge that I have read, understand, and agree to all terms stated above.`;

export interface ExtrasData {
  addons: string[];
  donation: number;
  waiverAccepted: boolean;
}

interface Step3Props {
  racePrice: number;
  onBack: () => void;
  onNext: (data: ExtrasData) => void;
}

export default function Step3Extras({ racePrice, onBack, onNext }: Step3Props) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [donation, setDonation] = useState(0);
  const [customDonation, setCustomDonation] = useState("");
  const [waiverOpen, setWaiverOpen] = useState(false);
  const [waiverAccepted, setWaiverAccepted] = useState(false);

  const toggleAddon = (id: string) =>
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id],
    );

  const addonTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (s, a) => s + a.price,
    0,
  );
  const donationTotal = customDonation
    ? Number.parseFloat(customDonation) || 0
    : donation;
  const total = racePrice + addonTotal + donationTotal;

  const handleSubmit = () => {
    if (!waiverAccepted) return;
    onNext({
      addons: selectedAddons,
      donation: donationTotal,
      waiverAccepted: true,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <SectionHeader
          title="Optional Add-ons"
          subtitle="Enhance your race experience"
          className="mb-5"
        />
        <div className="space-y-3">
          {ADDONS.map((addon) => (
            <label
              key={addon.id}
              htmlFor={`addon-${addon.id}`}
              data-ocid={`register.addon.${addon.id}`}
              className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                selectedAddons.includes(addon.id)
                  ? "border-[#E8A835] bg-[#E8A835]/5"
                  : "border-border hover:border-[#E8A835]/40"
              }`}
            >
              <Checkbox
                id={`addon-${addon.id}`}
                checked={selectedAddons.includes(addon.id)}
                onCheckedChange={() => toggleAddon(addon.id)}
                className="data-[state=checked]:bg-[#E8A835] data-[state=checked]:border-[#E8A835]"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground">{addon.label}</p>
                <p className="text-sm text-muted-foreground">
                  {addon.description}
                </p>
              </div>
              <span className="font-bold text-[#E8A835] shrink-0">
                +${addon.price}
              </span>
            </label>
          ))}
        </div>
        {addonTotal > 0 && (
          <div className="text-right mt-3 text-sm text-muted-foreground">
            Add-ons subtotal:{" "}
            <span className="font-semibold text-foreground">${addonTotal}</span>
          </div>
        )}
      </div>

      <div className="border border-border rounded-xl p-5">
        <h3 className="font-bold text-foreground text-lg mb-1">
          Support the Malad Valley Trail Fund
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Your donation goes directly toward trail maintenance, local youth
          running programs, and course improvements for future races.
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {[10, 25, 50, 100].map((amt) => (
            <button
              key={amt}
              type="button"
              data-ocid={`register.donation_${amt}_button`}
              onClick={() => {
                setDonation(amt);
                setCustomDonation("");
              }}
              className={`px-4 py-2 rounded-lg border font-semibold text-sm transition-all ${
                donation === amt && !customDonation
                  ? "bg-[#E8A835] border-[#E8A835] text-[#0A1628]"
                  : "border-border hover:border-[#E8A835]/60 text-foreground"
              }`}
            >
              ${amt}
            </button>
          ))}
          <Input
            data-ocid="register.custom_donation_input"
            type="number"
            placeholder="Custom"
            value={customDonation}
            onChange={(e) => {
              setCustomDonation(e.target.value);
              setDonation(0);
            }}
            className="w-28 bg-card"
          />
        </div>
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <button
          type="button"
          data-ocid="register.waiver_toggle"
          onClick={() => setWaiverOpen((v) => !v)}
          className="w-full flex items-center justify-between p-4 bg-muted/40 hover:bg-muted/60 transition-colors"
        >
          <span className="font-semibold text-foreground">
            Participant Waiver & Release of Liability
          </span>
          {waiverOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {waiverOpen && (
          <div className="p-4 bg-card max-h-48 overflow-y-auto">
            <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-body">
              {WAIVER_TEXT}
            </pre>
          </div>
        )}
        <div className="flex items-start gap-3 p-4 border-t border-border">
          <Checkbox
            id="waiver"
            data-ocid="register.waiver_checkbox"
            checked={waiverAccepted}
            onCheckedChange={(v) => setWaiverAccepted(Boolean(v))}
            className="mt-0.5 data-[state=checked]:bg-[#E8A835] data-[state=checked]:border-[#E8A835]"
          />
          <Label
            htmlFor="waiver"
            className="text-sm text-foreground leading-relaxed cursor-pointer"
          >
            I have read and agree to the participant waiver and release of
            liability
          </Label>
        </div>
      </div>

      <div className="bg-muted/30 border border-border rounded-xl p-4 flex justify-between items-center">
        <span className="font-semibold text-foreground">Running Total</span>
        <span className="text-2xl font-bold text-[#E8A835]">${total}</span>
      </div>

      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          data-ocid="register.back_step3_button"
          onClick={onBack}
        >
          ← Previous
        </Button>
        <Button
          type="button"
          data-ocid="register.continue_step3_button"
          onClick={handleSubmit}
          disabled={!waiverAccepted}
          className="bg-[#E8A835] text-[#0A1628] hover:bg-[#E8A835]/90 font-bold px-8 disabled:opacity-40"
        >
          Proceed to Payment →
        </Button>
      </div>
    </div>
  );
}
