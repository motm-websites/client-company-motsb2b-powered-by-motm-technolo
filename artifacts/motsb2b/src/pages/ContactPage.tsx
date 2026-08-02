import { Helmet } from "react-helmet-async";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { companyData } from "@/data/company";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import { Loader2, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  company: z.string().min(2, "Company name is required"),
  website: z.string().optional(),
  industry: z.string().min(1, "Industry is required"),
  product: z.string().optional(),
  targetMarket: z.string().optional(),
  challenge: z.string().optional(),
  revenue: z.string().optional(),
  contactMethod: z.string().optional(),
});

export default function ContactPage() {
  const { submitLead, isSubmitting, isSuccess } = useLeadCapture();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", email: "", phone: "", company: "", website: "",
      industry: "", product: "", targetMarket: "", challenge: "",
      revenue: "", contactMethod: ""
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Flatten optional fields into the generic message for the API
    const message = `
      Website: ${values.website}
      Product: ${values.product}
      Target Market: ${values.targetMarket}
      Challenge: ${values.challenge}
      Revenue: ${values.revenue}
      Preferred Contact: ${values.contactMethod}
    `.trim();

    await submitLead({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      industry: values.industry,
      message,
    });
  };

  return (
    <div className="bg-background text-foreground pt-24 pb-24">
      <Helmet>
        <title>Contact Us | MOTSB2B Pipeline Solutions</title>
        <meta name="description" content="Request a consultation and outline your commercial acquisition objectives with MOTSB2B." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5">
            <span className="font-mono text-sm tracking-widest text-primary uppercase mb-4 block">Get in Touch</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Outline Your Objective</h1>
            <p className="text-lg text-muted-foreground mb-10">
              Provide us with a brief overview of your market, offering, and current challenge. We will review your context and schedule a call to discuss a structured pipeline approach.
            </p>
            
            <div className="p-6 bg-card-fill border border-card-edge rounded-lg space-y-6">
              <div>
                <h4 className="font-mono text-xs text-muted-foreground uppercase mb-1">Entity</h4>
                <p className="font-semibold text-white">MOTSB2B</p>
                <p className="text-sm text-primary">Powered by MOTM Technologies</p>
              </div>
              
              <div>
                <h4 className="font-mono text-xs text-muted-foreground uppercase mb-1">Focus</h4>
                <p className="text-sm text-white">B2B Commercial Execution, Pipeline Development</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 bg-[#050B16] border border-card-edge rounded-xl shadow-2xl">
              {isSuccess ? (
                <div className="py-16 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white mb-4">Request Received</h3>
                  <p className="text-muted-foreground text-lg max-w-md">
                    Our team will review your objectives and contact you shortly to outline a potential execution strategy.
                  </p>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl><Input {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Work Email *</FormLabel>
                          <FormControl><Input type="email" {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone *</FormLabel>
                          <FormControl><Input {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="company" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company *</FormLabel>
                          <FormControl><Input {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="website" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Website</FormLabel>
                          <FormControl><Input {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="industry" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Industry *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card-fill border-card-edge">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {companyData.industries.map(i => (
                                <SelectItem key={i.slug} value={i.slug}>{i.name}</SelectItem>
                              ))}
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="product" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Product or Service</FormLabel>
                          <FormControl><Input placeholder="e.g. Industrial Automation" {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="targetMarket" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target Market (Geo / Size)</FormLabel>
                          <FormControl><Input placeholder="e.g. EU, Mid-market" {...field} className="bg-card-fill border-card-edge" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <FormField control={form.control} name="challenge" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Sales Challenge</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe the friction in your pipeline..." className="resize-none h-24 bg-card-fill border-card-edge" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="revenue" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly/Annual Revenue Range</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-card-fill border-card-edge"><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="<1M">Under $1M</SelectItem>
                              <SelectItem value="1M-5M">$1M - $5M</SelectItem>
                              <SelectItem value="5M-20M">$5M - $20M</SelectItem>
                              <SelectItem value=">20M">Over $20M</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="contactMethod" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Contact Method</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-card-fill border-card-edge"><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="phone">Phone call</SelectItem>
                              <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base font-semibold mt-4">
                      {isSubmitting ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting</> : "Request Consultation"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
