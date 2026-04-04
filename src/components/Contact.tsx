import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Instagram, Github, Linkedin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast({
      title: "Message sent successfully",
      description: "I'll respond as soon as possible.",
    });
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative section-padding section-muted">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.12),_transparent_55%)]" />
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-panel p-8 md:p-10">
            <p className="eyebrow">Contact</p>
            <h2 className="headline">Let us build something reliable together.</h2>
            <p className="copy">
              Reach out for collaboration, internships, or full stack roles. I respond quickly and love talking about engineering problems.
            </p>

            <div className="mt-8 grid gap-3 text-sm text-foreground font-['Manrope']">
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3">
                <Mail className="h-4 w-4 text-primary" />
                <span>zahidhussain6@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3">
                <span className="text-muted-foreground">Based in India</span>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Find me on</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="https://linkedin.com/in/shaik-zahidhussain"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:border-[#0a66c2] hover:text-[#0a66c2] transition"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="https://github.com/Zahid-Hussain-Shaik"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:border-primary hover:text-primary transition"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://instagram.com/shaik_zahidhussain"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground hover:border-[#e4405f] hover:text-[#e4405f] transition"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="surface-panel p-8 md:p-10">
            <p className="eyebrow">Send a message</p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your name"
                className="h-12 rounded-2xl focus-visible:ring-primary"
              />
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Email address"
                className="h-12 rounded-2xl focus-visible:ring-primary"
              />
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell me about your project"
                className="min-h-[160px] resize-none rounded-2xl focus-visible:ring-primary"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90"
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
