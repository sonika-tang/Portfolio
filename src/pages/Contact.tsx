import { useState } from "react";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { label: "GitHub", value: "github.com/sonika-tang", href: site.socials.github },
  { label: "LinkedIn", value: "linkedin.com/in/sonika-tang", href: site.socials.linkedin },
  { label: "Location", value: site.location, href: undefined },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field =
    "w-full border-0 border-b border-line bg-transparent py-3 text-[1.02rem] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-ink";

  return (
    <>
      <Seo title="Contact" description="Get in touch with Tang Sonika." path="/contact" />
      <PageHeader
        index="Contact"
        eyebrow="Let's talk"
        title="Open to work"
        description="The fastest way to reach me is email. Or leave a note below — it opens your mail app, pre-filled."
      />

      <section className="measure mt-16 grid gap-x-16 gap-y-16 lg:grid-cols-[0.75fr_1fr]">
        {/* Channels as a definition list */}
        <Reveal>
          <dl className="border-t border-line">
            {channels.map((c) => (
              <div key={c.label} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                <dt className="label">{c.label}</dt>
                <dd className="text-right text-[1rem] text-ink">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="a-underline"
                    >
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.08}>
          <form onSubmit={onSubmit}>
            <div className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={field}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={field}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${field} resize-none`}
                  placeholder="Tell me about the opportunity or idea…"
                />
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <Button type="submit" variant="solid" size="md">
                {sent ? "Opening email…" : "Send message"}
              </Button>
              {sent && (
                <span className="text-[0.9rem] text-ink-3">
                  Didn't open? Email {site.email} directly.
                </span>
              )}
            </div>
          </form>
        </Reveal>
      </section>
    </>
  );
}
