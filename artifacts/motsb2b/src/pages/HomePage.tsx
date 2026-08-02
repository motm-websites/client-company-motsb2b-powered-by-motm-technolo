import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Target, Activity, Users, LineChart, Globe, Zap } from "lucide-react";
import { PipelineAssessment } from "@/components/PipelineAssessment";
import { ConsultationModal } from "@/components/ConsultationModal";
import { companyData } from "@/data/company";
import { posts } from "@/data/posts";
import { images } from "@/data/images";
import { animations } from "@/lib/animations";

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background text-foreground">
      <Helmet>
        <title>B2B Lead Generation, ABM & Sales Outsourcing India | MOTSB2B</title>
        <meta name="description" content="Generate qualified B2B opportunities with market research, targeted outreach, ABM, appointment setting, sales outsourcing and digital visibility support. Powered by MOTM Technologies." />
      </Helmet>

      {/* Announcement Bar */}
      <div className="bg-primary/10 border-b border-primary/20 text-center py-2 px-4 relative z-20">
        <p className="text-xs text-primary font-medium tracking-wide font-mono text-balance">
          MOTS B2B is powered by MOTM Technologies — supporting B2B companies with market research, outreach, sales execution and digital visibility.
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90dvh] flex items-center pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#050B16]/80 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-transparent to-transparent z-20" />
          <img 
            src={images.heroBackground} 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={animations.staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={animations.fadeUp} className="mb-6 flex items-center gap-2">
              <span className="h-[1px] w-8 bg-primary"></span>
              <span className="font-mono text-sm tracking-widest text-primary uppercase">Precision Commercial Engine</span>
            </motion.div>
            
            <motion.h1 variants={animations.fadeUp} className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1] text-balance">
              The B2B Pipeline <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Engineered.</span>
            </motion.h1>
            
            <motion.p variants={animations.fadeUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed text-balance">
              Tell us your product, target industry and sales objective. We outline and execute a practical market-development approach to generate qualified meetings and pipeline.
            </motion.p>
            
            <motion.div variants={animations.fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-base font-semibold"
                onClick={() => setIsModalOpen(true)}
              >
                Get a B2B Pipeline Plan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-card-edge bg-card-fill hover:bg-white/5 hover:text-white h-14 px-8 text-base font-medium"
                asChild
              >
                <Link href="/services">View How We Work</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-24 bg-[#050B16] border-y border-card-edge relative">
        <div className="absolute inset-0 bg-blueprint-grid opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">The Reality</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Why internal sales teams miss targets</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyData.painPoints.map((pain, idx) => (
              <div key={idx} className="p-6 bg-card-fill border border-card-edge rounded-lg flex items-start gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-destructive flex-shrink-0" />
                <p className="text-white font-medium">{pain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Assessment */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Diagnosis</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">Build Your Outbound Strategy</h2>
            <p className="text-muted-foreground">Diagnose your current challenge to see the precise mechanism we use to fix it.</p>
          </div>
          
          <PipelineAssessment />
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-card-fill border-t border-card-edge">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Our Services</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white max-w-2xl">End-to-end commercial execution without the overhead.</h2>
            </div>
            <Button variant="ghost" className="text-primary hover:text-white hover:bg-transparent px-0" asChild>
              <Link href="/services" className="flex items-center">
                View all capabilities <ChevronRight className="ml-1 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyData.services.map((service, idx) => {
              const icons = [Target, Activity, Users, LineChart, Globe, Zap];
              const Icon = icons[idx % icons.length];
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <motion.div 
                    whileHover="hover"
                    initial="rest"
                    variants={animations.cardHover}
                    className="p-8 h-full bg-[#050B16] border border-card-edge rounded-xl group cursor-pointer flex flex-col transition-colors hover:bg-card-fill"
                  >
                    <Icon className="w-8 h-8 text-primary mb-6" />
                    <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{service.description}</p>
                    <div className="flex items-center text-sm font-medium text-white mt-auto">
                      Explore Service <ArrowRight className="ml-2 w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Industries Marquee */}
      <section className="py-16 border-y border-card-edge overflow-hidden bg-[#050B16]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 text-center">
          <span className="font-mono text-sm tracking-widest text-primary uppercase">Industries Served</span>
        </div>
        <div className="relative flex overflow-x-hidden w-full group">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 py-4">
            {companyData.industries.map((ind, idx) => (
              <span key={`1-${idx}`} className="text-lg md:text-xl font-display text-muted-foreground/60 font-medium">
                {ind.name}
              </span>
            ))}
            {/* Duplicate for infinite effect */}
            {companyData.industries.map((ind, idx) => (
              <span key={`2-${idx}`} className="text-lg md:text-xl font-display text-muted-foreground/60 font-medium">
                {ind.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Qualification Framework */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">The Process</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">We don't generate leads. We generate pipeline.</h2>
            <p className="text-muted-foreground mb-8 text-balance">
              Our qualification framework ensures your senior sales resources are only spending time on accounts with verified pain points and budget.
            </p>
            <Button 
              className="bg-white text-black hover:bg-white/90 font-medium"
              onClick={() => setIsModalOpen(true)}
            >
              Discuss Your Pipeline
            </Button>
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            {companyData.qualificationStages.map((stage, idx) => (
              <div key={idx} className="relative pl-8 pb-8 border-l border-card-edge last:border-0 last:pb-0">
                <div className="absolute left-0 top-0 w-3 h-3 -translate-x-[6.5px] rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                  <div className="w-1 h-1 bg-primary rounded-full" />
                </div>
                <div className="-mt-1.5">
                  <h4 className="text-lg font-semibold text-white mb-2">{stage.stage}</h4>
                  <p className="text-muted-foreground text-sm">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-24 bg-card-fill border-y border-card-edge">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Capabilities</span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Execution Examples</h2>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link href="/case-studies">View all <ChevronRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyData.caseStudies.map((study) => (
              <div key={study.slug} className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-6 border border-card-edge relative bg-[#050B16]">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-transparent to-transparent opacity-80" />
                </div>
                <div className="flex gap-2 flex-wrap mb-4">
                  {study.services.slice(0, 2).map(svc => (
                    <span key={svc} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-card-edge rounded bg-white/5 text-muted-foreground">
                      {svc}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-primary transition-colors">{study.title}</h3>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="border-card-edge w-full" asChild>
              <Link href="/case-studies">View All Examples</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Insights Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Execution Knowledge</span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Latest Insights</h2>
          </div>
          <Button variant="ghost" asChild className="hidden md:flex">
            <Link href="/insights">Read all articles <ChevronRight className="ml-1 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`}>
              <div className="group cursor-pointer h-full flex flex-col">
                <div className="aspect-[16/9] rounded-lg overflow-hidden mb-6 border border-card-edge relative bg-[#050B16]">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono mb-3">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-card-edge" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                <div className="flex items-center text-sm font-medium text-muted-foreground mt-auto group-hover:text-white transition-colors">
                  Read Article <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="border-card-edge w-full" asChild>
            <Link href="/insights">Read All Articles</Link>
          </Button>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Ready to scale your B2B pipeline?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Stop relying on referrals. Build a predictable, measurable commercial acquisition engine.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-lg font-semibold"
            onClick={() => setIsModalOpen(true)}
          >
            Get Your Pipeline Plan
          </Button>
        </div>
      </section>

      <ConsultationModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
