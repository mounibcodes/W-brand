import Testimonials from "./Testimonials";
import Image from "next/image";
import SubscribeForm from "./SubscribeForm";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden" data-reveal>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),rgba(99,102,241,0)_60%)]" />
        <div className="container mx-auto px-4 pt-20 pb-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
              New • Full Service Agency
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              We dont Build just Websites.  We build digital identities.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/80">
              Brand is a modern website agency that helps owners design, launch, and iterate high‑converting sites & digital identities.
            </p>
            <div className="mt-8 flex items-center justify-center">
              <a href="#cta" className="rounded-full bg-foreground text-background px-8 py-3 font-semibold hover:opacity-90">Get started</a>
            </div>
            <p className="mt-3 text-xs text-foreground/60">No credit card needed</p>
          </div>
        </div>
      </section>

      <section id="logos" className="py-10" data-reveal>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center gap-6 opacity-70">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center justify-center">
                <Image src="/Check out NCRG's new logo design from 99designs.jpg" width={60} height={32} className="rounded" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Everything you need to launch</h2>
            <p className="mt-3 text-foreground/75">From idea to live site with responsive design, SEO, and performance tools.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Custom Website Design', desc: 'Tailored designs that reflect your brand identity and engage your audience.' },
              { title: 'Seamless User Experience', desc: 'Intuitive layouts and smooth navigation optimized for every device.' },
              { title: 'Responsive Development', desc: 'Websites that adapt flawlessly across desktop, tablet, and mobile.' },
              { title: 'SEO Optimization', desc: 'On-page SEO setup to boost visibility and improve search rankings.' },
              { title: 'Lead Capture & Analytics', desc: 'Smart forms and tracking tools to convert visitors into customers.' },
              { title: 'Fast & Secure Hosting', desc: 'Reliable hosting with SSL certificates and global speed optimization.' },
            ].map((f) => (
              <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:lift" data-reveal>
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-70" />
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-400/30 to-indigo-600/30" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{f.desc}</p>
                <div className="mt-4 text-xs text-indigo-300/80">Learn more →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 border-y border-white/10 bg-white/[0.02]" data-reveal>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Professional Website Templates', desc: 'We craft polished, modern designs to give your business a strong online presence.' }, // (templates)
              { title: 'Visual & Interactive Design', desc: 'Our team builds engaging layouts with attention to detail for a pixel-perfect look.' }, // (visual editor)
              { title: 'Responsive Development', desc: 'We ensure your site looks and works great on desktops, tablets, and mobiles.' }, // (responsive design)
              { title: 'SEO Setup & Optimization', desc: 'From meta tags to sitemaps, we optimize your site for better search rankings.' }, // (SEO tools)
              { title: 'Forms & Performance Tracking', desc: 'We integrate lead capture forms and analytics to help you measure growth.' }, // (forms & analytics)
              { title: 'Secure Hosting & Speed', desc: 'Your website is hosted with free SSL and optimized for fast global performance.' }, // (hosting & CDN)
            ]
              .map((s) => (
                <div key={s.title} className="rounded-lg border border-white/10 p-6 hover:lift" data-reveal>
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-bold">
                    {s.step}
                  </div>
                  <h3 className="mt-4 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-foreground/75">{s.desc}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="pricing" className="py-20 border-t border-white/10" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Website packages for agencies & freelancers</h2>
            <p className="mt-3 text-foreground/75">Clear scopes, fast delivery, and room to grow.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { name: 'Starter Site', price: '$150', note: 'one‑time', cta: 'Request quote', href: '#cta', features: ['1‑3 pages', 'Mobile‑responsive', 'Contact form', 'Basic SEO setup'] },
              { name: 'Business Site', price: '$500', note: 'one‑time', cta: 'Request quote', href: '#cta', features: ['Up to 8 pages', 'Blog setup', 'Integrations (CRM/forms)', 'On‑page SEO'] },
              { name: 'E‑commerce', price: '$600', note: 'one‑time', cta: 'Request quote', href: '#cta', features: ['Product catalog', 'Checkout & payments', 'Inventory basics', 'Email capture'] },
              { name: 'Care Plan', price: '$79', note: '/mo', cta: 'Start care plan', href: '#cta', features: ['Hosting & updates', 'Analytics reports', 'Minor edits', 'Priority support'] },
            ].map((tier) => (
              <div key={tier.name} className="rounded-lg border border-white/10 p-6 bg-white/[0.02] flex flex-col hover:lift" data-reveal>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{tier.name}</h3>
                  <div className="text-2xl font-bold">{tier.price}<span className="text-sm font-normal text-foreground/70">{tier.note}</span></div>
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-foreground" />{f}</li>
                  ))}
                </ul>
                <a href={tier.href} className="mt-6 rounded bg-foreground text-background px-4 py-2 text-center font-medium hover:opacity-90">{tier.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-xl border border-white/10 p-8 text-center bg-white/[0.02]">
            <h3 className="text-2xl font-bold">Ready to build your site?</h3>
            <p className="mt-3 text-foreground/75">Launch a polished, high‑converting website today.</p>
            <SubscribeForm />
            <p className="mt-2 text-xs text-foreground/60">14‑day free trial • Cancel anytime</p>
          </div>
        </div>
      </section>
    </>
  );
}
