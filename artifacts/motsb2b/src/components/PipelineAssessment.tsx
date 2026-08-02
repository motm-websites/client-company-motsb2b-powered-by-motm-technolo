import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { companyData } from "@/data/company";
import { CheckCircle2, ChevronRight, Activity } from "lucide-react";
import { ConsultationModal } from "@/components/ConsultationModal";

export function PipelineAssessment() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    industry: "",
    challenge: "",
    outcome: ""
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const steps = [
    {
      title: "What best describes your business?",
      key: "industry",
      options: [
        "Manufacturing",
        "Engineering",
        "B2B Technology",
        "Professional Services",
        "Other"
      ]
    },
    {
      title: "What is your current sales challenge?",
      key: "challenge",
      options: companyData.painPoints
    },
    {
      title: "What outcome are you targeting?",
      key: "outcome",
      options: [
        "Qualified meetings",
        "Sales-qualified opportunities",
        "Measurable pipeline growth",
        "Outsourced commercial execution"
      ]
    }
  ];

  const currentStepData = steps[step - 1];

  const handleSelect = (option: string) => {
    setSelections(prev => ({ ...prev, [currentStepData.key]: option }));
    if (step < steps.length) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      setTimeout(() => setStep(4), 300); // Result step
    }
  };

  const getRecommendedService = () => {
    if (selections.outcome === "Outsourced commercial execution") return "Sales Outsourcing";
    if (selections.challenge.includes("New Segments")) return "Market Research & Account Mapping";
    if (selections.challenge === "Inconsistent Pipeline") return "B2B Lead Generation";
    return "Appointment Setting";
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-card-fill border-card-edge border rounded-xl overflow-hidden shadow-2xl shadow-black/50 backdrop-blur-sm">
      <div className="bg-black/40 p-4 border-b border-card-edge flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Pipeline Assessment Engine</span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-1.5 w-8 rounded-full ${i <= step && step < 4 ? 'bg-primary' : i < step ? 'bg-primary/50' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>

      <div className="p-8 md:p-12 min-h-[360px] relative">
        <AnimatePresence mode="wait">
          {step < 4 ? (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <h3 className="font-display text-2xl md:text-3xl font-semibold mb-8 text-white">
                {currentStepData.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                {currentStepData.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSelect(option)}
                    className={`text-left p-4 rounded-lg border transition-all duration-200 ${
                      selections[currentStepData.key as keyof typeof selections] === option
                        ? "border-primary bg-primary/10 text-white"
                        : "border-card-edge bg-white/5 text-muted-foreground hover:border-primary/50 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col h-full items-center text-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4 text-white">Analysis Complete</h3>
              <p className="text-muted-foreground mb-8 max-w-lg text-balance">
                Based on your profile as a <strong className="text-white">{selections.industry}</strong> business dealing with <strong className="text-white">{selections.challenge.toLowerCase()}</strong>, our recommended primary approach for driving <strong className="text-white">{selections.outcome.toLowerCase()}</strong> is <strong className="text-primary">{getRecommendedService()}</strong>.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8 text-base"
                >
                  Discuss This Plan
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => { setStep(1); setSelections({ industry: "", challenge: "", outcome: "" }); }}
                  className="border-card-edge text-muted-foreground hover:text-white h-12"
                >
                  Restart Assessment
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <ConsultationModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        prefilledData={{
          industry: selections.industry === "Manufacturing" || selections.industry === "Engineering" || selections.industry === "Professional Services" ? selections.industry.toLowerCase() : "other",
          message: `Identified Challenge: ${selections.challenge}\nTarget Outcome: ${selections.outcome}`
        }}
      />
    </div>
  );
}
