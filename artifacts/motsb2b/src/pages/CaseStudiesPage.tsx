import { Helmet } from "react-helmet-async";
import { companyData } from "@/data/company";
import { ArrowRight } from "lucide-react";

export default function CaseStudiesPage() {
  return (
    <div className="bg-background text-foreground pt-24 pb-24">
      <Helmet>
        <title>Case Studies & Execution | MOTSB2B</title>
        <meta name="description" content="Review our execution examples and see how we build pipeline for manufacturing, engineering, and B2B software companies." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-20 text-center mx-auto">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Execution Examples</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Proven Pipeline Outcomes</h1>
          <p className="text-xl text-muted-foreground text-balance">
            We don't invent ROI numbers. We focus on qualitative outcomes and factual execution capabilities. Here is how we deploy our services in the real world.
          </p>
        </div>

        <div className="space-y-16">
          {companyData.caseStudies.map((study) => (
            <div key={study.slug} className="bg-card-fill border border-card-edge rounded-xl overflow-hidden flex flex-col md:flex-row">
              <div className="w-full md:w-2/5 lg:w-1/3 relative bg-[#050B16] min-h-[300px]">
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050B16] hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] to-transparent md:hidden" />
              </div>
              
              <div className="w-full md:w-3/5 lg:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex gap-2 flex-wrap mb-6">
                  {study.services.map(svc => (
                    <span key={svc} className="text-xs font-mono uppercase tracking-wider px-3 py-1 border border-primary/30 rounded bg-primary/10 text-primary">
                      {svc}
                    </span>
                  ))}
                </div>
                
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">{study.title}</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-mono text-muted-foreground uppercase mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-destructive rounded-full" /> The Challenge
                    </h4>
                    <p className="text-white/90 text-sm leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-mono text-muted-foreground uppercase mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" /> The Outcome
                    </h4>
                    <p className="text-white/90 text-sm leading-relaxed">{study.outcome}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
