import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  company: z.string().trim().min(1, "Required").max(120),
  email: z.string().trim().email("Invalid email").max(255),
  category: z.string().trim().max(80).optional().or(z.literal("")),
  volume: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Required").max(1000),
});

export const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please review the form.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      e.currentTarget?.reset();
      toast.success("Inquiry received. Our team will respond within 24 hours.");
    }, 800);
  };

  return (
    <section id="contact" className="py-28 lg:py-40 bg-foreground text-background">
      <div className="container-monk grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5 reveal">
          <p className="eyebrow text-background/60 mb-4">Partner With Us</p>
          <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-6">
            Let's build your next collection.
          </h2>
          <p className="text-background/70 max-w-md mb-10">
            Tell us about your brand, your category and your timeline. We'll come back with
            capabilities, indicative pricing and next steps.
          </p>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-background/50 uppercase tracking-widest text-xs mb-1">Email</dt>
              <dd>partner@wovenmonk.com</dd>
            </div>
            <div>
              <dt className="text-background/50 uppercase tracking-widest text-xs mb-1">Atelier</dt>
              <dd>Noida, India · Serving brands worldwide</dd>
            </div>
            <div>
              <dt className="text-background/50 uppercase tracking-widest text-xs mb-1">Response time</dt>
              <dd>Within 24 business hours</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 grid sm:grid-cols-2 gap-6 reveal">
          <Field label="Your Name" name="name" />
          <Field label="Brand / Company" name="company" />
          <Field label="Email" name="email" type="email" />
          <Field label="Category of Interest" name="category" placeholder="Womenswear, Menswear, Kids" />
          <Field label="Estimated Volume" name="volume" placeholder="e.g. 5,000 pcs / season" className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <Label htmlFor="message" className="text-background/60 text-xs uppercase tracking-widest">Project Brief</Label>
            <Textarea
              id="message"
              name="message"
              rows={5}
              maxLength={1000}
              className="mt-2 bg-transparent border-0 border-b border-background/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-background placeholder:text-background/30 text-background"
              placeholder="Tell us about your collection, timelines and references."
            />
          </div>
          <div className="sm:col-span-2 pt-4">
            <Button type="submit" variant="monk" disabled={submitting} className="bg-background text-foreground hover:bg-background/90">
              {submitting ? "Sending…" : "Request a Quote"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

const Field = ({
  label, name, type = "text", placeholder, className = "",
}: { label: string; name: string; type?: string; placeholder?: string; className?: string }) => (
  <div className={className}>
    <Label htmlFor={name} className="text-background/60 text-xs uppercase tracking-widest">{label}</Label>
    <Input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      maxLength={255}
      className="mt-2 bg-transparent border-0 border-b border-background/30 rounded-none px-0 h-11 focus-visible:ring-0 focus-visible:border-background placeholder:text-background/30 text-background"
    />
  </div>
);
