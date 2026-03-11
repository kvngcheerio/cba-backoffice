interface EnrollmentProgressProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export function EnrollmentProgress({ currentStep, totalSteps, labels }: EnrollmentProgressProps) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs text-text-secondary">
        <span>Step {currentStep} of {totalSteps}</span>
        <span>{labels[currentStep - 1]}</span>
      </div>
      <div className="flex gap-1.5">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < currentStep ? 'bg-accent' : 'bg-border'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
