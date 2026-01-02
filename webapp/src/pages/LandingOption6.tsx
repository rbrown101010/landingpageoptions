import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Zap, Shield, Globe, Layers, Code2, Smartphone, Sparkles, Check, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

// Bento Grid Landing Page - Modern card layout inspired by Linear/Apple
export default function LandingOption6() {
  return (
    <div className="min-h-screen bg-[#09090B] font-['DM_Sans']">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Vibecode" className="h-5 w-auto" />
            <span className="text-white font-semibold text-sm">Vibecode</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-xs text-white/50 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-xs text-white/50 hover:text-white transition-colors">Pricing</a>
            <a href="#docs" className="text-xs text-white/50 hover:text-white transition-colors">Docs</a>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-xs font-medium text-white/70 hover:text-white transition-colors px-3 py-1.5">
              Sign In
            </button>
            <button className="text-xs font-medium px-4 py-1.5 rounded-full bg-white text-black hover:bg-white/90 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex items-center gap-2 justify-center mb-6"
          >
            <div className="px-3 py-1 rounded-full bg-kiwi-500/10 border border-kiwi-500/20">
              <span className="text-kiwi-400 text-xs font-medium">Powered by Claude Code</span>
            </div>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-4xl md:text-6xl font-bold text-white text-center tracking-tight leading-[1.1] mb-4"
          >
            Build apps at the
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              speed of thought
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-base text-white/50 text-center max-w-lg mx-auto mb-8"
          >
            Vibecode transforms your ideas into production-ready mobile and web apps.
            No coding. No complexity.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex gap-3 justify-center"
          >
            <button className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium text-sm hover:bg-white/90 transition-all">
              Start Building
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 text-white font-medium text-sm hover:bg-white/10 border border-white/10 transition-all">
              View Examples
            </button>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid */}
      <section id="features" className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-12 gap-3 md:gap-4">
            {/* Large card - Main feature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="col-span-12 md:col-span-8 row-span-2 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-kiwi-500/20 via-kiwi-600/10 to-transparent border border-kiwi-500/20 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-kiwi-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-kiwi-500/20 flex items-center justify-center mb-6">
                  <Sparkles className="w-5 h-5 text-kiwi-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">AI-Powered Development</h3>
                <p className="text-white/50 max-w-md mb-8 leading-relaxed">
                  Describe what you want to build. Claude Code writes production-grade code in real-time,
                  handling everything from UI to backend logic.
                </p>

                {/* Fake code preview */}
                <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                    <span className="ml-2 text-xs text-white/30 font-mono">App.tsx</span>
                  </div>
                  <div className="font-mono text-xs space-y-1">
                    <div><span className="text-purple-400">export</span> <span className="text-blue-400">function</span> <span className="text-kiwi-400">App</span>() {"{"}</div>
                    <div className="pl-4"><span className="text-purple-400">return</span> (</div>
                    <div className="pl-8 text-white/50">{"<Dashboard />"}</div>
                    <div className="pl-4">)</div>
                    <div>{"}"}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Small card - Mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="col-span-6 md:col-span-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                <Smartphone className="w-4 h-4 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Mobile First</h3>
              <p className="text-sm text-white/40">iOS & Android from one codebase</p>
            </motion.div>

            {/* Small card - Web */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="col-span-6 md:col-span-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                <Globe className="w-4 h-4 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Web Apps</h3>
              <p className="text-sm text-white/40">Progressive web applications</p>
            </motion.div>

            {/* Medium card - Fullstack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="col-span-12 md:col-span-6 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                    <Layers className="w-4 h-4 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">Full Stack</h3>
                  <p className="text-sm text-white/40">Frontend, backend, and database included</p>
                </div>
                <div className="flex flex-col gap-1.5 items-end">
                  <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/50">React</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/50">Hono</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/50">SQLite</span>
                </div>
              </div>
            </motion.div>

            {/* Medium card - Security */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="col-span-12 md:col-span-6 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4">
                    <Shield className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">Enterprise Security</h3>
                  <p className="text-sm text-white/40">Authentication and encryption built-in</p>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-400/80">SOC2</span>
                </div>
              </div>
            </motion.div>

            {/* Wide card - Deploy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-white/[0.05] to-white/[0.02] border border-white/10"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-kiwi-500 to-kiwi-600 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">One-Click Deploy</h3>
                    <p className="text-sm text-white/40">Ship to App Store, Play Store, and web instantly</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-xs text-white/50 block mb-0.5">Deploy Time</span>
                    <span className="text-lg font-semibold text-white">~2 min</span>
                  </div>
                  <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-xs text-white/50 block mb-0.5">Uptime</span>
                    <span className="text-lg font-semibold text-white">99.9%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works - Minimal */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">How it works</h2>
            <p className="text-white/40">From idea to app in three steps</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: "1", title: "Describe", desc: "Tell us what you want to build" },
              { num: "2", title: "Build", desc: "Watch Claude Code create your app" },
              { num: "3", title: "Ship", desc: "Deploy with one click" },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-semibold">{step.num}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                <p className="text-sm text-white/40">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-kiwi-500/10 to-transparent border border-kiwi-500/20 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start building today
            </h2>
            <p className="text-white/50 mb-8 max-w-md mx-auto">
              Join thousands of creators shipping professional apps with Vibecode
            </p>
            <button className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-kiwi-500 text-white font-medium text-lg hover:bg-kiwi-600 transition-all shadow-lg shadow-kiwi-500/25">
              Get Started Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="mt-4 text-xs text-white/30">No credit card required</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Vibecode" className="h-5 w-auto" />
              <span className="text-white/50 text-sm">Vibecode</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-xs text-white/30">© 2025 Vibecode</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
