import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";
import { motion } from "framer-motion";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut" as const,
    },
  }),
};

// Monochromatic Bold Landing Page - Single color focus, strong typography
export default function LandingOption5() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] font-['DM_Sans'] text-white overflow-hidden">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation - ultra minimal */}
      <nav className="fixed top-0 left-0 right-0 z-40">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Vibecode" className="h-7 w-auto" />
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors hidden md:block">About</a>
            <a href="#work" className="text-sm text-white/50 hover:text-white transition-colors hidden md:block">Work</a>
            <button className="text-sm font-medium px-6 py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Massive Typography */}
      <section className="min-h-screen flex flex-col justify-center px-8 relative">
        {/* Accent line */}
        <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-white/30 to-transparent" />

        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex items-center gap-4 mb-8"
          >
            <Minus className="w-8 h-px text-white/30" />
            <span className="text-white/40 text-sm uppercase tracking-[0.3em]">AI App Builder</span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-[12vw] md:text-[10vw] font-bold leading-[0.85] tracking-tight mb-12"
          >
            <span className="block">BUILD</span>
            <span className="block text-white/20">SHIP</span>
            <span className="block">SCALE</span>
          </motion.h1>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="text-lg md:text-xl text-white/50 max-w-md leading-relaxed">
              Professional mobile and web applications.
              Powered by Claude Code. No coding required.
            </p>
            <button className="group inline-flex items-center gap-4 text-lg font-medium">
              <span className="uppercase tracking-wider">Start Now</span>
              <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-8"
        >
          <div className="flex items-center gap-4 text-white/30 text-sm">
            <div className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent" />
            <span className="uppercase tracking-widest text-xs">Scroll</span>
          </div>
        </motion.div>
      </section>

      {/* Statement Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-light leading-relaxed text-white/80"
          >
            We believe app development should be{" "}
            <span className="text-white font-medium">accessible to everyone</span>.
            Not just developers. Not just those with budgets.{" "}
            <span className="text-white font-medium">Everyone</span>.
          </motion.p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section id="work" className="py-32 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <span className="text-white/40 text-sm uppercase tracking-[0.3em]">Capabilities</span>
            <div className="flex-1 h-px bg-white/10" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-0 border-t border-l border-white/10">
            {[
              { num: "01", title: "Mobile Apps", desc: "Native iOS and Android applications" },
              { num: "02", title: "Web Apps", desc: "Progressive web applications at scale" },
              { num: "03", title: "Backends", desc: "Secure APIs and database architecture" },
              { num: "04", title: "Deployment", desc: "One-click publish to any platform" },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 border-r border-b border-white/10 group hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-white/20 text-sm font-mono mb-6 block">{item.num}</span>
                <h3 className="text-3xl font-bold mb-4 group-hover:translate-x-2 transition-transform">{item.title}</h3>
                <p className="text-white/40">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-16"
          >
            <span className="text-white/40 text-sm uppercase tracking-[0.3em]">Process</span>
            <div className="flex-1 h-px bg-white/10" />
          </motion.div>

          <div className="space-y-0">
            {[
              { step: "Describe", detail: "Tell us about your app idea in plain language" },
              { step: "Generate", detail: "Claude Code creates production-ready code" },
              { step: "Refine", detail: "Iterate through natural conversation" },
              { step: "Ship", detail: "Deploy to the App Store, Play Store, or web" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-8 py-8 border-b border-white/10 group"
              >
                <span className="text-6xl md:text-8xl font-bold text-white/10 group-hover:text-white/20 transition-colors w-32">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{item.step}</h3>
                  <p className="text-white/40">{item.detail}</p>
                </div>
                <ArrowRight className="w-6 h-6 text-white/20 group-hover:text-white group-hover:translate-x-2 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 px-8 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50K+", label: "Apps Built" },
              { value: "100K+", label: "Creators" },
              { value: "99.9%", label: "Uptime" },
              { value: "4.9", label: "Rating" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/40 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              Ready?
            </h2>
            <p className="text-xl text-white/40 mb-12 max-w-xl mx-auto">
              Start building your app today. Free to start. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white text-black font-medium text-lg hover:bg-white/90 transition-all">
                Start Building
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full border border-white/20 font-medium text-lg hover:bg-white/5 transition-all">
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-white/30">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Free tier available</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>No credit card</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Vibecode" className="h-8 w-auto" />
            </div>
            <div className="flex items-center gap-8 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm text-white/30">© 2025 Vibecode</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
