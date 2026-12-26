import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface WizardStepIndicatorProps {
    currentStep: number;
    steps: string[];
}

export function WizardStepIndicator({ currentStep, steps }: WizardStepIndicatorProps) {
    return (
        <div className="flex items-center justify-between w-full mb-8">
            {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

                return (
                    <div key={index} className="flex flex-col items-center relative w-full">
                        {/* Connecting Line */}
                        {index !== 0 && (
                            <div className={cn(
                                "absolute top-4 right-[50%] w-full h-[2px]",
                                isCompleted ? "bg-primary" : "bg-muted"
                            )} />
                        )}

                        {/* Step Circle */}
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium z-10 transition-colors duration-200",
                            isActive ? "bg-primary text-primary-foreground ring-4 ring-primary/20" :
                                isCompleted ? "bg-primary text-primary-foreground" :
                                    "bg-muted text-muted-foreground"
                        )}>
                            {isCompleted ? <Check className="w-4 h-4" /> : stepNumber}
                        </div>

                        {/* Step Label */}
                        <span className={cn(
                            "mt-2 text-xs font-medium text-center",
                            isActive ? "text-primary" : "text-muted-foreground"
                        )}>
                            {step}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}
