import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechSymbol } from "@/components/TechSymbol";

export const ContactPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <div className="space-y-12">
      <PageHeader
        badge="Get In Touch"
        title="Contact & Developer Profiles"
        description="Reach out via email, phone, or connect on GitHub, LinkedIn, and LeetCode for Java Full Stack opportunities and collaborations."
        icon={Mail}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Contact Symbols & Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          {/* Email Card */}
          <SpotlightCard className="group rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Email Address
                  </p>
                  <a
                    href={PERSONAL_INFO.emailHref}
                    className="block truncate font-display text-sm font-bold text-foreground hover:text-primary sm:text-base"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy(PERSONAL_INFO.email, "email")}
                title="Copy email"
                className="shrink-0 rounded-xl"
              >
                {copiedField === "email" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </SpotlightCard>

          {/* Phone Card */}
          <SpotlightCard className="group rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Phone Number
                  </p>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="font-display text-base font-bold text-foreground hover:text-emerald-400"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy(PERSONAL_INFO.phone, "phone")}
                title="Copy phone number"
                className="shrink-0 rounded-xl"
              >
                {copiedField === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </SpotlightCard>

          {/* Location Card */}
          <SpotlightCard className="group rounded-2xl p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/15 text-sky-400 transition-transform duration-300 group-hover:scale-110">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Location
                </p>
                <p className="font-display text-sm font-bold text-foreground sm:text-base">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Developer Profiles with Brand Symbols */}
          <SpotlightCard className="rounded-2xl p-5 space-y-3.5">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Social &amp; Coding Profiles
            </h3>
            <div className="grid gap-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border/80 bg-muted/35 p-3.5 transition-all hover:border-primary/50 hover:bg-accent/60"
              >
                <div className="flex items-center gap-3">
                  <TechSymbol symbolKey="github" size={20} />
                  <div>
                    <p className="text-sm font-bold">GitHub</p>
                    <p className="text-xs text-muted-foreground">{PERSONAL_INFO.githubHandle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border/80 bg-muted/35 p-3.5 transition-all hover:border-primary/50 hover:bg-accent/60"
              >
                <div className="flex items-center gap-3">
                  <TechSymbol symbolKey="linkedin" size={20} />
                  <div>
                    <p className="text-sm font-bold">LinkedIn</p>
                    <p className="text-xs text-muted-foreground">{PERSONAL_INFO.linkedinHandle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </a>

              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border/80 bg-muted/35 p-3.5 transition-all hover:border-primary/50 hover:bg-accent/60"
              >
                <div className="flex items-center gap-3">
                  <TechSymbol symbolKey="leetcode" size={20} />
                  <div>
                    <p className="text-sm font-bold">LeetCode</p>
                    <p className="text-xs text-muted-foreground">{PERSONAL_INFO.leetcodeHandle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* Right Interactive Message Composer */}
        <SpotlightCard className="rounded-2xl lg:col-span-7">
          <CardHeader>
            <div className="mb-1 flex items-center gap-2">
              <Badge>
                <MessageSquare className="h-3 w-3" />
                <span>Direct Message</span>
              </Badge>
            </div>
            <CardTitle className="text-2xl font-extrabold">Send an Email to {PERSONAL_INFO.fullName}</CardTitle>
            <CardDescription>
              Fill in your message below to open your email client pre-addressed to{" "}
              <span className="font-mono text-foreground">{PERSONAL_INFO.email}</span>.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-muted-foreground">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Recruiter / Hiring Manager"
                    className="h-11 w-full rounded-xl border border-input bg-background/80 px-3.5 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-muted-foreground">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-xl border border-input bg-background/80 px-3.5 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Java Full Stack Developer Opportunity"
                  className="h-11 w-full rounded-xl border border-input bg-background/80 px-3.5 text-sm outline-none transition-colors focus:border-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Tejas, we reviewed your portfolio and would like to connect..."
                  className="w-full rounded-xl border border-input bg-background/80 p-3.5 text-sm outline-none transition-colors focus:border-primary"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button type="submit" size="lg" className="rounded-xl">
                  <Send className="h-4 w-4" />
                  <span>Send Email</span>
                </Button>

                {sentNotice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <Check className="h-4 w-4" />
                    Email draft opened in your mail app!
                  </span>
                )}
              </div>
            </form>
          </CardContent>
        </SpotlightCard>
      </div>
    </div>
  );
};
