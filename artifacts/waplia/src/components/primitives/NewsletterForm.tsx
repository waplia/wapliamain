import { useState, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  variant?: "inline" | "stacked";
  inputId?: string;
};

export function NewsletterForm({ variant = "inline", inputId = "newsletter-email" }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 4000);
  };

  if (status === "success") {
    return (
      <div className={`flex items-center gap-3 p-4 rounded-xl bg-primary/10 border border-primary/30 text-primary font-bold ${variant === "stacked" ? "" : "max-w-md"}`} role="status" aria-live="polite">
        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
        <span>You're in. Watch your inbox for our next dispatch.</span>
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <form onSubmit={onSubmit}>
        <label htmlFor={inputId} className="sr-only">Email address</label>
        <input
          id={inputId}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full h-12 px-4 rounded-xl border bg-background mb-3 outline-none focus:border-primary transition-colors"
        />
        <button type="submit" className="w-full h-12 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors">
          Subscribe
        </button>
      </form>
    );
  }

  return (
    <form className="flex gap-3 max-w-md" onSubmit={onSubmit}>
      <label htmlFor={inputId} className="sr-only">Email address</label>
      <input
        id={inputId}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex h-12 w-full rounded-xl border border-input bg-background px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary outline-none transition-all"
      />
      <Button type="submit" size="lg" className="rounded-xl px-8 font-bold">Subscribe</Button>
    </form>
  );
}
