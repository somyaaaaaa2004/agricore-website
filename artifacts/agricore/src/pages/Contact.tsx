import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Phone number must be at least 10 digits."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent Successfully",
      description: "Our team will get back to you within 24 hours.",
    });
    form.reset();
  }

  return (
    <div className="w-full pt-20 bg-background min-h-screen">

      {/* Hero with background image */}
      <section className="relative py-28 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
          alt="Office building"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 to-primary/60" />
        <div className="relative z-10 container mx-auto text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Get In Touch</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Contact Us</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Whether you're interested in our premium properties, looking for investment opportunities, or seeking an infrastructure partner — we're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-secondary/10 border-y border-secondary/20 py-5 px-4">
        <div className="container mx-auto text-center">
          <p className="text-primary font-serif font-bold text-xl md:text-2xl">
            "Let's Build Your Future Together"
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 space-y-8"
            >
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-8">Reach Us Directly</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Registered Office</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        AGRICORE REAL ESTATES PVT. LTD.<br />
                        Madhya Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Phone Numbers</h3>
                      <a
                        href="tel:+916262302021"
                        className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                        data-testid="phone-company"
                      >
                        +91 6262302021 — Company
                      </a>
                      <a
                        href="tel:+919826087491"
                        className="block text-muted-foreground hover:text-primary transition-colors text-sm mt-1"
                        data-testid="phone-1"
                      >
                        +91 9826087491 — Mr. Gagan Kumar Patidar
                      </a>
                      <a
                        href="tel:+918815151818"
                        className="block text-muted-foreground hover:text-primary transition-colors text-sm mt-1"
                        data-testid="phone-2"
                      >
                        +91 8815151818 — Mr. Yash Patidar
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Email</h3>
                      <a href="mailto:agricorerealestates07@gmail.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                        agricorerealestates07@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Instagram</h3>
                      <a
                        href="https://www.instagram.com/agricorereal"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      >
                        @agricorereal
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Working Hours</h3>
                      <p className="text-muted-foreground text-sm">Monday – Saturday: 9:00 AM – 7:00 PM</p>
                      <p className="text-muted-foreground text-sm">Sunday: By Appointment</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTAs */}
              <div className="bg-[#25D366]/10 p-6 rounded-xl border border-[#25D366]/20">
                <div className="flex items-center gap-3 mb-3">
                  <MessageCircle className="w-7 h-7 text-[#25D366]" />
                  <h3 className="font-bold text-foreground">Chat with us on WhatsApp</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Get instant answers to your real estate queries.</p>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/919826087491"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-1"
                  >
                    <Button className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2 text-sm">
                      <MessageCircle className="w-4 h-4" /> +91 9826087491
                    </Button>
                  </a>
                  <a
                    href="https://wa.me/918815151818"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-2"
                  >
                    <Button className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2 text-sm">
                      <MessageCircle className="w-4 h-4" /> +91 8815151818
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-border"
            >
              <h2 className="text-2xl font-serif font-bold text-primary mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8 text-sm">Fill out the form below and our team will respond within 24 hours.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Full Name" className="bg-background" {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 98765 43210" className="bg-background" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" className="bg-background" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Message / Requirements</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your property requirements, investment goals, or project needs..."
                            className="min-h-[150px] bg-background resize-none"
                            {...field}
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full h-12 text-base bg-primary hover:bg-primary/90 gap-2"
                    data-testid="submit-form"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </Button>
                </form>
              </Form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[360px] w-full bg-muted relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80"
          alt="Map Location"
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-3">
          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg text-center">
            <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="font-serif font-bold text-primary text-lg">AGRICORE REAL ESTATES PVT. LTD.</p>
            <p className="text-muted-foreground text-sm mt-1">Madhya Pradesh, India</p>
          </div>
        </div>
      </section>
    </div>
  );
}
