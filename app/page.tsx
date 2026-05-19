export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Productivity Extension
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Block Discord During{" "}
          <span className="text-[#58a6ff]">Deep Work Sessions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A browser extension that blocks Discord and gaming servers during your Pomodoro sessions — with team accountability to keep everyone honest.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Focusing — $7/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works on Chrome &amp; Firefox.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["25 min", "Pomodoro blocks"],
            ["Team sync", "Accountability groups"],
            ["Auto-block", "Discord &amp; gaming"],
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
              <div className="text-2xl font-bold text-[#58a6ff]" dangerouslySetInnerHTML={{ __html: stat }} />
              <div className="text-sm text-[#8b949e] mt-1" dangerouslySetInnerHTML={{ __html: label }} />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$7</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Browser extension (Chrome + Firefox)",
              "Unlimited Pomodoro sessions",
              "Block Discord &amp; custom domains",
              "Team accountability groups",
              "Session history &amp; stats",
              "Priority support",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the blocking work?",
              "The browser extension intercepts requests to Discord and any custom domains you configure. During an active Pomodoro session, those tabs are redirected to a focus reminder page.",
            ],
            [
              "What is team accountability?",
              "You can create or join a team inside the web app. Team members can see each other's active sessions and streaks, creating social pressure to stay focused.",
            ],
            [
              "Can I cancel anytime?",
              "Yes. Cancel from your billing dashboard at any time. Your extension keeps working until the end of the billing period.",
            ],
          ].map(([q, a]) => (
            <details
              key={q}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 group"
            >
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} FocusBlock. All rights reserved.
      </footer>
    </main>
  );
}
