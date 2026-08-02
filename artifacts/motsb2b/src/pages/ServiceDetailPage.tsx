import { useRoute, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { companyData } from "@/data/company";
import NotFound from "./not-found";
import { useState } from "react";
import { ConsultationModal } from "@/components/ConsultationModal";

export default function ServiceDetailPage() {
  const [match, params] = useRoute("/services/:slug");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (!match || !params?.slug) return <NotFound />;
  
  const service = companyData.services.find(s => s.slug === params.slug);
  if (!service) return <NotFound />;

  return (
    <div className="bg-background text-foreground pt-24 pb-24 min-h-screen">
      <Helmet>
        <title>{service.title} | MOTSB2B Services</title>
        <meta name="description" content={service.description} />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <Link href="/services" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-white mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
        </Link>
        
        <div className="mb-12">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Service Overview</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">{service.title}</h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-20">
        <div className="aspect-video md:aspect-[21/9] rounded-xl overflow-hidden border border-card-edge bg-[#050B16]">
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white mb-6">What this includes</h3>
            <ul className="space-y-4">
              {service.includes.map((item, i) => (
                <li key={i} className="flex items-start gap-3 p-4 bg-card-fill border border-card-edge rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-display text-2xl font-semibold text-white mb-6">Who it's for</h3>
            <div className="p-6 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-white text-lg leading-relaxed">{service.forWho}</p>
            </div>
            
            <div className="mt-12">
              <h3 className="font-display text-xl font-semibold text-white mb-4">Ready to execute?</h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how {service.title.toLowerCase()} can build your pipeline.
              </p>
              <Button 
                size="lg" 
                className="w-full bg-white text-black hover:bg-white/90"
                onClick={() => setIsModalOpen(true)}
              >
                Discuss this service
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <ConsultationModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        prefilledData={{
          message: `I am interested in learning more about the ${service.title} service.`
        }}
      />
    </div>
  );
}
