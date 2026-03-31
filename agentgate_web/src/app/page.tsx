import { Navbar } from "@/components/navbar";
import { FadeIn } from "@/components/fade-in";
import { WaitlistForm } from "@/components/waitlist-form";

const problemCards = [
  {
    stat: "4\u00D7 more incidents per month",
    copy: "GitHub\u2019s reliability has degraded from ~1 incident per quarter to ~4 per month. They removed uptime figures from their official pages. Your agents hit this API thousands of times per day.",
  },
  {
    stat: "200+ PRs / day",
    copy: "A fleet of 10 agents produces hundreds of PRs against your monorepo. GitHub shows you a flat, chronological list. No grouping, no risk ranking, no batch approval.",
  },
  {
    stat: "Zero cross-agent awareness",
    copy: "Agent A doesn\u2019t know Agent B exists. When both modify related files simultaneously, you get cascading merge conflicts and nobody coordinating the ordering.",
  },
  {
    stat: "No file-level permissions",
    copy: "GitHub permissions are repo-level. There\u2019s no way to say \u2018this agent can modify utils but not auth.\u2019 If it has write access, it can touch anything.",
  },
];

const features = [
  {
    headline: "Stop bad pushes before they happen.",
    copy: "Agents call AgentGate before pushing to GitHub. File-scope policies, blast radius checks, and cross-agent conflict detection \u2014 in 15ms. If a policy is violated, the agent never touches your repo.",
    code: `POST /v1/changesets/gate\n\u2192 { decision: "blocked", reason: "src/auth/** is denied for this agent" }`,
  },
  {
    headline: "Know the risk before you merge.",
    copy: "Pre-computed dependency graphs, test coverage maps, and file criticality indexes \u2014 no LLM inference, no context window problems. A 3-line change to a shared utility that impacts 200 downstream files scores differently than a 3-line README fix.",
  },
  {
    headline: "Air traffic control, not a PR inbox.",
    copy: "Changesets grouped by task, ranked by risk, with one-click batch approval. Your reviewers spend 5 minutes supervising 50 agent changes instead of 3 hours reviewing them one by one.",
  },
  {
    headline: "The thing agents can\u2019t do for themselves.",
    copy: "AgentGate sees all in-flight changesets across all agents. When Agent A merges a change to a shared dependency, AgentGate flags Agent B\u2019s pending changeset as stale \u2014 before it creates a production bug.",
  },
  {
    headline: "One click to undo the last 2 hours.",
    copy: "Full causal chain: which agent, triggered by which ticket, evaluated against which policy, approved by whom. Roll back a single changeset, an entire task group, or everything from a specific agent.",
  },
];

const steps = [
  {
    num: "1",
    title: "Agents work normally.",
    desc: "Clone, branch, commit, push, open PR. No workflow changes.",
  },
  {
    num: "2",
    title: "AgentGate governs.",
    desc: "Pre-push policy gate or post-push registration. Policy checks, blast radius, cross-agent coordination.",
  },
  {
    num: "3",
    title: "Humans supervise.",
    desc: "Triage dashboard with risk-ranked task groups. Approve, reject, or rollback \u2014 in seconds, not hours.",
  },
];

export default function Home() {
  return (
    <div className="relative z-10">
      <Navbar />

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <FadeIn>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight max-w-4xl">
            Your agents ship code.
            <br />
            Who governs them?
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="mt-6 text-muted text-lg sm:text-xl max-w-2xl leading-relaxed">
            AgentGate is the governance, coordination, and observability layer
            for AI coding agents. Policy enforcement, merge orchestration, blast
            radius scoring, and a human triage dashboard &mdash; for teams
            running agents at scale.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <a
            href="#waitlist"
            className="mt-10 inline-block px-8 py-4 bg-accent-blue text-white font-medium rounded-lg text-lg hover:brightness-110 hover:shadow-[0_0_24px_rgba(59,130,246,0.3)] transition-all"
          >
            Request Early Access
          </a>
        </FadeIn>
        <FadeIn delay={0.4}>
          <p className="mt-8 text-muted/60 text-sm">
            Built for teams deploying Claude Code, Codex, Cursor, and Devin at
            production scale.
          </p>
        </FadeIn>
      </section>

      {/* Problem */}
      <section className="py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1200px]">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              GitHub wasn&apos;t built for this.
            </h2>
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {problemCards.map((card, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-6 sm:p-8 bg-card-bg border border-card-border rounded-xl h-full">
                  <p className="text-accent-amber font-mono text-2xl font-bold">
                    {card.stat}
                  </p>
                  <p className="mt-4 text-muted leading-relaxed">
                    {card.copy}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1200px]">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              The control plane for agent-authored code.
            </h2>
          </FadeIn>
          <div className="mt-16 space-y-20">
            {features.map((f, i) => (
              <FadeIn key={i} delay={0.1}>
                <div
                  className={`flex flex-col ${
                    i % 2 === 1 ? "md:items-end md:text-right" : ""
                  } max-w-2xl ${i % 2 === 1 ? "md:ml-auto" : ""}`}
                >
                  <h3 className="font-display text-2xl font-semibold">
                    {f.headline}
                  </h3>
                  <p className="mt-4 text-muted leading-relaxed">{f.copy}</p>
                  {f.code && (
                    <pre className="mt-6 p-4 bg-card-bg border border-card-border rounded-lg font-mono text-sm text-accent-blue overflow-x-auto text-left whitespace-pre-wrap">
                      {f.code}
                    </pre>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Conviction */}
      <section className="py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1200px] text-center">
          <FadeIn>
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-snug max-w-3xl mx-auto">
              &ldquo;90% of code will be written by AI agents.&rdquo;
              <br />
              <span className="text-muted">&mdash; Every AI CEO, 2025.</span>
            </blockquote>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="mt-6 font-display text-xl sm:text-2xl font-semibold">
              None of them are building the governance layer.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="mt-8 text-muted leading-relaxed max-w-[600px] mx-auto">
              The companies building coding agents are incentivized to reduce
              friction, not add guardrails. GitHub is focused on Copilot, not on
              agent governance. The picks-and-shovels layer that every
              agent-heavy engineering org will need doesn&apos;t exist yet.
              We&apos;re building it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1200px]">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-center">
              How it works.
            </h2>
          </FadeIn>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-8 left-[16.67%] right-[16.67%] h-px bg-card-border" />
            {steps.map((s, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="text-center relative">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-accent-blue text-accent-blue font-mono text-xl font-bold bg-background relative z-10">
                    {s.num}
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-muted leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1200px] text-center flex flex-col items-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Get early access.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mt-4 text-muted max-w-md">
              We&apos;re launching with a closed beta for teams running 5+
              coding agents. Drop your work email and we&apos;ll reach out.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-8 w-full flex justify-center">
            <WaitlistForm />
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="mt-4 text-muted/50 text-xs">
              No spam. We&apos;ll email you once when the beta opens.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-card-border">
        <div className="mx-auto max-w-[1200px] flex items-center justify-between text-sm text-muted">
          <span>&copy; 2026 AgentGate</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
