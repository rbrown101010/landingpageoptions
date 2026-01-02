import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Zap, Shield, Code2, Smartphone, Play, Check, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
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

const features = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "From Idea to App Store",
    description: "Describe your vision and watch it become a polished mobile app ready for iOS and Android.",
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Professional-Grade Code",
    description: "Claude Code generates clean, scalable TypeScript that powers real businesses.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Enterprise Security",
    description: "Built-in authentication, secure APIs, and compliance-ready infrastructure.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Native Mobile + Web",
    description: "Ship to the App Store, Google Play, and the web from one unified codebase.",
  },
];

const testimonials = [
  {
    quote: "Vibecode turned my weekend project into a real business in two weeks.",
    author: "Sarah Chen",
    role: "Founder, TaskFlow",
    avatar: "SC",
  },
  {
    quote: "The quality of code it generates is genuinely impressive. Better than most contractors.",
    author: "Marcus Rodriguez",
    role: "CTO, Baseline",
    avatar: "MR",
  },
];

export default function LandingOption1() {
  return (
    <div className="min-h-screen bg-white font-['DM_Sans']">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 text-charcoal hover:text-kiwi-600 hover:border-kiwi-300 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Vibecode" className="h-8 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-charcoal transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-charcoal transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-charcoal transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-charcoal hover:text-kiwi-600 transition-colors">
              Sign In
            </button>
            <button className="text-sm font-medium px-5 py-2.5 rounded-full bg-charcoal-dark text-white hover:bg-charcoal transition-colors">
              Start Building
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-kiwi-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-blueberry-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-kiwi-50 border border-kiwi-200/50 text-kiwi-700 text-sm font-medium mb-8"
            >
              <img src={LOGO_URL} alt="" className="w-4 h-4 object-contain" />
              Powered by Claude Code
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-5xl md:text-7xl font-bold text-charcoal-dark tracking-tight leading-[1.1] mb-6"
            >
              Professional apps,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-kiwi-600 to-kiwi-500">
                built by AI
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-xl text-slate-600 leading-relaxed mb-10 max-w-xl"
            >
              Vibecode creates production-ready mobile and web applications powered by Claude Code.
              Describe your vision. Ship to the App Store, Google Play, and the web.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-kiwi-500 text-white font-medium text-lg hover:bg-kiwi-600 transition-all shadow-lg shadow-kiwi-500/25 hover:shadow-xl hover:shadow-kiwi-500/30">
                Start Building Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-100 text-charcoal font-medium text-lg hover:bg-slate-200 transition-colors">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {["bg-kiwi-400", "bg-blueberry-500", "bg-amber-400", "bg-rose-400"].map((color, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full ${color} border-2 border-white`} />
                ))}
              </div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-charcoal">10,000+</span> apps built this month
              </p>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-1.5 shadow-2xl">
              <div className="w-full h-full rounded-xl bg-slate-900 overflow-hidden relative">
                {/* Fake IDE */}
                <div className="absolute top-0 left-0 right-0 h-10 bg-slate-800 flex items-center gap-2 px-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="ml-4 px-3 py-1 rounded bg-slate-700 text-xs text-slate-400">vibecode.dev</div>
                </div>
                <div className="pt-10 p-6 h-full">
                  <div className="grid grid-cols-3 gap-4 h-full">
                    <div className="col-span-1 space-y-3">
                      <div className="h-4 w-3/4 bg-slate-700 rounded" />
                      <div className="h-3 w-full bg-slate-800 rounded" />
                      <div className="h-3 w-5/6 bg-slate-800 rounded" />
                      <div className="h-3 w-4/5 bg-slate-800 rounded" />
                      <div className="mt-4 h-4 w-2/3 bg-kiwi-500/30 rounded" />
                      <div className="h-3 w-full bg-slate-800 rounded" />
                      <div className="h-3 w-3/4 bg-slate-800 rounded" />
                    </div>
                    <div className="col-span-2 bg-white/5 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-kiwi-500/20 flex items-center justify-center">
                          <img src={LOGO_URL} alt="" className="w-4 h-4 object-contain" />
                        </div>
                        <div className="h-4 w-32 bg-slate-700 rounded" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-full bg-slate-700/50 rounded" />
                        <div className="h-3 w-5/6 bg-slate-700/50 rounded" />
                        <div className="h-3 w-4/5 bg-slate-700/50 rounded" />
                      </div>
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="h-20 bg-kiwi-500/10 rounded-lg border border-kiwi-500/20" />
                        <div className="h-20 bg-blueberry-500/10 rounded-lg border border-blueberry-500/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 px-4 py-2 bg-white rounded-lg shadow-lg border border-slate-100 flex items-center gap-2">
              <Check className="w-4 h-4 text-kiwi-500" />
              <span className="text-sm font-medium text-charcoal">App deployed!</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal-dark tracking-tight mb-4">
              Ship professional apps faster
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Claude Code powers every line. From mobile apps to web platforms, get production-ready code that scales.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-kiwi-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-kiwi-100 flex items-center justify-center text-kiwi-600 mb-5 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-charcoal-dark mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal-dark tracking-tight mb-4">
              Three steps to launch
            </h2>
            <p className="text-xl text-slate-600">
              Building software has never been this simple.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Describe", desc: "Tell Vibecode about your mobile or web app in plain language." },
              { step: "02", title: "Refine", desc: "Claude Code builds your app in real-time. Iterate through conversation." },
              { step: "03", title: "Deploy", desc: "Ship to the App Store, Google Play, or the web with one click." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative"
              >
                <div className="text-7xl font-bold text-kiwi-100 absolute -top-4 left-0">{item.step}</div>
                <div className="relative pt-12">
                  <h3 className="text-2xl font-bold text-charcoal-dark mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-charcoal-dark">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Loved by builders
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10"
              >
                <p className="text-xl text-white/90 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-kiwi-500/20 flex items-center justify-center text-kiwi-400 font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.author}</div>
                    <div className="text-sm text-white/60">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal-dark tracking-tight mb-6">
              Build your app today
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Join thousands of creators shipping professional mobile and web apps with Vibecode.
              Powered by Claude Code.
            </p>
            <button className="group inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full bg-kiwi-500 text-white font-medium text-lg hover:bg-kiwi-600 transition-all shadow-lg shadow-kiwi-500/25 hover:shadow-xl hover:shadow-kiwi-500/30">
              Get Started Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-4 text-sm text-slate-500">No credit card required</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Vibecode" className="h-8 w-auto" />
            </div>
            <div className="flex items-center gap-8 text-sm text-slate-600">
              <a href="#" className="hover:text-charcoal transition-colors">Privacy</a>
              <a href="#" className="hover:text-charcoal transition-colors">Terms</a>
              <a href="#" className="hover:text-charcoal transition-colors">Contact</a>
            </div>
            <p className="text-sm text-slate-500">© 2025 Vibecode. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
