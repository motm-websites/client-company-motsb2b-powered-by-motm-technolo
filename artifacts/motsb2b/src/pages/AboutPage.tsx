import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { companyData } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Check, X, Shield, Users, LineChart, Target, Zap, Clock } from "lucide-react";
import { ConsultationModal } from "@/components/ConsultationModal";

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background text-foreground pt-24 pb-24">
      <Helmet>
        <title>About Us | MOTSB2B Powered by MOTM</title>
        <meta name="description" content="MOTSB2B is a focused commercial acquisition entity powered by MOTM Technologies, executing end-to-end B2B pipeline generation." />
      </Helmet>

      {/* Hero & Positioning */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-24">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Our Identity</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 text-balance">
            A precise instrument for commercial acquisition.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-balance">
            MOTSB2B is not a generic digital agency. We are a specialized execution unit powered by MOTM Technologies, designed explicitly to help B2B manufacturers and engineering companies build qualified sales pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="p-6 bg-card-fill border border-card-edge rounded-lg">
            <h3 className="text-3xl font-display font-bold text-white mb-2">150+</h3>
            <p className="text-sm text-muted-foreground font-mono uppercase">B2B Companies Supported</p>
          </div>
          <div className="p-6 bg-card-fill border border-card-edge rounded-lg">
            <h3 className="text-xl font-display font-bold text-white mb-2">100%</h3>
            <p className="text-sm text-muted-foreground font-mono uppercase">Industrial Focus</p>
          </div>
          <div className="p-6 bg-card-fill border border-card-edge rounded-lg">
            <h3 className="text-xl font-display font-bold text-white mb-2">Human + AI</h3>
            <p className="text-sm text-muted-foreground font-mono uppercase">Enabled Execution</p>
          </div>
          <div className="p-6 bg-card-fill border border-card-edge rounded-lg">
            <h3 className="text-xl font-display font-bold text-white mb-2">Weekly</h3>
            <p className="text-sm text-muted-foreground font-mono uppercase">MIS & Review</p>
          </div>
        </div>
      </section>

      {/* IS vs IS NOT */}
      <section className="bg-card-fill border-y border-card-edge py-20 mb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">What we are NOT</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-destructive/50 flex-shrink-0 mt-0.5" />
                  <span>A thin agency brochure building pretty but useless websites.</span>
                </li>
                <li className="flex gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-destructive/50 flex-shrink-0 mt-0.5" />
                  <span>A raw database vendor selling unverified email lists.</span>
                </li>
                <li className="flex gap-3 text-muted-foreground">
                  <X className="w-5 h-5 text-destructive/50 flex-shrink-0 mt-0.5" />
                  <span>A "guaranteed 100 meetings a month" spam factory.</span>
                </li>
              </ul>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">What we ARE</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary/50 flex-shrink-0 mt-0.5" />
                  <span>A focused commercial acquisition partner for complex sales.</span>
                </li>
                <li className="flex gap-3 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary/50 flex-shrink-0 mt-0.5" />
                  <span>An end-to-end execution model managing the entire outbound lifecycle.</span>
                </li>
                <li className="flex gap-3 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary/50 flex-shrink-0 mt-0.5" />
                  <span>Data-driven researchers mapping total addressable markets.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-24">
        <div className="text-center mb-16">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">The Difference</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Why industrial companies trust us</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.differentiators.map((diff, idx) => {
            const icons = [Shield, Target, Zap, Clock, LineChart, Users];
            const Icon = icons[idx % icons.length];
            return (
              <div key={idx} className="p-6 border border-card-edge rounded-lg bg-[#050B16]">
                <Icon className="w-6 h-6 text-primary mb-4" />
                <h4 className="font-display text-lg font-semibold text-white mb-2">{diff.title}</h4>
                <p className="text-sm text-muted-foreground">{diff.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Delivery & Qualification */}
      <section className="bg-card-fill border-y border-card-edge py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Delivery Model</span>
              <h2 className="font-display text-3xl font-semibold text-white mb-6">Execution over Consultation</h2>
              <p className="text-muted-foreground mb-6">
                Consultants give you a PDF and leave. We build the system and operate it. We identify the accounts, find the contacts, write the messaging, deploy the sequences, handle the objections, and book the meeting directly onto your calendar.
              </p>
              <div className="p-4 border border-card-edge bg-[#050B16] rounded flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Powered by MOTM Technologies</h5>
                  <p className="text-xs text-muted-foreground">Backed by robust infrastructure and deep market intelligence.</p>
                </div>
              </div>
            </div>
            
            <div>
              <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Qualification Framework</span>
              <h2 className="font-display text-3xl font-semibold text-white mb-6">The Pipeline Hierarchy</h2>
              <div className="space-y-4">
                {companyData.qualificationStages.map((stage, idx) => (
                  <div key={idx} className="flex gap-4 p-3 bg-[#050B16] border border-card-edge rounded items-center">
                    <div className="w-8 font-mono text-sm text-primary">0{idx + 1}</div>
                    <div>
                      <div className="text-sm font-semibold text-white">{stage.stage}</div>
                      <div className="text-xs text-muted-foreground">{stage.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl font-bold text-white mb-6">Ready to execute?</h2>
        <p className="text-xl text-muted-foreground mb-8">
          Let's build a predictable commercial acquisition engine for your business.
        </p>
        <Button 
          size="lg" 
          className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-lg font-semibold"
          onClick={() => setIsModalOpen(true)}
        >
          Get a B2B Pipeline Plan
        </Button>
      </section>

      <ConsultationModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
