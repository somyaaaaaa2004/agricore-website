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

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/916262302021"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[0_8px_30px_rgba(37,211,102,0.55)] transition-all duration-300"
        data-testid="whatsapp-float"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Hero */}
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

      {/* Contact Info + Form */}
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
                        613 Apollo Premier, Indore<br />
                        Madhya Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Contact Number</h3>
                      <a
                        href="tel:+916262302021"
                        className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                        data-testid="phone-company"
                      >
                        +91 6262302021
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

      {/* Social Media Section */}
      <section className="py-20 px-4 bg-white border-y border-secondary/10">
        <div className="container mx-auto max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="text-xs font-bold tracking-widest uppercase text-secondary">Stay Connected</span>
              <div className="h-px w-8 bg-secondary" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-3">Connect With AGRICORE</h2>
            <p className="text-muted-foreground text-sm mb-10">
              Follow us for project updates, real estate insights, and the latest from AGRICORE.
            </p>

            <div className="flex items-center justify-center gap-10">
              {/* WhatsApp */}
              <a
                href="https://wa.me/916262302021"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group"
                aria-label="Chat on WhatsApp"
                data-testid="social-whatsapp"
              >
                <div className="w-20 h-20 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center group-hover:bg-[#25D366] group-hover:border-[#25D366] group-hover:shadow-[0_8px_28px_rgba(37,211,102,0.40)] group-hover:scale-110 transition-all duration-300">
                  <MessageCircle className="w-9 h-9 text-[#25D366] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground group-hover:text-[#25D366] transition-colors">WhatsApp</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/agricorereal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-4 group"
                aria-label="Follow on Instagram"
                data-testid="social-instagram"
              >
                <div className="w-20 h-20 rounded-2xl bg-pink-50 border border-pink-200 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#f09433] group-hover:via-[#e6683c] group-hover:to-[#bc1888] group-hover:border-transparent group-hover:shadow-[0_8px_28px_rgba(188,24,136,0.35)] group-hover:scale-110 transition-all duration-300">
                  <Instagram className="w-9 h-9 text-pink-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground group-hover:text-pink-500 transition-colors">Instagram</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-16 px-4 bg-[#F5F3EE]">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-serif font-bold text-primary text-lg leading-tight">Visit Our Office</p>
              <p className="text-muted-foreground text-sm">613 Apollo Premier, Indore, Madhya Pradesh</p>
            </div>
          </div>
          <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-secondary/20" style={{ height: 400 }}>
            <iframe
              title="AGRICORE Office Location"
              src="https://maps.google.com/maps?q=Apollo+Premier+Indore+Madhya+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Developer Credit — Contact page only */}
      <div className="py-4 text-center bg-[#F5F3EE]">
        <p
          className="text-[11px] tracking-widest transition-all duration-300 opacity-25 hover:opacity-70 hover:text-secondary cursor-default select-none"
          style={{ color: "#a8976a" }}
        >
          Designed &amp; Developed by Bhavay Wadhwa
        </p>
      </div>

    </div>
  );
}
