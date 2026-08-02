import { Helmet } from "react-helmet-async";
import { companyData } from "@/data/company";
import { Building2, Target, MessageSquare } from "lucide-react";

export default function IndustriesPage() {
  return (
    <div className="bg-background text-foreground pt-24 pb-24">
      <Helmet>
        <title>Industries We Serve | MOTSB2B</title>
        <meta name="description" content="We specialize in B2B lead generation and sales execution for Manufacturing, Engineering, Industrial Services, and B2B Technology." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-20 text-center mx-auto">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Industry Expertise</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Built for Complex B2B Sales</h1>
          <p className="text-xl text-muted-foreground text-balance">
            We don't do B2C. We don't do eCommerce. We focus entirely on high-ticket, long-cycle commercial execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {companyData.industries.map((ind) => (
            <div key={ind.slug} className="bg-card-fill border border-card-edge rounded-xl overflow-hidden flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-[#050B16]">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                <img 
                  src={ind.image} 
                  alt={ind.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                />
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display text-2xl font-semibold text-white mb-4">{ind.name}</h3>
                
                <div className="space-y-4 mb-6 flex-1">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-xs font-mono uppercase text-muted-foreground">The Challenge</span>
                    </div>
                    <p className="text-sm text-white/90 pl-6 border-l border-card-edge">{ind.pains[0]}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="text-xs font-mono uppercase text-muted-foreground">Our Approach</span>
                    </div>
                    <p className="text-sm text-white/90 pl-6 border-l border-card-edge">{ind.solution}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      <span className="text-xs font-mono uppercase text-muted-foreground">Target Buyers</span>
                    </div>
                    <div className="pl-6 flex flex-wrap gap-2">
                      {ind.buyerRoles.map(role => (
                        <span key={role} className="text-[10px] bg-white/5 border border-card-edge text-muted-foreground px-2 py-0.5 rounded">
                          {role}
                        </span>
                      ))}
                    </div>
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
