import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  { number: 1, label: 'Business Info' },
  { number: 2, label: 'Brand Identity' },
  { number: 3, label: 'Content' },
  { number: 4, label: 'Features' },
  { number: 5, label: 'Review' },
]

export default function WizardProgress({ currentStep }) {
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100

  return (
    <div className="w-full">
      {/* Progress bar */}
      <div className="relative mb-8">
        {/* Track */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 mx-8 sm:mx-12" />
        {/* Fill */}
        <div
          className="absolute top-5 left-0 h-0.5 bg-[hsl(152,100%,32%)] mx-8 sm:mx-12 transition-all duration-500"
          style={{ width: `calc(${progress}% - 4rem)` }}
        />

        {/* Step indicators */}
        <div className="relative flex justify-between">
          {steps.map((step) => {
            const isCompleted = step.number < currentStep
            const isActive = step.number === currentStep

            return (
              <div key={step.number} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300',
                    isCompleted
                      ? 'border-[hsl(152,100%,32%)] bg-[hsl(152,100%,32%)] text-white'
                      : isActive
                      ? 'border-[hsl(152,100%,32%)] bg-white text-[hsl(152,100%,32%)]'
                      : 'border-gray-200 bg-white text-gray-400'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{step.number}</span>
                  )}
                </div>
                <span
                  className={cn(
                    'hidden text-xs font-medium sm:block',
                    isActive ? 'text-[hsl(152,100%,32%)]' : isCompleted ? 'text-gray-600' : 'text-gray-400'
                  )}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile: current step label */}
      <div className="sm:hidden text-center mb-2">
        <span className="text-sm font-medium text-[hsl(152,100%,32%)]">
          Step {currentStep} of {steps.length} — {steps[currentStep - 1].label}
        </span>
      </div>
    </div>
  )
}
