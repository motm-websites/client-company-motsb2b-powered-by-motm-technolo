import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { companyData } from "@/data/company";

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground pt-24 pb-16">
      <Helmet>
        <title>B2B Sales Services & Lead Generation | MOTSB2B</title>
        <meta name="description" content="Explore our suite of B2B commercial execution services: Lead Generation, ABM, Appointment Setting, Market Research, and Sales Outsourcing." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Our Services</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Commercial Execution Framework</h1>
          <p className="text-xl text-muted-foreground text-balance">
            We operate as an extension of your commercial team, taking on the heavy lifting of pipeline generation, qualification, and initial meeting creation.
          </p>
        </div>

        <div className="space-y-32">
          {companyData.services.map((service, idx) => (
            <div key={service.slug} className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-card-edge bg-[#050B16] relative group">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <h2 className="font-display text-3xl font-semibold text-white mb-4">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-8 text-balance">{service.description}</p>
                
                <div className="mb-8">
                  <h4 className="text-sm font-mono text-white tracking-widest uppercase mb-4">What's Included</h4>
                  <ul className="space-y-3">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-4 bg-card-fill border border-card-edge rounded-lg mb-8">
                  <span className="text-xs font-mono text-primary uppercase block mb-1">Ideal For</span>
                  <p className="text-white text-sm">{service.forWho}</p>
                </div>
                
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href={`/services/${service.slug}`}>
                    View Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
