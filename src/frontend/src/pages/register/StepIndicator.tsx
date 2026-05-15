interface Step {
  number: number;
  label: string;
}

const STEPS: Step[] = [
  { number: 1, label: "Choose Race" },
  { number: 2, label: "Your Details" },
  { number: 3, label: "Extras & Waiver" },
  { number: 4, label: "Payment" },
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, i) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${
                step.number < currentStep
                  ? "bg-[#E8A835] border-[#E8A835] text-[#0A1628]"
                  : step.number === currentStep
                    ? "bg-[#0A1628] border-[#E8A835] text-[#E8A835]"
                    : "bg-muted border-border text-muted-foreground"
              }`}
            >
              {step.number < currentStep ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <title>Completed</title>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                step.number
              )}
            </div>
            <span
              className={`mt-1.5 text-xs font-medium hidden sm:block ${
                step.number === currentStep
                  ? "text-[#E8A835]"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`w-16 md:w-24 h-0.5 mx-1 transition-all duration-300 ${
                step.number < currentStep ? "bg-[#E8A835]" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
