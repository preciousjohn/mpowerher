import Link from "next/link";
import { PERSONAS } from "@/types/persona";

const personaIcons = ["🏦", "📈", "💜", "🛡️"];

const features = [
  {
    title: "Personalized to Your Portfolio",
    description:
      "Connect your bank accounts, brokerages, and retirement funds. Your AI guide references your real numbers — not generic advice.",
    icon: "📊",
  },
  {
    title: "Multiple AI Personas",
    description:
      "Switch between a Big Sister, Investor Friend, Financial Therapist, or Safety Guardian — each with a distinct voice and approach.",
    icon: "🎭",
  },
  {
    title: "Voice-Enabled Conversations",
    description:
      "Prefer to listen? Every response can be read aloud, making financial guidance as natural as a phone call with a trusted friend.",
    icon: "🎙️",
  },
  {
    title: "Fraud & Scam Protection",
    description:
      "Your Safety Guardian monitors for red flags in links, investment offers, and financial decisions to keep your money secure.",
    icon: "🔒",
  },
];

const steps = [
  {
    number: "01",
    title: "Build Your Financial Profile",
    description:
      "Tell us about your income, accounts, investments, and goals. Takes under 5 minutes — no financial jargon required.",
  },
  {
    number: "02",
    title: "Pick Your AI Guide",
    description:
      "Choose the persona that matches your mood and need. Looking for tough love or gentle support? We have both.",
  },
  {
    number: "03",
    title: "Start a Real Conversation",
    description:
      "Ask anything. Your guide knows your full financial picture and gives personalized, actionable answers — not generic tips.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F2F2EC] text-[#1A1A2E] font-sans">
      {/* ── Navbar ── */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#520404] rounded-[6px] flex items-center justify-center">
            <span className="text-white font-bold text-xs tracking-wide">L</span>
          </div>
          <span className="font-semibold text-base tracking-tight">luumifi</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#555]">
          <a href="#personas" className="hover:text-[#1A1A2E] transition-colors">AI Guides</a>
          <a href="#how-it-works" className="hover:text-[#1A1A2E] transition-colors">How It Works</a>
          <a href="#features" className="hover:text-[#1A1A2E] transition-colors">Features</a>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/chat" className="text-sm font-medium text-[#1A1A2E] hover:opacity-60 transition-opacity">
            Sign In
          </Link>
          <Link
            href="/onboarding"
            className="text-sm font-semibold bg-[#1A1A2E] text-white px-5 py-2 rounded-full hover:bg-[#520404] transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative max-w-7xl mx-auto px-6 pt-14 pb-20 overflow-hidden">

        {/* Scattered data-point dots */}
        <span className="dot dot-float-b absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 88, height: 88, background: "#B8C9C5", top: "10%", right: "8%" }} />
        <span className="dot dot-float-a absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 72, height: 72, background: "#C4B8A8", top: "42%", right: "18%" }} />
        <span className="dot dot-float-c absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 64, height: 64, background: "#1A1A2E", opacity: 0.12, bottom: "16%", right: "10%" }} />
        <span className="dot dot-float-a absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 56, height: 56, background: "#8A9BAD", top: "28%", right: "34%" }} />
        <span className="dot dot-float-b absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 44, height: 44, background: "#520404", opacity: 0.18, top: "5%", right: "28%" }} />
        <span className="dot dot-float-c absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 40, height: 40, background: "#B8C9C5", bottom: "30%", right: "28%" }} />
        <span className="dot dot-float-a absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 36, height: 36, background: "#C4B8A8", top: "60%", right: "42%" }} />
        <span className="dot dot-float-b absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 32, height: 32, background: "#8A9BAD", bottom: "10%", right: "38%" }} />
        <span className="dot dot-float-c absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 28, height: 28, background: "#1A1A2E", opacity: 0.1, top: "18%", right: "52%" }} />
        <span className="dot dot-float-a absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 20, height: 20, background: "#520404", opacity: 0.22, top: "50%", right: "8%" }} />
        <span className="dot dot-float-b absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 18, height: 18, background: "#B8C9C5", bottom: "22%", right: "20%" }} />
        <span className="dot dot-float-c absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 16, height: 16, background: "#C4B8A8", top: "75%", right: "48%" }} />
        <span className="dot dot-float-a absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 14, height: 14, background: "#8A9BAD", top: "32%", right: "60%" }} />
        <span className="dot dot-float-b absolute rounded-full transition-[transform,opacity,filter] duration-300 cursor-default" style={{ width: 12, height: 12, background: "#1A1A2E", opacity: 0.08, bottom: "38%", right: "55%" }} />

        {/* Hero content */}
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E5E7EB] rounded-full px-4 py-1.5 text-sm font-medium text-[#520404] mb-7">
            <span className="w-1.5 h-1.5 bg-[#520404] rounded-full animate-pulse" />
            AI-Powered Financial Guidance — For Everyone
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight mb-6">
            Smarter Money
            <br />
            Decisions Start
            <br />
            With The Right
            <br />
            <span className="text-[#520404]">Guide.</span>
          </h1>

          <p className="text-[17px] text-[#6B7280] max-w-lg leading-relaxed mb-10">
            luumifi pairs you with an AI financial persona that understands your goals,
            reads your real portfolio, and speaks your language — so you can invest,
            save, and grow with genuine confidence.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 bg-[#520404] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#3A0202] transition-colors text-sm"
            >
              Get Started Free
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path
                  d="M2.5 7.5h10M8.5 3.5l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#1A1A2E] hover:opacity-60 transition-opacity flex items-center gap-1"
            >
              See how it works ↓
            </a>
          </div>
        </div>

      </section>

      {/* ── Value strip ── */}
      <section className="bg-[#1A1A2E] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-16 gap-y-4 text-sm font-medium text-white/60 text-center">
          {[
            "Personalized to your real accounts",
            "4 distinct AI personas",
            "Voice-enabled guidance",
            "Fraud & scam protection",
            "No financial jargon",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FFEDBD] rounded-full" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── Global section wrapper ── */}
      <div className="bg-white mx-4 md:mx-8 rounded-3xl mt-4 overflow-hidden">
        {/* ── Meet Your Guides ── */}
        <section id="personas" className="px-8 md:px-16 py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#520404] mb-3">
                AI Personas
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-md">
                Meet Your Financial Guides
              </h2>
            </div>
            <p className="text-[#6B7280] max-w-sm text-sm leading-relaxed md:text-right">
              Every person's relationship with money is different. luumifi gives you a guide
              that fits how you think, feel, and communicate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PERSONAS.map((persona, i) => (
              <div
                key={persona.id}
                className="rounded-2xl p-6 flex flex-col gap-4 min-h-[260px]"
                style={{ backgroundColor: persona.cardColor }}
              >
                <span className="text-3xl">{personaIcons[i]}</span>
                <div className="flex-1">
                  <p className="font-bold text-base text-[#1A1A2E] mb-2">{persona.name}</p>
                  <p className="text-sm text-[#555] leading-relaxed">{persona.description}</p>
                </div>
                <p className="text-xs italic text-[#777] border-t border-black/10 pt-3 leading-relaxed">
                  "{persona.greeting}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="bg-[#F2F2EC] px-8 md:px-16 py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#520404] mb-3">
            The Process
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-lg">
              Up and Running in Three Simple Steps
            </h2>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 bg-[#1A1A2E] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#520404] transition-colors text-sm self-start md:self-auto flex-shrink-0"
            >
              Start Now
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <path
                  d="M2.5 7.5h10M8.5 3.5l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="bg-white rounded-2xl p-8">
                <span className="text-4xl font-bold text-[#E5E7EB]">{step.number}</span>
                <h3 className="font-bold text-lg mt-4 mb-3 text-[#1A1A2E]">{step.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="px-8 md:px-16 py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#520404] mb-3">
            What Makes luumifi Different
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-2xl mb-14">
            Built For Real Financial Lives, Not Spreadsheets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#F2F2EC] rounded-2xl p-8 flex gap-5"
              >
                <span className="text-3xl flex-shrink-0">{f.icon}</span>
                <div>
                  <h3 className="font-bold text-base text-[#1A1A2E] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ── CTA Banner ── */}
      <section className="mx-4 md:mx-8 mt-4 bg-[#520404] rounded-3xl px-8 md:px-16 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight max-w-md">
            Your Best Financial Decision Starts With a Conversation.
          </h2>
          <p className="text-white/70 mt-3 text-sm max-w-sm leading-relaxed">
            No fees. No judgment. Just a guide who knows your numbers and actually helps.
          </p>
        </div>
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-2 bg-[#FFEDBD] text-[#1A1A2E] font-bold px-7 py-4 rounded-full hover:bg-white transition-colors text-sm flex-shrink-0 self-start md:self-auto"
        >
          Get Started Free
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path
              d="M2.5 7.5h10M8.5 3.5l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#1A1A2E] text-white mx-4 md:mx-8 mt-4 mb-4 rounded-3xl px-8 md:px-16 py-12">
        <div className="flex flex-col md:flex-row md:justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 bg-[#520404] rounded-[6px] flex items-center justify-center">
                <span className="text-white font-bold text-xs">L</span>
              </div>
              <span className="font-semibold text-base tracking-tight">luumifi</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              AI-powered financial guidance for anyone ready to take control of their
              financial future.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div>
              <p className="font-semibold text-white/40 uppercase tracking-widest text-xs mb-4">
                Product
              </p>
              <ul className="space-y-3 text-white/70">
                <li>
                  <a href="#personas" className="hover:text-white transition-colors">
                    AI Guides
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white/40 uppercase tracking-widest text-xs mb-4">
                Get Started
              </p>
              <ul className="space-y-3 text-white/70">
                <li>
                  <Link href="/onboarding" className="hover:text-white transition-colors">
                    Create Profile
                  </Link>
                </li>
                <li>
                  <Link href="/chat" className="hover:text-white transition-colors">
                    Open Chat
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-white/30">
          <p>© 2025 luumifi. All rights reserved.</p>
          <p>Not a licensed financial advisor. Always consult a certified financial planner.</p>
        </div>
      </footer>
    </div>
  );
}
