import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Code2, Rocket, Layers, Globe, Zap, Shield, Users, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: "easeOut" as const,
    },
  }),
};

const capabilities = [
  { icon: <Globe className="w-6 h-6" />, label: "Web Apps" },
  { icon: <Layers className="w-6 h-6" />, label: "Mobile Apps" },
  { icon: <Code2 className="w-6 h-6" />, label: "APIs" },
  { icon: <Shield className="w-6 h-6" />, label: "Auth" },
  { icon: <Zap className="w-6 h-6" />, label: "Real-time" },
  { icon: <Users className="w-6 h-6" />, label: "Teams" },
];

const stats = [
  { value: "50K+", label: "Apps Built" },
  { value: "100K+", label: "Developers" },
  { value: "99.9%", label: "Uptime" },
  { value: "<60s", label: "To First App" },
];

export default function LandingOption2() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#0A0A0B] font-['Space_Grotesk'] overflow-x-hidden">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Vibecode" className="h-9 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#capabilities" className="text-sm text-white/60 hover:text-white transition-colors">Capabilities</a>
            <a href="#how-it-works" className="text-sm text-white/60 hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm text-white/60 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="text-sm font-semibold px-5 py-2.5 rounded-full bg-gradient-to-r from-kiwi-500 to-kiwi-400 text-white hover:from-kiwi-400 hover:to-kiwi-300 transition-all shadow-lg shadow-kiwi-500/30">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-kiwi-500/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blueberry-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-kiwi-600/10 to-blueberry-600/10 rounded-full blur-[150px]" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`,
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative max-w-7xl mx-auto px-6 text-center"
        >
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-kiwi-400 text-sm font-medium mb-8 backdrop-blur-sm"
          >
            <Rocket className="w-4 h-4" />
            Powered by Claude Code
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-8"
          >
            <span className="text-white">Professional</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-kiwi-400 via-kiwi-300 to-kiwi-500">
              mobile & web
            </span>
            <br />
            <span className="text-white/40">apps.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-xl md:text-2xl text-white/50 leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            The AI-powered platform that builds production-ready applications.
            Powered by Claude Code. Ship to any platform.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white text-[#0A0A0B] font-semibold text-lg hover:bg-white/90 transition-all shadow-2xl shadow-white/10">
              Start Building
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white/5 text-white font-semibold text-lg hover:bg-white/10 border border-white/10 transition-all">
              See Examples
            </button>
          </motion.div>

          {/* Capabilities pills */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-20 flex flex-wrap justify-center gap-3"
          >
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-white/70 backdrop-blur-sm hover:bg-white/10 hover:text-white transition-all cursor-default"
              >
                {cap.icon}
                <span className="font-medium">{cap.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/40 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-kiwi-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-kiwi-400 to-kiwi-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-white/50 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              How it works
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              From concept to App Store in minutes, not months.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Describe",
                desc: "Tell us about your mobile or web app. Be as specific or broad as you like.",
                gradient: "from-kiwi-500 to-kiwi-400",
              },
              {
                num: "02",
                title: "Build",
                desc: "Claude Code creates your app in real-time. Refine through natural conversation.",
                gradient: "from-blueberry-500 to-blueberry-400",
              },
              {
                num: "03",
                title: "Ship",
                desc: "Deploy to the App Store, Google Play, or web. We handle the infrastructure.",
                gradient: "from-kiwi-400 to-blueberry-400",
              },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative group"
              >
                <div className="absolute -inset-px bg-gradient-to-b from-white/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-10 rounded-3xl bg-white/[0.03] border border-white/10 h-full">
                  <div className={`inline-flex text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${step.gradient} mb-6`}>
                    {step.num}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-kiwi-500/10 to-transparent blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Built for professionals
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              Everything you need to ship production mobile and web apps.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:row-span-2 p-8 rounded-3xl bg-gradient-to-br from-kiwi-500/20 to-kiwi-600/5 border border-kiwi-500/20 flex flex-col justify-end aspect-square md:aspect-auto"
            >
              <div className="flex-1 flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-kiwi-500/20 flex items-center justify-center">
                  <Code2 className="w-16 h-16 text-kiwi-400" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-3">Production Code</h3>
                <p className="text-white/60 text-lg leading-relaxed">
                  Clean, maintainable TypeScript. Not a prototype—real code you can build on.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-blueberry-500/20 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-blueberry-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Instant Deploy</h3>
              <p className="text-white/50">One-click deployment to our global edge network.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-kiwi-500/20 flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-kiwi-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise Security</h3>
              <p className="text-white/50">Built-in auth, encryption, and compliance features.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kiwi-500/50 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8">
              Ready to ship?
            </h2>
            <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto">
              Join thousands of creators shipping professional apps with Vibecode.
              Powered by Claude Code. Start free.
            </p>
            <button className="group inline-flex items-center justify-center gap-3 px-12 py-6 rounded-full bg-gradient-to-r from-kiwi-500 to-kiwi-400 text-white font-semibold text-xl hover:from-kiwi-400 hover:to-kiwi-300 transition-all shadow-2xl shadow-kiwi-500/30">
              Start Building Now
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-6 text-white/30 text-sm">Free to start. No credit card required.</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Vibecode" className="h-8 w-auto" />
            </div>
            <div className="flex items-center gap-8 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm text-white/30">© 2025 Vibecode. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
