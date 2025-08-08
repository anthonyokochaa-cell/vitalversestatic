import { Calendar, Mail, Phone } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b1f17] text-[#e7fbe9]">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#0b1f17]/85 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block h-6 w-6 border-b-4 border-l-4 border-[#60f178] -mt-1"/>
            <span className="text-[#60f178] font-semibold">Vitalverse Ventures</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-white/80">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href="#book" className="hidden md:inline rounded-xl bg-[#60f178] px-4 py-2 text-[#0b1f17] font-semibold">Book</a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Healthcare & Dental <span className="text-[#60f178]">Staffing</span>—Fast & Simple
        </h1>
        <p className="mt-4 text-white/90 max-w-3xl mx-auto text-lg">
          We recruit and place <span className="text-white">admin, clinical, and leadership</span> talent for <span className="text-white">dental practices, nonprofit healthcare, and allied health</span>. Clear fees, quick interviews, quality hires.
        </p>
        <div className="mt-6 text-white/70 text-sm max-w-3xl mx-auto">
          <div className="grid gap-2 md:grid-cols-3">
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Direct Hire • Temp-to-Perm • Retained Search</div>
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Front Desk, Billing, Assistants, Hygienists, Managers</div>
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Nationwide • Arkansas network deep</div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#book" className="rounded-2xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">Book a call</a>
          <a href="#services" className="rounded-2xl border border-white/15 px-5 py-3 font-semibold text-white/90">See services</a>
        </div>
      </section>

      {/* STRIP */}
      <section id="about" className="bg-[#0f241c] border-y border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-12 grid md:grid-cols-3 gap-6 text-sm">
          <Block title="Fast placements" text="Lean pipeline. Active sourcing on LinkedIn. Interviews in days, not weeks."/>
          <Block title="Dental-first, not dental-only" text="Deep dental operations expertise plus broader healthcare reach."/>
          <Block title="Simple pricing" text="Direct hire, temp-to-perm, or retained search—no fluff, no hidden fees."/>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center">What we do</h2>
        <p className="mt-2 text-center text-white/75">Three straightforward services. You tell us the role; we deliver candidates.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card title="Direct hire" points={["Flat % of first-year salary", "2–3 screened finalists", "Replacement guarantee"]} />
          <Card title="Temp-to-perm" points={["Hourly markup, convert when ready", "Perfect for backfills & spikes", "We handle payroll if needed"]} />
          <Card title="Retained search" points={["For manager/executive roles", "Milestone-based process", "Dedicated sourcing squad"]} />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
            <h4 className="font-semibold text-lg">Roles we place</h4>
            <ul className="mt-3 space-y-2 text-white/75 text-sm">
              <li>• Front Desk / Patient Coordinator</li>
              <li>• Billing & Insurance Specialist</li>
              <li>• Dental Assistant & Hygienist</li>
              <li>• Office / Practice Manager</li>
              <li>• Clinical & Program Managers (nonprofit)</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
            <h4 className="font-semibold text-lg">Who we serve</h4>
            <ul className="mt-3 space-y-2 text-white/75 text-sm">
              <li>• Dental practices & DSOs</li>
              <li>• Community health & nonprofit providers</li>
              <li>• Allied health clinics (vision, therapy, behavioral)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl border border-white/10 p-8 text-center bg-[#0f241c]">
          <h3 className="text-2xl font-bold">Ready to hire?</h3>
          <p className="mt-2 text-white/70">Grab a time that works—we'll map the fastest path to your next great hire.</p>
          <a href="https://calendly.com/your-link" target="_blank" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">
            <Calendar className="h-5 w-5"/> Book on Calendly
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-5xl px-4 pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold">Contact</h3>
            <p className="mt-2 text-white/75">Tell us what you’re hiring for. We reply within one business day.</p>
            <div className="mt-6 space-y-2 text-white/85 text-sm">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#60f178]"/> 312-257-5100</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#60f178]"/> tonyokochaa@gmail.com</p>
            </div>
          </div>
          <form action="https://formspree.io/f/your-form-id" method="POST" className="bg-[#0f241c] rounded-2xl border border-white/10 p-6">
            <div className="grid gap-3">
              <input name="name" placeholder="Your name" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <input type="email" name="email" placeholder="Email" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <input name="company" placeholder="Company / Practice" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" />
              <textarea name="message" rows={4} placeholder="What roles are you hiring for?" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <button className="rounded-xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">Send</button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Vitalverse Ventures
      </footer>
    </div>
  )
}

function Card({ title, points }) {
  return (
    <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
      <h4 className="font-semibold text-lg text-white">{title}</h4>
      <ul className="mt-3 space-y-2 text-white/75 text-sm">
        {points.map((p, i) => (<li key={i}>• {p}</li>))}
      </ul>
    </div>
  )
}

function Block({ title, text }) {
  return (
    <div>
      <h4 className="text-white font-semibold">{title}</h4>
      <p className="mt-1 text-white/70">{text}</p>
    </div>
  )
}
