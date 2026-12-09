import { useState } from "react";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

import { SEO } from "@/components/SEO";
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <PageTransition>
      <SEO title="Book A Free Strategy Call | Autoploy" description="Tell us your biggest business headache. We'll show you exactly how AI can fix it. 15-30 minute call. No pressure, no jargon." />
      <div className="min-h-screen">
        <section className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">Get In Touch</p>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Contact</h1>
              <p className="text-gray-500">
                Reach out to discuss your requirements.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <FadeIn delay={0.1}>
                  <div className="card-elevated p-8">
                    {isSuccess ? (
                      <div className="py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                          <CheckCircle2 className="w-8 h-8 text-green-500" />
                        </div>
                        <div className="text-lg font-semibold text-gray-900 mb-2">Message Sent</div>
                        <p className="text-sm text-gray-500">We'll be in touch shortly.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-2">Name</label>
                            <input 
                              {...register("name")}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-2">Email</label>
                            <input 
                              {...register("email")}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-2">Interested In</label>
                          <select 
                            {...register("service")}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none [&>option]:bg-white"
                          >
                            <option value="">Select a service...</option>
                            {services.map(s => (
                              <option key={s.id} value={s.id}>{s.title}</option>
                            ))}
                            <option value="other">Other</option>
                          </select>
                          {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-2">Message</label>
                          <textarea 
                            {...register("message")}
                            rows={5}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                          />
                          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                        </div>

                        <div className="pt-2">
                          <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full md:w-auto px-8 py-3 rounded-full gradient-cta text-white font-medium text-sm hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-primary/30"
                          >
                            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send Message"}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </FadeIn>
              </div>

              <div>
                <FadeIn delay={0.15}>
                  <div className="space-y-5">
                    <div className="card-elevated p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 mb-1">Email</div>
                          <a href="mailto:tychen@autoploy.us" className="text-sm text-gray-500 hover:text-primary transition-colors">tychen@autoploy.us</a>
                        </div>
                      </div>
                    </div>
                    <div className="card-elevated p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 mb-1">Phone</div>
                          <a href="tel:+85228105510" className="text-sm text-gray-500 hover:text-primary transition-colors">+852 2810 5510</a>
                        </div>
                      </div>
                    </div>
                    <div className="card-elevated p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 mb-1">Location</div>
                          <span className="text-sm text-gray-500">801-802 Stag Building<br/>148-150 Queens Road Central<br/>Hong Kong</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
