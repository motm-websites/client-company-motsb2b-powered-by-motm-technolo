import { useRoute, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Clock, Calendar, Tag, ChevronDown } from "lucide-react";
import { posts } from "@/data/posts";
import NotFound from "./not-found";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ConsultationModal } from "@/components/ConsultationModal";

export default function InsightsPostPage() {
  const [match, params] = useRoute("/insights/:slug");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (!match || !params?.slug) return <NotFound />;
  
  const post = posts.find(p => p.slug === params.slug);
  if (!post) return <NotFound />;

  // Generate some realistic dummy content structure based on the post metadata
  // Since we are building a premium site, the text should feel substantial.
  const isLeadGen = post.slug.includes("lead-generation");
  const isABM = post.slug.includes("account-based");
  
  return (
    <div className="bg-background text-foreground pt-24 pb-24 min-h-screen">
      <Helmet>
        <title>{post.title} | MOTSB2B Insights</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 md:px-8">
        <Link href="/insights" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-white mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to insights
        </Link>
        
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase text-muted-foreground tracking-wider mb-6">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-card-fill border border-card-edge rounded text-primary">
              <Tag className="w-3.5 h-3.5" /> {post.category}
            </span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            {post.title}
          </h1>
        </div>

        <div className="aspect-video md:aspect-[21/9] rounded-xl overflow-hidden border border-card-edge bg-[#050B16] mb-16">
          <img 
            src={post.image} 
            alt=""
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none 
          prose-headings:font-display prose-headings:font-semibold prose-headings:text-white
          prose-p:text-muted-foreground prose-p:leading-relaxed
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          prose-strong:text-white prose-strong:font-semibold
          prose-ul:text-muted-foreground prose-li:marker:text-primary">
          
          <p className="text-xl text-white/90 font-medium mb-12 border-l-2 border-primary pl-6">
            {post.excerpt}
          </p>

          <h2 className="text-2xl mt-12 mb-6">The Current State of Commercial Execution</h2>
          <p>
            In the industrial and engineering sectors, a dangerous complacency has settled over sales teams. For decades, revenue growth was largely driven by legacy relationships, repeat orders, and incoming referrals. But as markets globalize and competition intensifies, relying exclusively on inbound interest is no longer a viable strategy for scale.
          </p>
          <p>
            The shift from reactive order-taking to proactive pipeline generation requires a fundamental rewiring of how a company approaches the market. It demands precision, discipline, and a willingness to invest in structured outbound methodologies.
          </p>

          <h2 className="text-2xl mt-12 mb-6">Why Traditional Approaches Fail</h2>
          <p>
            Most companies attempt to solve the pipeline problem by simply hiring more salespeople. They bring on executives with "Rolodexes" or junior reps tasked with cold calling lists bought off the internet. Both approaches reliably fail because they ignore the systemic requirements of modern {post.category.toLowerCase()}:
          </p>
          <ul className="list-disc pl-6 space-y-2 my-6">
            <li><strong>Poor Data Foundation:</strong> Outreach based on outdated, unverified contact lists immediately kills sender reputation and wastes rep time.</li>
            <li><strong>Generic Messaging:</strong> Sending the same "company profile" PDF to every prospect regardless of their specific role or industry pain point.</li>
            <li><strong>Lack of Multi-Touch Persistence:</strong> Giving up after two attempts when data shows it takes 8-12 touches to engage a senior technical buyer.</li>
            <li><strong>Misalignment of Resources:</strong> Forcing senior, highly-paid technical closers to prospect and scrub data, reducing their time in front of actual buyers.</li>
          </ul>

          <h2 className="text-2xl mt-12 mb-6">The Execution Framework</h2>
          <p>
            To build a predictable machine, {isABM ? 'Account-Based Marketing' : isLeadGen ? 'Lead Generation' : 'Appointment Setting'} must be treated as a distinct operational function, separate from closing. The framework requires three core pillars:
          </p>
          <div className="grid md:grid-cols-3 gap-6 my-8 not-prose">
            <div className="p-5 border border-card-edge bg-card-fill rounded">
              <div className="font-mono text-xs text-primary mb-2">01</div>
              <h4 className="font-semibold text-white mb-2">Intelligence</h4>
              <p className="text-sm text-muted-foreground">Rigorous account mapping and verified contact data creation.</p>
            </div>
            <div className="p-5 border border-card-edge bg-card-fill rounded">
              <div className="font-mono text-xs text-primary mb-2">02</div>
              <h4 className="font-semibold text-white mb-2">Engagement</h4>
              <p className="text-sm text-muted-foreground">Multi-channel sequences executing tailored, pain-focused messaging.</p>
            </div>
            <div className="p-5 border border-card-edge bg-card-fill rounded">
              <div className="font-mono text-xs text-primary mb-2">03</div>
              <h4 className="font-semibold text-white mb-2">Qualification</h4>
              <p className="text-sm text-muted-foreground">Rigid criteria ensuring only actual opportunities reach the calendar.</p>
            </div>
          </div>

          <h2 className="text-2xl mt-12 mb-6">Measuring What Matters</h2>
          <p>
            Vanity metrics like email open rates or social media impressions have no place in a serious commercial operation. The only metrics that matter are:
          </p>
          <ul>
            <li>Number of qualified accounts engaged per week.</li>
            <li>Number of introductory meetings secured with decision-makers.</li>
            <li>Volume of verified pipeline generated ($ value).</li>
            <li>Cost per qualified opportunity.</li>
          </ul>
          <p>
            By focusing exclusively on these lagging indicators, teams can reverse-engineer the required activity levels at the top of the funnel.
          </p>

          <h2 className="text-2xl mt-16 mb-6 pt-12 border-t border-card-edge">Frequently Asked Questions</h2>
          <div className="not-prose mb-16">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-card-edge">
                <AccordionTrigger className="text-white hover:text-primary">How long does it take to see results from this approach?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  In industrial and complex B2B sectors, the setup and mapping phase typically takes 3-4 weeks. Outreach begins in month two, and consistent meeting flow usually stabilizes by month three. It is a compounding asset, not an overnight fix.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-card-edge">
                <AccordionTrigger className="text-white hover:text-primary">Do we need new software tools?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  No. While we utilize an extensive tech stack to execute the campaigns (data providers, sequencing engines, intent monitors), our clients only need their existing CRM and email infrastructure. We handle the technical execution.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-card-edge">
                <AccordionTrigger className="text-white hover:text-primary">How do you ensure the messaging sounds technical enough?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We don't try to sound like engineers—we sound like business peers addressing commercial pain points. We collaborate with your product SMEs during onboarding to extract the core value propositions, but the outreach focuses on business outcomes, not technical spec sheets.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

        </div>

        <div className="mt-16 p-8 md:p-12 bg-primary/10 border border-primary/20 rounded-xl text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">Need help implementing this?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            MOTSB2B builds and operates these precise commercial engines for industrial companies across India.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() => setIsModalOpen(true)}
          >
            Discuss Your Pipeline Strategy
          </Button>
        </div>
      </article>

      <ConsultationModal open={isModalOpen} onOpenChange={setIsModalOpen} prefilledData={{ message: `I read the article "${post.title}" and would like to discuss implementing this strategy.` }} />
    </div>
  );
}
