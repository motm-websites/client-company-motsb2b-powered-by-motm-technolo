import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#03060c] border-t border-card-edge pt-20 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="h-9 flex items-center">
                <img
                  src="/logo.png"
                  alt="MOTSB2B"
                  className="h-full w-auto object-contain"
                  style={{ maxWidth: "180px" }}
                />
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              B2B Lead Generation, ABM, Appointment Setting and Sales Outsourcing for Indian Companies.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/services/b2b-lead-generation" className="hover:text-primary transition-colors">B2B Lead Generation</Link></li>
              <li><Link href="/services/appointment-setting" className="hover:text-primary transition-colors">Appointment Setting</Link></li>
              <li><Link href="/services/account-based-marketing" className="hover:text-primary transition-colors">Account-Based Marketing</Link></li>
              <li><Link href="/services/sales-outsourcing" className="hover:text-primary transition-colors">Sales Outsourcing</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/industries" className="hover:text-primary transition-colors">Industries Served</Link></li>
              <li><Link href="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Insights</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/insights" className="hover:text-primary transition-colors">All Articles</Link></li>
              <li><Link href="/insights/b2b-lead-generation-india-guide" className="hover:text-primary transition-colors">Lead Gen Guide</Link></li>
              <li><Link href="/insights/account-based-marketing-industrial-b2b" className="hover:text-primary transition-colors">ABM for Industrials</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-card-edge pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MOTSB2B. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">Powered by</span>
            <span className="text-xs font-semibold text-white tracking-wider">MOTM Technologies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
