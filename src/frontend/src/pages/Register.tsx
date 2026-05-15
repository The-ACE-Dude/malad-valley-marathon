import type { RaceCategory } from "@/types";
import { ChevronRight, Home } from "lucide-react";
import { useState } from "react";
import Step1Race from "./register/Step1Race";
import Step2Details from "./register/Step2Details";
import type { DetailsFormData } from "./register/Step2Details";
import Step3Extras from "./register/Step3Extras";
import type { ExtrasData } from "./register/Step3Extras";
import Step4Payment from "./register/Step4Payment";
import StepIndicator from "./register/StepIndicator";

const RACE_PRICES: Record<RaceCategory, number> = {
  marathon: 125,
  "half-marathon": 85,
  "10k": 55,
  "5k": 35,
};

const RACE_START_TIMES: Record<RaceCategory, string> = {
  marathon: "7:00 AM",
  "half-marathon": "7:30 AM",
  "10k": "8:00 AM",
  "5k": "8:15 AM",
};

const STEP_TITLES = [
  {
    title: "Choose Your Race",
    subtitle: "Select the distance that matches your goals",
  },
  {
    title: "Your Details",
    subtitle: "Tell us about yourself so we can personalize your experience",
  },
  {
    title: "Extras & Waiver",
    subtitle: "Add merchandise, make a donation, and accept the waiver",
  },
  {
    title: "Payment",
    subtitle: "Review your order and complete your registration",
  },
];

export default function Register() {
  const [step, setStep] = useState(1);
  const [selectedRace, setSelectedRace] = useState<RaceCategory | null>(null);
  const [details, setDetails] = useState<DetailsFormData | null>(null);
  const [extras, setExtras] = useState<ExtrasData | null>(null);

  const racePrice = selectedRace ? RACE_PRICES[selectedRace] : 0;
  const startTime = selectedRace ? RACE_START_TIMES[selectedRace] : "";

  return (
    <>
      {/* Hero */}
      <div className="h-64 bg-gradient-to-r from-[#0A1628] to-[#1A3A2A] flex flex-col justify-end pb-8 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <nav
            className="flex items-center gap-1.5 text-sm text-white/50 mb-3"
            aria-label="Breadcrumb"
          >
            <a
              href="/"
              className="flex items-center gap-1 hover:text-white/80 transition-colors"
            >
              <Home size={13} /> Home
            </a>
            <ChevronRight size={13} />
            <span className="text-white/80">Register</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Register for the Race
          </h1>
          <p className="text-white/70 mt-2 text-lg">
            Secure your spot in Idaho's premier Boston-qualifying marathon
          </p>
        </div>
      </div>

      {/* Form body */}
      <div className="bg-background min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <StepIndicator currentStep={step} />

          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            {/* Step header */}
            <div className="border-b border-border px-6 py-5 bg-muted/20">
              <h2 className="text-xl font-bold text-foreground">
                {STEP_TITLES[step - 1].title}
              </h2>
              <p className="text-muted-foreground text-sm mt-0.5">
                {STEP_TITLES[step - 1].subtitle}
              </p>
            </div>

            {/* Step body */}
            <div className="p-6">
              {step === 1 && (
                <Step1Race
                  selected={selectedRace}
                  onSelect={setSelectedRace}
                  onNext={() => setStep(2)}
                />
              )}
              {step === 2 && (
                <Step2Details
                  defaultValues={details ?? undefined}
                  onBack={() => setStep(1)}
                  onNext={(data) => {
                    setDetails(data);
                    setStep(3);
                  }}
                />
              )}
              {step === 3 && selectedRace && (
                <Step3Extras
                  racePrice={racePrice}
                  onBack={() => setStep(2)}
                  onNext={(data) => {
                    setExtras(data);
                    setStep(4);
                  }}
                />
              )}
              {step === 4 && selectedRace && details && extras && (
                <Step4Payment
                  race={selectedRace}
                  racePrice={racePrice}
                  startTime={startTime}
                  extras={extras}
                  participantName={`${details.firstName} ${details.lastName}`}
                  participantEmail={details.email}
                  onBack={() => setStep(3)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
