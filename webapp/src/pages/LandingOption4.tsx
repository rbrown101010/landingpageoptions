import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight, Check, Sparkles, Layers, Zap, Shield, Globe } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

// Narrative Scroll Landing Page - Story-driven with scroll reveals
export default function LandingOption4() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const chapter1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const chapter2Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.45], [0, 1, 0]);
  const chapter3Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.65], [0, 1, 0]);
  const chapter4Opacity = useTransform(scrollYProgress, [0.6, 0.7, 1], [0, 1, 1]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="bg-[#0A0A0B] font-['DM_Sans']">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10">
        <motion.div
          style={{ width: progressWidth }}
          className="h-full bg-gradient-to-r from-kiwi-500 to-kiwi-400"
        />
      </div>

      {/* Fixed Navigation */}
      <nav className="fixed top-1 left-0 right-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Vibecode" className="h-6 w-auto" />
            <span className="text-white font-medium">Vibecode</span>
          </div>
          <button className="text-sm font-medium px-5 py-2.5 rounded-full bg-white text-[#0A0A0B] hover:bg-white/90 transition-colors">
            Start Building
          </button>
        </div>
      </nav>

      {/* Chapter 1: The Problem */}
      <motion.section
        style={{ opacity: chapter1Opacity }}
        className="min-h-screen flex items-center justify-center sticky top-0 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8"
          >
            <span className="text-kiwi-400 text-sm font-medium uppercase tracking-widest">Chapter 01</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8"
          >
            Building apps is
            <br />
            <span className="text-white/30">unnecessarily hard.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
          >
            You have an idea. A vision. But the path from concept to App Store is filled with
            technical complexity, endless iterations, and months of development time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 flex justify-center"
          >
            <div className="flex flex-col items-center gap-2 text-white/30">
              <span className="text-sm">Scroll to continue</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="w-5 h-5 rotate-90" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Chapter 2: The Discovery */}
      <motion.section
        style={{ opacity: chapter2Opacity }}
        className="min-h-screen flex items-center justify-center sticky top-0 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="text-kiwi-400 text-sm font-medium uppercase tracking-widest">Chapter 02</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            What if you could just
            <br />
            <span className="text-kiwi-400">describe it?</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl leading-relaxed mb-12">
            Imagine telling an AI exactly what you want. Not code. Not wireframes.
            Just your vision, in plain English.
          </p>
          <div className="bg-white/5 rounded-2xl border border-white/10 p-8 max-w-xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-kiwi-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-kiwi-400 text-sm font-bold">You</span>
              </div>
              <p className="text-white/80 text-lg leading-relaxed pt-2">
                "Build me a fitness app with activity tracking, daily goals, and social challenges"
              </p>
            </div>
            <div className="flex items-start gap-4">
              <img src={LOGO_URL} alt="" className="w-10 h-10 object-contain flex-shrink-0" />
              <div className="pt-2">
                <p className="text-white/60 text-sm">
                  Building your fitness app with activity rings, goal tracking, social features,
                  and native mobile performance...
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-kiwi-400 animate-pulse" />
                  <span className="text-kiwi-400 text-xs font-medium">Creating 47 components</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Chapter 3: The Transformation */}
      <motion.section
        style={{ opacity: chapter3Opacity }}
        className="min-h-screen flex items-center justify-center sticky top-0 px-6"
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <span className="text-kiwi-400 text-sm font-medium uppercase tracking-widest">Chapter 03</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-12">
            Real apps.
            <br />
            <span className="text-white/30">In real time.</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "AI-Powered",
                desc: "Claude Code writes production-grade code",
              },
              {
                icon: <Layers className="w-6 h-6" />,
                title: "Full Stack",
                desc: "Frontend, backend, database—complete",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Multi-Platform",
                desc: "iOS, Android, and web from one codebase",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="w-12 h-12 rounded-lg bg-kiwi-500/20 flex items-center justify-center text-kiwi-400 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Chapter 4: The Invitation */}
      <motion.section
        style={{ opacity: chapter4Opacity }}
        className="min-h-screen flex items-center justify-center sticky top-0 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-kiwi-400 text-sm font-medium uppercase tracking-widest">Chapter 04</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            Your story starts
            <br />
            <span className="text-kiwi-400">now.</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-12">
            Join thousands of creators who've turned their ideas into real applications.
            No code. No complexity. Just results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full bg-kiwi-500 text-white font-medium text-lg hover:bg-kiwi-600 transition-all shadow-lg shadow-kiwi-500/25">
              Begin Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-kiwi-400" />
              <span>Free to start</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-kiwi-400" />
              <span>No credit card</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-kiwi-400" />
              <span>Ship in minutes</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Spacer for scroll */}
      <div className="h-[400vh]" />

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/5 bg-[#0A0A0B]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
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
