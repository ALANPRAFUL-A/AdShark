import React, { useState } from 'react';

import heroScreenshot from './assets/confusion.png';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Problem', href: '#problem' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Setup', href: '#setup' },
  { label: 'Audience', href: '#audience' },
  { label: 'Testimonials', href: '#testimonials' },
];

function App() {
  return (
    <div className="min-h-screen text-slate-900 page-bg">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 pb-20">
        <Hero />
        <Problem />
        <Solutions />
        <Features />
        <Audience />
        <Setup />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

/* ----------------------- HEADER ----------------------- */

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-primary flex items-center justify-center text-xs font-bold text-white">
              AS
            </div>
            <span className="font-semibold text-slate-900">AdShark</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4 text-sm">
            <button className="text-black hover:text-slate-900">Login</button>
            <button className="px-4 py-2 rounded-full bg-primary text-black text-sm font-medium hover:shadow-soft">Book Demo</button>
          </div>  

          {/* Mobile burger */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 h-9 w-9"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
          <div className="ml-auto h-full w-72 bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100">
              <span className="font-semibold">AdShark</span>
              <button
                className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-slate-200"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">Close</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  fill="none"
                >
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 px-5 py-6 space-y-4 text-sm">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-slate-800"
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-6 text-xs text-slate-500">Login</div>
              <button className="mt-3 w-full rounded-full bg-primary text-white py-2.5 text-sm font-medium">Book Demo</button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

/* ----------------------- SECTIONS ----------------------- */

function Hero() {
  return (
    <section id="top" className="pt-10 text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1 text-xs font-medium text-slate-600 shadow-soft">
        <span className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">⭐</span>
        Smarter spend. Better returns
      </div>

      <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900">
        Unlock Clarity on
        <br className="hidden sm:block" /> Every Ad Dollar
      </h1>

      <p className="mt-5 max-w-xl mx-auto text-slate-600 text-sm sm:text-base">
        AdShark is your single source of truth for marketing attribution. Cut
        through channel noise and drive efficient growth.
      </p>

      <form className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full sm:w-64 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
        />
        <button className="w-full sm:w-auto px-6 py-2 rounded-full bg-primary text-white text-sm font-medium hover:shadow-soft">Book Demo</button>
      </form>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="grid lg:grid-cols-2 gap-10 items-center mt-10">
      <div className="space-y-4">
        <Badge>Smarter spend. Better returns</Badge>
        <h2 className="text-3xl font-semibold tracking-tight">
          The Attribution Problem
          <br /> Nobody Solved Well
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">
          iOS updates shattered tracking. Cookies are dying. Platform
          dashboards disagree. Meanwhile, you&apos;re stuck making
          million-dollar decisions with broken data.
        </p>

        <ul className="space-y-3 text-sm text-slate-700">
          {[
            'Hacked-together spreadsheets that break every month',
            "Trusting inflated platform dashboards that don't match",
            'Vanity tools with pretty charts but no actionable direction',
          ].map(item => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-xs">✦</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-3xl shadow-soft p-6 flex items-center justify-center">
        {/* Single image container with proper sizing and alt text */}
        <div className="w-full max-w-md bg-slate-50 rounded-2xl h-64 flex items-center justify-center overflow-hidden">
          <img
            src={heroScreenshot}
            alt="AdShark dashboard screenshot"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const items = [
    {
      title: 'Unified Attribution Models',
      text: 'See the complete customer journey across all touchpoints with advanced modeling that actually works.',
    },
    {
      title: 'First-Party, Transparent Data',
      text: 'Your data, your pixel, your truth. No black boxes or mysterious algorithms hiding what matters.',
    },
    {
      title: 'Easy-to-Read Dashboards',
      text: 'Actionable insights in seconds, not hours. Built for marketers who need to move fast and scale smart.',
    },
  ];

  return (
    <section id="solutions" className="space-y-8">
      <div className="text-center space-y-2">
        <Badge>Our Solutions</Badge>
        <h2 className="text-3xl font-semibold">A Clearer Picture = Better Decisions</h2>
        <p className="text-slate-600 text-sm">We don&apos;t just show numbers. We guide action.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map(card => (
          <div key={card.title} className="bg-white rounded-3xl shadow-soft p-6 space-y-3">
            <div className="h-9 w-9 rounded-2xl bg-primary/10 flex items-center justify-center text-lg">🎯</div>
            <h3 className="font-semibold">{card.title}</h3>
            <p className="text-sm text-slate-600">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const cards = [
    { title: 'Multi-Touch Attribution', text: 'Track every interaction from first click to final purchase across all channels and devices.' },
    { title: 'Channel-Agnostic ROAS', text: 'See true return on ad spend without platform bias or inflated numbers.' },
    { title: 'First-Party Pixel', text: 'Accurate, privacy-safe tracking that works beyond cookie restrictions.' },
    { title: 'Creative-Level Insights', text: 'Identify winning ads and creatives that actually drive profitable growth.' },
    { title: 'Profitability Metrics', text: 'Track CAC, AOV, LTV, and margin in real-time to optimize for profit.' },
  ];

  return (
    <section id="features" className="space-y-8">
      <div className="text-center space-y-2">
        <Badge>Core Features</Badge>
        <h2 className="text-3xl font-semibold">Everything You Need to Measure What Matters</h2>
        <p className="text-slate-600 text-sm">Trusted by growth leaders who demand real results, not just pretty reports.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map(card => (
          <div key={card.title} className="bg-white rounded-3xl shadow-soft p-6 space-y-3">
            <div className="h-9 w-9 rounded-2xl bg-primary/10 flex items-center justify-center text-lg">📊</div>
            <h3 className="font-semibold">{card.title}</h3>
            <p className="text-sm text-slate-600">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Audience() {
  const groups = [
    { title: 'DTC Brands ($100k+/mo)', text: 'Scale profitably with confidence in your attribution data.' },
    { title: 'Performance Marketers', text: 'Make data-driven optimizations that actually move the needle.' },
    { title: 'Agencies', text: 'Deliver transparent reporting and prove ROI to your clients.' },
    { title: 'Founders & CMOs', text: 'Get the clear picture you need to allocate budget with confidence.' },
  ];

  return (
    <section id="audience" className="space-y-8">
      <div className="text-center space-y-2">
        <Badge>Target Audience</Badge>
        <h2 className="text-3xl font-semibold">Built for Performance-Obsessed Teams</h2>
        <p className="text-slate-600 text-sm">Trusted by growth leaders who demand real results, not just pretty reports.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {groups.map(g => (
          <div key={g.title} className="bg-white rounded-3xl shadow-soft p-6 text-center space-y-2">
            <div className="mx-auto h-9 w-9 rounded-2xl bg-primary/10 flex items-center justify-center text-lg">🧩</div>
            <h3 className="font-semibold">{g.title}</h3>
            <p className="text-sm text-slate-600">{g.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Setup() {
  const steps = [
    { label: '1', title: 'Connect Platforms', text: 'Easily link Meta, Google, Shopify, TikTok, and more in a few clicks.' },
    { label: '2', title: 'Install Pixel', text: 'Start collecting powerful attribution data instantly without dev resources.' },
    { label: '3', title: 'Get Insights', text: 'Quickly access unified reports across platforms within hours, not weeks.' },
  ];

  return (
    <section id="setup" className="grid lg:grid-cols-2 gap-10 items-start">
      <div className="space-y-2">
        <Badge>Setup Simplicity</Badge>
        <h2 className="text-3xl font-semibold">Setup That Doesn\'t Suck</h2>
        <p className="text-slate-600 text-sm">Trusted by growth leaders who demand real results, not just pretty reports.</p>
      </div>

      <ol className="space-y-6">
        {steps.map((s, idx) => (
          <li key={s.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-8 w-8 rounded-full bg-primary text-white text-sm flex items-center justify-center font-semibold">{s.label}</div>
              {idx < steps.length - 1 && <div className="flex-1 w-px bg-slate-200 mt-1" />}
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Testimonials() {
  const items = [
    { company: 'Meta', quote: 'Replaced 5 different attribution tools with just AdShark. Finally have a single source of truth.', name: 'Mike Johnson', role: 'CMO, RetailBrand' },
    { company: 'TikTok', quote: 'We cut wasted spend by 25% and focused only on winning campaigns.', name: 'James Patel', role: 'Digital Marketing Manager' },
    { company: 'Amazon', quote: 'Our B2B campaigns are now fully measurable across channels.', name: 'Oliver Scott', role: 'Demand Generation Director' },
    { company: 'Shopify', quote: 'We optimized spend in real time and grew margins by 18%.', name: 'Isabella Brooks', role: 'Performance Marketing Lead' },
  ];

  return (
    <section id="testimonials" className="space-y-8">
      <div className="text-center space-y-2">
        <Badge>Testimonials</Badge>
        <h2 className="text-3xl font-semibold">What Our Clients Say</h2>
        <p className="text-slate-600 text-sm">Trusted by growth leaders who demand real results, not just pretty reports.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map(item => (
          <div key={item.company} className="bg-white rounded-3xl shadow-soft p-6 space-y-3">
            <div className="text-xs font-semibold text-slate-500">{item.company}</div>
            <p className="text-sm text-slate-700">“{item.quote}”</p>
            <div className="pt-2 text-xs text-slate-500"><span className="font-semibold text-slate-700">{item.name}</span>{' '}— {item.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mt-10">
      <div className="relative overflow-hidden rounded-3xl bg-primary text-white px-6 py-10 sm:px-10 shadow-soft">
        <div className="space-y-3 max-w-xl">
          <p className='text-black/80'>Next Step</p>
          <h2 className="text-3xl  text-black/80 font-semibold">Ready to Grow Smarter?</h2>
          <p className="text-sm text-black/80">AdShark gives you the clarity to scale profitably.</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button className="px-5 py-2 rounded-full bg-black/30 text-primary text-sm font-semibold">Start Free Trial</button>
            <button className="px-5 py-2 rounded-full bg-black/30 border border-white/40 text-sm font-medium">Book Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-primary flex items-center justify-center text-xs font-bold text-white">AS</div>
              <span className="font-semibold text-slate-900">AdShark</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs">AdShark empowers businesses to grow with smarter marketing insights and seamless integrations.</p>

            <div className="flex gap-2 pt-2">
              <input type="email" placeholder="Enter your email" className="flex-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40" />
              <button className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-medium">Book Demo</button>
            </div>
          </div>

          <FooterColumn title="Products" links={["Features", "Pricing", "API", "Integrations"]} />
          <FooterColumn title="Quick Links" links={["About", "Pricing", "FAQ", "Support"]} />
          <FooterColumn title="Legal" links={["Privacy Policy", "Terms of Service", "Cookie Policy"]} />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <span>© 2025 AdShark. All rights reserved.</span>
          <div className="flex gap-3">
            {['TikTok', 'X', 'LinkedIn', 'Instagram'].map(s => (
              <div key={s} className="h-7 w-7 rounded-full border border-slate-200 flex items-center justify-center text-[10px]">{s[0]}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="space-y-2">
      <div className="font-semibold text-slate-900 text-sm">{title}</div>
      <ul className="space-y-1 text-xs text-slate-500">
        {links.map(l => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------- SMALL COMPONENTS ----------------------- */

function Badge({ children, light = false }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium ${
      light
        ? 'bg-white/20 text-white'
        : 'bg-white/80 text-slate-700 border border-slate-100 shadow-soft'
    }`}>
      {children}
    </span>
  );
}

export default App;
