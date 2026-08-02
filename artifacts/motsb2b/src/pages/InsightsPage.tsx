import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { posts } from "@/data/posts";
import { ArrowRight, BookOpen, Clock, Tag } from "lucide-react";

export default function InsightsPage() {
  return (
    <div className="bg-background text-foreground pt-24 pb-24">
      <Helmet>
        <title>Insights & Strategies | MOTSB2B</title>
        <meta name="description" content="Practical guides and strategies for B2B lead generation, account-based marketing, and appointment setting in India." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Insights</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Execution Knowledge</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Tactical perspectives on building outbound pipeline for industrial and B2B companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`}>
              <article className="group h-full bg-card-fill border border-card-edge rounded-xl overflow-hidden flex flex-col transition-all hover:bg-white/5">
                <div className="aspect-[16/9] overflow-hidden bg-[#050B16] relative">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                  />
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-2 py-1 bg-[#050B16]/80 backdrop-blur border border-card-edge rounded text-white">
                      <Tag className="w-3 h-3 text-primary" /> {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors line-clamp-3">
                    {post.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center text-sm font-medium text-white mt-auto">
                    <BookOpen className="w-4 h-4 text-primary mr-2" />
                    Read Article <ArrowRight className="ml-1 w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
