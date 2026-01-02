import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";

interface LandingPageOption {
  id: string;
  title: string;
  route: string;
}

const landingPages: LandingPageOption[] = [
  {
    id: "1",
    title: "Minimal Editorial",
    route: "/landing/option-1",
  },
  {
    id: "2",
    title: "Bold Immersive",
    route: "/landing/option-2",
  },
  {
    id: "3",
    title: "Minimal Dark",
    route: "/landing/option-3",
  },
  {
    id: "4",
    title: "Narrative Scroll",
    route: "/landing/option-4",
  },
  {
    id: "5",
    title: "Monochrome Bold",
    route: "/landing/option-5",
  },
  {
    id: "6",
    title: "Bento Grid",
    route: "/landing/option-6",
  },
  {
    id: "7",
    title: "Terminal Code",
    route: "/landing/option-7",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export default function LandingPagesList() {
  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      {/* Glow effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-kiwi-500/20 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-2xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-6">
            <img src={LOGO_URL} alt="Vibecode" className="w-4 h-4 object-contain" />
            Vibecode
          </div>
          <h1 className="font-['DM_Sans'] text-4xl md:text-5xl font-bold text-white tracking-tight">
            Landing Page Options
          </h1>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-3"
        >
          {landingPages.map((page) => (
            <motion.div key={page.id} variants={itemVariants}>
              <Link
                to={page.route}
                className="group flex items-center justify-between px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <span className="font-['DM_Sans'] text-lg font-medium text-white">
                  {page.title}
                </span>
                <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-kiwi-400 group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
