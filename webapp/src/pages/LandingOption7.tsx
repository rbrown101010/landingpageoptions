import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Terminal, Check, ChevronRight, Folder, FileCode, Command } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

// Typing animation component
function TypingText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 1000);
        }
      }, 40);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span>
      {displayedText}
      {showCursor && <span className="animate-pulse">|</span>}
    </span>
  );
}

// Terminal/Code Developer Landing Page
export default function LandingOption7() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] font-mono">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation - Terminal style */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0C0C0C]/90 backdrop-blur-sm border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="w-4 h-4 text-kiwi-400" />
            <span className="text-white/70 text-sm">vibecode</span>
            <span className="text-white/30 text-sm">~</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/30 text-xs hidden md:block">v2.0.0</span>
            <button className="text-xs px-4 py-1.5 rounded border border-kiwi-500/50 text-kiwi-400 hover:bg-kiwi-500/10 transition-colors">
              $ start
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Terminal Style */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-[#1a1a1a] overflow-hidden bg-[#0A0A0A] shadow-2xl"
          >
            {/* Terminal Header */}
            <div className="h-10 bg-[#1a1a1a] flex items-center px-4 gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="ml-4 text-white/40 text-xs">vibecode — zsh — 80x24</span>
            </div>

            {/* Terminal Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-2">
                <span className="text-kiwi-400">$</span>
                <span className="text-white/80">
                  <TypingText text="vibecode build --idea 'fitness app with activity tracking'" />
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="space-y-2 text-sm"
              >
                <div className="text-white/40">
                  <span className="text-kiwi-400">→</span> Initializing project...
                </div>
                <div className="text-white/40">
                  <span className="text-kiwi-400">→</span> Creating 47 components...
                </div>
                <div className="text-white/40">
                  <span className="text-kiwi-400">→</span> Setting up database schema...
                </div>
                <div className="text-white/40">
                  <span className="text-kiwi-400">→</span> Configuring authentication...
                </div>
                <div className="text-kiwi-400 mt-4">
                  <span className="text-white">✓</span> App ready at{" "}
                  <span className="underline">https://my-app.vibecode.dev</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Text */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="mt-16 text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              <span className="text-kiwi-400">$</span> build apps
              <br />
              <span className="text-white/30">with plain english</span>
            </h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto mb-8 font-sans">
              Vibecode turns your descriptions into production-ready mobile and web apps.
              Powered by Claude Code.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-kiwi-500 text-black font-medium hover:bg-kiwi-400 transition-all">
                <Command className="w-4 h-4" />
                Start Building
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-all">
                View Docs
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features - File Tree Style */}
      <section className="py-20 px-6 border-t border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-white/30 text-sm">// what you get</span>
          </motion.div>

          {/* File tree structure */}
          <div className="space-y-1 text-sm">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-white/60 py-2"
            >
              <Folder className="w-4 h-4 text-kiwi-400" />
              <span className="text-white">your-app/</span>
            </motion.div>

            {[
              { icon: <Folder className="w-4 h-4 text-blue-400" />, name: "frontend/", desc: "React + Tailwind + TypeScript" },
              { icon: <Folder className="w-4 h-4 text-purple-400" />, name: "backend/", desc: "Hono + Prisma + SQLite" },
              { icon: <Folder className="w-4 h-4 text-amber-400" />, name: "mobile/", desc: "React Native + Expo" },
              { icon: <FileCode className="w-4 h-4 text-emerald-400" />, name: "auth.ts", desc: "Better Auth configured" },
              { icon: <FileCode className="w-4 h-4 text-cyan-400" />, name: "api.ts", desc: "Type-safe API routes" },
              { icon: <FileCode className="w-4 h-4 text-rose-400" />, name: "deploy.yml", desc: "One-click deployment" },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 py-2 pl-6 group hover:bg-white/[0.02] rounded transition-colors"
              >
                <span className="text-white/20">├──</span>
                {item.icon}
                <span className="text-white">{item.name}</span>
                <span className="text-white/30 text-xs">// {item.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 border-t border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-white/30 text-sm">// how it works</span>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                cmd: "describe",
                output: "Tell us about your app in plain English",
                result: "Claude Code understands your vision",
              },
              {
                cmd: "generate",
                output: "Production code generated in real-time",
                result: "Full stack: frontend, backend, database",
              },
              {
                cmd: "deploy",
                output: "One command to ship everywhere",
                result: "iOS, Android, Web — all from one codebase",
              },
            ].map((step, i) => (
              <motion.div
                key={step.cmd}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-[#1a1a1a] rounded-lg p-4 bg-[#0A0A0A]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-kiwi-400">$</span>
                  <span className="text-white">vibecode {step.cmd}</span>
                </div>
                <div className="text-white/40 text-sm pl-4 mb-2">{step.output}</div>
                <div className="text-kiwi-400 text-sm pl-4">
                  <Check className="w-3 h-3 inline mr-1" />
                  {step.result}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 border-t border-[#1a1a1a] bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50K+", label: "apps_deployed" },
              { value: "100K+", label: "developers" },
              { value: "99.9%", label: "uptime" },
              { value: "<60s", label: "first_build" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-kiwi-400 mb-1">{stat.value}</div>
                <div className="text-white/30 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-[#1a1a1a]">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1a1a1a] bg-[#0A0A0A] mb-8">
              <span className="text-kiwi-400 text-sm">$</span>
              <span className="text-white/70 text-sm">npx create-vibecode-app</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
              Ready to ship?
            </h2>
            <p className="text-white/50 mb-8 font-sans">
              Start building your app today. Free to start.
            </p>
            <button className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-kiwi-500 text-black font-medium text-lg hover:bg-kiwi-400 transition-all">
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="mt-4 text-xs text-white/30">No credit card required</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-kiwi-400" />
              <span className="text-white/50 text-sm">vibecode</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/30">
              <a href="#" className="hover:text-white transition-colors">privacy</a>
              <a href="#" className="hover:text-white transition-colors">terms</a>
              <a href="#" className="hover:text-white transition-colors">docs</a>
            </div>
            <p className="text-xs text-white/20">© 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
