import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Zap, Shield, Code2, Smartphone, Play, Check, ChevronRight, Wrench, Globe, Image, Music, Sparkles, Layers, Download, Puzzle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const LOGO_URL = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/logo__3__1767219149663_019b7678-3b5f-720c-b915-e396edeccd53.png";
const CLAUDE_CODE_BADGE = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/5dcd038d0e6c939ea361b30d54f08d_1767219909960_019b7683-d547-77b9-8068-073cedb5b6c2.png";

// App icon images
const APP_ICON_1 = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/1767302071157_019b7b69-8375-749e-ad74-5f4da82b0187.png";
const APP_ICON_2 = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/1767302082284_019b7b69-aeec-7638-9611-1ae51fe1196f.png";
const APP_ICON_3 = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/1767302114639_019b7b6a-2d4f-7141-b871-8bc85eb9b6b8.png";
const APP_ICON_4 = "https://images.composerapi.com/019b7668-2423-72ee-83f5-466bd94595eb/assets/images/1767302131917_019b7b6a-70cd-72f4-877d-50d3d367ddab.png";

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

// Skills showcase data
const skillTemplates = [
  {
    icon: <Shield className="w-5 h-5" />,
    name: "Auth & Database",
    description: "User authentication, sessions, and SQLite with Prisma ORM",
    tags: ["Better Auth", "Prisma", "SQLite"],
    color: "sky",
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    name: "AI Integration",
    description: "Connect to OpenAI, Claude, ElevenLabs, and other AI APIs",
    tags: ["OpenAI", "Claude", "Voice"],
    color: "kiwi",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    name: "UI Components",
    description: "Beautiful, accessible components with Tailwind and shadcn/ui",
    tags: ["Tailwind", "shadcn/ui", "Framer"],
    color: "cyan",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    name: "API Routes",
    description: "Type-safe REST endpoints with Hono and automatic validation",
    tags: ["Hono", "TypeScript", "Zod"],
    color: "sky",
  },
];

const customSkillExample = `# SKILL.md

name: stripe-payments
description: Handle Stripe subscriptions and one-time payments

## Instructions
- Use Stripe SDK for all payment operations
- Implement webhook handlers for events
- Store payment records in database`;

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
    description: "Ship to the App Store and the web from one unified codebase.",
  },
];

const testimonials = [
  {
    quote: "Vibecode turned my weekend project into a real business in two weeks.",
    author: "Sarah Chen",
    role: "Founder, TaskFlow",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "The quality of code it generates is genuinely impressive. Better than most contractors.",
    author: "Marcus Rodriguez",
    role: "CTO, Baseline",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
];

interface AppTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  appName: string;
  userPrompt: string;
  isMobile: boolean;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
  };
  preview: {
    title: string;
    items: { label: string; value: string }[];
  };
}

const appTabs: AppTab[] = [
  {
    id: "internal",
    label: "Content Hub",
    icon: <Globe className="w-4 h-4" />,
    appName: "content workflow",
    userPrompt: "I need a content management system to track posts and analytics",
    isMobile: false,
    theme: {
      primary: "from-slate-600 to-zinc-700",
      secondary: "bg-slate-600",
      accent: "bg-sky-500",
      bg: "bg-slate-900",
    },
    preview: {
      title: "ContentFlow",
      items: [
        { label: "Total Views", value: "284K" },
        { label: "Published", value: "47" },
      ],
    },
  },
  {
    id: "mobile1",
    label: "Fitness App",
    icon: <Smartphone className="w-4 h-4" />,
    appName: "fitness tracker",
    userPrompt: "Create a fitness app with activity rings like Apple Watch",
    isMobile: true,
    theme: {
      primary: "from-orange-500 to-rose-500",
      secondary: "bg-orange-500",
      accent: "bg-rose-400",
      bg: "bg-gradient-to-b from-zinc-900 to-neutral-900",
    },
    preview: {
      title: "FitTrack",
      items: [
        { label: "Steps", value: "8,432" },
        { label: "Calories", value: "1,850" },
      ],
    },
  },
  {
    id: "saas",
    label: "SaaS Tool",
    icon: <Globe className="w-4 h-4" />,
    appName: "analytics dashboard",
    userPrompt: "Build me a SaaS analytics dashboard with revenue tracking",
    isMobile: false,
    theme: {
      primary: "from-sky-500 to-blue-600",
      secondary: "bg-sky-500",
      accent: "bg-blue-400",
      bg: "bg-slate-950",
    },
    preview: {
      title: "Analytics Pro",
      items: [
        { label: "MRR", value: "$48.2K" },
        { label: "Growth", value: "+24%" },
      ],
    },
  },
  {
    id: "mobile2",
    label: "Calorie App",
    icon: <Smartphone className="w-4 h-4" />,
    appName: "calorie tracker",
    userPrompt: "Make a calorie tracking app with meal logging",
    isMobile: true,
    theme: {
      primary: "from-emerald-500 to-teal-500",
      secondary: "bg-emerald-500",
      accent: "bg-teal-400",
      bg: "bg-gradient-to-b from-zinc-900 to-neutral-900",
    },
    preview: {
      title: "CalorieTrack",
      items: [
        { label: "Today", value: "1,420 cal" },
        { label: "Goal", value: "2,000 cal" },
      ],
    },
  },
  {
    id: "ai",
    label: "Finance App",
    icon: <Smartphone className="w-4 h-4" />,
    appName: "finance tracker",
    userPrompt: "Build me a personal finance app with spending insights",
    isMobile: true,
    theme: {
      primary: "from-emerald-500 to-cyan-500",
      secondary: "bg-emerald-500",
      accent: "bg-cyan-400",
      bg: "bg-gradient-to-b from-zinc-900 to-neutral-900",
    },
    preview: {
      title: "WealthWise",
      items: [
        { label: "Balance", value: "$12,847" },
        { label: "Savings", value: "+$2,340" },
      ],
    },
  },
];

// Phone Simulator Component - Premium Design
function PhoneSimulator({ app }: { app: AppTab }) {
  return (
    <div className="flex items-center justify-center h-full scale-[0.65] md:scale-100 origin-center">
      <div className="relative">
        {/* Phone Frame - iPhone 15 Pro style with thicker border */}
        <div className="relative w-[300px] h-[640px] bg-gradient-to-b from-[#3a3a3a] to-[#1a1a1a] rounded-[3.5rem] p-[4px] shadow-2xl border-2 border-white/20">
          {/* Titanium frame effect */}
          <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-white/20 via-transparent to-white/5" />

          {/* Inner bezel */}
          <div className={`relative w-full h-full rounded-[3.3rem] overflow-hidden ${app.theme.bg}`}>
            {/* Screen reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

            {/* Status bar */}
            <div className="h-12 flex items-center justify-between px-8 pt-3">
              <span className="text-sm text-white/80 font-medium">9:41</span>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-[2px]">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`w-[3px] rounded-full bg-white ${i <= 3 ? 'h-2' : 'h-3'} ${i > 2 ? 'opacity-100' : 'opacity-40'}`} style={{height: `${4 + i * 2}px`}} />
                  ))}
                </div>
                <div className="text-white/80 text-xs font-medium ml-1">5G</div>
                <div className="w-7 h-3.5 rounded-sm border border-white/40 flex items-center justify-end p-[2px] ml-1">
                  <div className="w-4 h-2 bg-white rounded-sm" />
                </div>
              </div>
            </div>

            {/* App Content - Fitness App */}
            {app.id === "mobile1" && (
              <div className="px-5 pb-4 h-[calc(100%-3rem)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-white/50 text-xs">Good morning</div>
                    <div className="text-white text-xl font-bold">Alex</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white font-bold">A</div>
                </div>

                {/* Main Ring Progress */}
                <div className="flex-1 flex items-center justify-center relative">
                  <svg className="w-52 h-52 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                    <circle cx="50" cy="50" r="42" fill="none" stroke="url(#gradient1)" strokeWidth="8" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="66" />
                    <circle cx="50" cy="50" r="33" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                    <circle cx="50" cy="50" r="33" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" strokeDasharray="207" strokeDashoffset="41" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" strokeDasharray="157" strokeDashoffset="78" />
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#fb7185" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold text-white">847</div>
                    <div className="text-white/50 text-sm">calories</div>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {[
                    { label: "Move", value: "847", unit: "cal", color: "text-orange-400" },
                    { label: "Exercise", value: "42", unit: "min", color: "text-emerald-400" },
                    { label: "Stand", value: "9", unit: "hrs", color: "text-blue-400" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 rounded-2xl p-3 text-center backdrop-blur-sm border border-white/5">
                      <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-white/40 text-xs">{stat.unit}</div>
                    </div>
                  ))}
                </div>

                {/* Start Workout Button */}
                <button className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold text-base">
                  Start Workout
                </button>
              </div>
            )}

            {/* Calorie Tracker App */}
            {app.id === "mobile2" && (
              <div className="px-5 pb-6 h-[calc(100%-3rem)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-white/50 text-sm">Today's Progress</div>
                    <div className="text-white text-2xl font-bold">1,420 / 2,000</div>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold">M</div>
                </div>

                {/* Circular Progress */}
                <div className="flex items-center justify-center mb-5">
                  <div className="relative">
                    <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#calorieGradient)" strokeWidth="10" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="79" />
                      <defs>
                        <linearGradient id="calorieGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#14b8a6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-3xl font-bold text-white">580</div>
                      <div className="text-white/50 text-xs">cal left</div>
                    </div>
                  </div>
                </div>

                {/* Macros */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "Carbs", value: "142g", percent: 65, color: "bg-emerald-500" },
                    { label: "Protein", value: "89g", percent: 80, color: "bg-teal-500" },
                    { label: "Fat", value: "45g", percent: 50, color: "bg-cyan-500" },
                  ].map((macro) => (
                    <div key={macro.label} className="bg-white/5 rounded-2xl p-3 border border-white/5">
                      <div className="text-white/40 text-xs mb-1">{macro.label}</div>
                      <div className="text-white text-sm font-bold mb-2">{macro.value}</div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${macro.color} rounded-full`} style={{ width: `${macro.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Today's Meals */}
                <div className="flex-1">
                  <div className="text-white/40 text-xs mb-2">Today's Meals</div>
                  <div className="space-y-2">
                    {[
                      { meal: "Breakfast", items: "Oatmeal, Banana", cal: "320 cal", icon: "🌅" },
                      { meal: "Lunch", items: "Chicken Salad", cal: "580 cal", icon: "☀️" },
                      { meal: "Snack", items: "Greek Yogurt", cal: "150 cal", icon: "🍎" },
                    ].map((meal, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                        <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-sm">{meal.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-white text-sm font-medium">{meal.meal}</div>
                          <div className="text-white/40 text-xs truncate">{meal.items}</div>
                        </div>
                        <div className="text-white/60 text-sm font-medium">{meal.cal}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Meal Button */}
                <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm mt-3">
                  + Log Meal
                </button>
              </div>
            )}

            {/* Finance App */}
            {app.id === "ai" && (
              <div className="px-5 pb-6 h-[calc(100%-3rem)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-white/50 text-sm">Total Balance</div>
                    <div className="text-white text-3xl font-bold">$12,847</div>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold">J</div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-emerald-500/10 rounded-2xl p-3 border border-emerald-500/20">
                    <div className="text-emerald-400 text-xs mb-1">Income</div>
                    <div className="text-white text-lg font-bold">+$4,250</div>
                  </div>
                  <div className="bg-rose-500/10 rounded-2xl p-3 border border-rose-500/20">
                    <div className="text-rose-400 text-xs mb-1">Expenses</div>
                    <div className="text-white text-lg font-bold">-$1,910</div>
                  </div>
                </div>

                {/* Spending Insights */}
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-white text-sm font-medium">Spending Insights</div>
                    <div className="text-emerald-400 text-xs">-12% vs last month</div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { category: "Food & Dining", amount: "$482", percent: 45, color: "bg-cyan-500" },
                      { category: "Transportation", amount: "$234", percent: 28, color: "bg-emerald-500" },
                      { category: "Entertainment", amount: "$156", percent: 18, color: "bg-teal-500" },
                    ].map((item) => (
                      <div key={item.category}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-white/60">{item.category}</span>
                          <span className="text-white font-medium">{item.amount}</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="flex-1">
                  <div className="text-white/40 text-xs mb-2">Recent Transactions</div>
                  <div className="space-y-2">
                    {[
                      { name: "Whole Foods", amount: "-$67.50", icon: "🛒", category: "Groceries" },
                      { name: "Uber", amount: "-$24.00", icon: "🚗", category: "Transport" },
                      { name: "Salary Deposit", amount: "+$4,250", icon: "💰", positive: true, category: "Income" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
                        <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-sm">{tx.icon}</div>
                        <div className="flex-1">
                          <div className="text-white text-sm font-medium">{tx.name}</div>
                          <div className="text-white/40 text-xs">{tx.category}</div>
                        </div>
                        <div className={`text-sm font-medium ${tx.positive ? 'text-emerald-400' : 'text-white'}`}>{tx.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom home indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Web App Preview Component - Premium Design
function WebAppPreview({ app }: { app: AppTab }) {
  return (
    <div className="h-full scale-[0.5] md:scale-100 origin-center">
      <div className={`h-full rounded-2xl overflow-hidden bg-[#0c0c0c] border border-white/10 shadow-2xl`}>
        {/* Browser bar - macOS style */}
        <div className="h-10 bg-gradient-to-b from-[#2a2a2a] to-[#1f1f1f] flex items-center px-4 border-b border-white/5">
          <div className="w-16" />
          <div className="flex-1 flex justify-center">
            <div className="px-4 py-1 rounded-md bg-[#1a1a1a] border border-white/10 text-xs text-white/50">
              {app.preview.title.toLowerCase().replace(' ', '')}.app
            </div>
          </div>
          <div className="w-16" />
        </div>

        {/* Internal Tool Dashboard - Content Workflow */}
        {app.id === "internal" && (
          <div className="h-[calc(100%-2.5rem)] flex">
            {/* Sidebar */}
            <div className="w-56 bg-[#111111] border-r border-white/5 p-4">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-500 to-zinc-600 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">ContentFlow</div>
                  <div className="text-white/40 text-xs">Workspace</div>
                </div>
              </div>

              <div className="space-y-1">
                {["Overview", "Content", "Schedule", "Analytics", "Settings"].map((item, i) => (
                  <div key={item} className={`px-3 py-2 rounded-lg text-sm flex items-center gap-3 ${i === 0 ? 'bg-white/10 text-white' : 'text-white/50 hover:bg-white/5'}`}>
                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/20'}`} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Team Members */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="text-white/40 text-xs mb-3">Team</div>
                <div className="flex -space-x-2">
                  {["bg-sky-500", "bg-rose-500", "bg-emerald-500", "bg-slate-500"].map((bg, i) => (
                    <div key={i} className={`w-7 h-7 rounded-full ${bg} border-2 border-[#111111] flex items-center justify-center text-white text-[10px] font-medium`}>
                      {["S", "M", "A", "J"][i]}
                    </div>
                  ))}
                  <div className="w-7 h-7 rounded-full bg-white/10 border-2 border-[#111111] flex items-center justify-center text-white/60 text-[10px]">+3</div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-5 bg-[#0a0a0a] overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-white text-lg font-bold">Content Overview</div>
                  <div className="text-white/40 text-xs">Last 30 days performance</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-xs border border-white/5">This Month</div>
                  <div className="px-3 py-1.5 rounded-lg bg-white text-zinc-900 text-xs font-medium">+ New Post</div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-3 mb-5">
                {[
                  { label: "Total Views", value: "284K", change: "+18%", color: "text-emerald-400" },
                  { label: "Published", value: "47", change: "+12", color: "text-sky-400" },
                  { label: "Engagement", value: "8.2%", change: "+2.1%", color: "text-emerald-400" },
                  { label: "Subscribers", value: "12.4K", change: "+847", color: "text-sky-400" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <div className="text-white/40 text-[10px] mb-1">{stat.label}</div>
                    <div className="flex items-end justify-between">
                      <div className="text-white text-lg font-bold">{stat.value}</div>
                      <div className={`text-[10px] font-medium ${stat.color}`}>{stat.change}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Content List */}
              <div className="bg-white/5 rounded-xl border border-white/5 mb-4">
                <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                  <div className="text-white text-sm font-medium">Recent Content</div>
                  <div className="text-white/40 text-xs">View all</div>
                </div>
                <div className="divide-y divide-white/5">
                  {[
                    { title: "Getting Started with AI", status: "Published", views: "24.2K", date: "2 days ago", statusColor: "bg-emerald-500" },
                    { title: "Design Systems Guide", status: "Scheduled", views: "—", date: "Tomorrow", statusColor: "bg-sky-500" },
                    { title: "Product Launch 2025", status: "Draft", views: "—", date: "In progress", statusColor: "bg-white/30" },
                  ].map((post, i) => (
                    <div key={i} className="px-4 py-3 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-700 to-zinc-800 flex items-center justify-center text-white/40 text-xs">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate">{post.title}</div>
                        <div className="text-white/40 text-xs">{post.date}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${post.statusColor}`} />
                        <span className="text-white/50 text-xs">{post.status}</span>
                      </div>
                      <div className="text-white/60 text-sm font-medium w-16 text-right">{post.views}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini Chart */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-white text-sm font-medium">Views Trend</div>
                  <div className="text-emerald-400 text-xs font-medium">+24% this week</div>
                </div>
                <div className="flex items-end gap-1.5 h-16">
                  {[35, 45, 40, 60, 55, 75, 65, 80, 70, 85, 90, 78].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-slate-500/60 to-slate-400/20" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SaaS Analytics Dashboard */}
        {app.id === "saas" && (
          <div className="h-[calc(100%-2.5rem)] bg-[#0a0a0f] p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold">Analytics Pro</div>
                  <div className="text-white/40 text-xs">Real-time insights</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-xs">Last 7 days</div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-500" />
              </div>
            </div>

            {/* Big Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-sky-500/20 to-blue-500/10 rounded-2xl p-5 border border-sky-500/20">
                <div className="text-sky-300 text-sm mb-2">Monthly Revenue</div>
                <div className="text-white text-4xl font-bold mb-1">$48.2K</div>
                <div className="text-emerald-400 text-sm font-medium">+24% from last month</div>
              </div>
              <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                <div className="text-white/50 text-sm mb-2">Active Users</div>
                <div className="text-white text-4xl font-bold mb-1">12.4K</div>
                <div className="text-emerald-400 text-sm font-medium">+18% growth</div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <div className="text-white font-medium">Revenue Trend</div>
                <div className="flex gap-2">
                  {["1W", "1M", "3M", "1Y"].map((period, i) => (
                    <div key={period} className={`px-2.5 py-1 rounded text-xs ${i === 1 ? 'bg-sky-500 text-white' : 'text-white/40'}`}>{period}</div>
                  ))}
                </div>
              </div>
              <svg className="w-full h-32" viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,80 Q50,60 100,50 T200,40 T300,25 T400,15 L400,100 L0,100 Z" fill="url(#chartGradient)" />
                <path d="M0,80 Q50,60 100,50 T200,40 T300,25 T400,15" fill="none" stroke="#0ea5e9" strokeWidth="2" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AppShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % appTabs.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentApp = appTabs[activeTab];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-1.5 shadow-2xl border border-white/10">
      <div className="w-full rounded-xl bg-[#0A0A0B] overflow-hidden relative">
        {/* Top Bar with tabs */}
        <div className="h-12 bg-white/5 flex items-center gap-3 px-4 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          {/* Tabs */}
          <div className="flex gap-1 ml-2 overflow-x-auto scrollbar-hide">
            {appTabs.map((tab, i) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === i
                    ? "bg-white/15 text-white"
                    : "text-white/40 hover:text-white/60 hover:bg-white/5"
                }`}
              >
                {tab.icon}
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col md:flex-row h-[500px] md:h-[800px]">
          {/* Left Side Panel - Hidden on mobile */}
          <div className="hidden md:flex w-80 bg-[#111111] flex-col">
            {/* Panel Header */}
            <div className="p-5">
              <div className="text-white/60 text-sm font-medium">vibecode.dev</div>
            </div>

            {/* Chat History */}
            <div className="flex-1 p-5 flex flex-col overflow-hidden">
              {/* Previous messages */}
              <div className="space-y-4 mb-auto">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-kiwi-500/20 border border-kiwi-500/30 rounded-2xl rounded-br-md px-4 py-3 max-w-[85%]">
                    <p className="text-sm text-white/90">{currentApp.userPrompt}</p>
                  </div>
                </div>

                {/* AI response */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentApp.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex gap-3"
                  >
                    <img src={LOGO_URL} alt="" className="w-7 h-7 object-contain flex-shrink-0" />
                    <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-md px-4 py-3 max-w-[85%]">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-kiwi-400">Claude Code</span>
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10">
                          <Check className="w-3 h-3 text-white/60" />
                          <span className="text-[10px] text-white/60 font-medium">Complete</span>
                        </div>
                      </div>
                      <p className="text-sm text-white/80 leading-relaxed mb-3">
                        Your <span className="text-kiwi-400 font-medium">{currentApp.appName}</span> is ready! I've created a modern, production-grade app with:
                      </p>
                      <ul className="space-y-1.5 text-xs text-white/60">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-kiwi-400" />
                          Beautiful responsive UI
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-kiwi-400" />
                          Smooth animations
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-kiwi-400" />
                          Ready for deployment
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-5">
              <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10">
                <div className="w-1.5 h-4 bg-white/30 animate-pulse rounded-full" />
                <div className="flex-1" />
                <div className="w-8 h-8 rounded-lg bg-kiwi-500 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - App Preview */}
          <div className="flex-1 p-4 md:p-8 bg-[#111111] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentApp.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="h-full w-full flex items-center justify-center"
              >
                {currentApp.isMobile ? (
                  <PhoneSimulator app={currentApp} />
                ) : (
                  <WebAppPreview app={currentApp} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingOption3() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] font-['DM_Sans']">
      {/* Back to list */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Vibecode" className="h-6 w-auto" />
            <span className="text-white font-medium">Vibecode.dev</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/60 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-white/60 hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm text-white/60 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="text-sm font-medium px-5 py-2.5 rounded-full bg-white text-[#0A0A0B] hover:bg-white/90 transition-colors">
              Start Building
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-8"
            >
              Powered by Claude Code
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
            >
              Build Professional Apps
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-kiwi-400 to-kiwi-300">
                Zero Coding
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-xl text-white/60 leading-relaxed mb-10 max-w-xl"
            >
              Build professional mobile and web apps using Claude Code, on vibecode.dev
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
              <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-colors">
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
                {[
                  { src: APP_ICON_1, bg: "bg-zinc-700" },
                  { src: APP_ICON_2, bg: "bg-white" },
                  { src: APP_ICON_3, bg: "bg-black" },
                  { src: APP_ICON_4, bg: "bg-white" },
                ].map((icon, i) => (
                  <img key={i} src={icon.src} alt="" className={`w-10 h-10 rounded-xl ${icon.bg} border-2 border-[#0A0A0B] object-cover`} />
                ))}
              </div>
              <p className="text-sm text-white/60">
                <span className="font-semibold text-white">10,000+</span> apps built this month
              </p>
            </motion.div>
          </div>

          {/* Hero Visual - App Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 relative"
          >
            {/* Glow effect behind the app showcase */}
            <div className="absolute -inset-32 pointer-events-none">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-kiwi-500/30 rounded-full blur-[150px]" />
            </div>

            <div className="relative z-10">
              <AppShowcase />
            </div>

            {/* Floating elements */}
            <div className="absolute top-6 -right-6 z-20 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/10 flex items-center gap-2">
              <Check className="w-4 h-4 text-kiwi-400" />
              <span className="text-sm font-medium text-white">All Apps Deployed</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills & Templates Section */}
      <section id="features" className="py-24 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-kiwi-500/10 border border-kiwi-500/20 mb-6">
              <Puzzle className="w-4 h-4 text-kiwi-400" />
              <span className="text-sm text-kiwi-400 font-medium">Intelligent Coding Agents</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Use Custom Claude Code Skills
            </h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">
              Pre-built agent skills for any type of application. Use our curated list of skills or create your own custom skills for your own workflow.
            </p>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left: Template Skills Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <Download className="w-4 h-4 text-white/40" />
                <span className="text-sm font-medium text-white/60 uppercase tracking-wider">Browse Templates</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {skillTemplates.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-kiwi-500/30 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                      skill.color === 'kiwi' ? 'bg-kiwi-500/20 text-kiwi-400' :
                      skill.color === 'cyan' ? 'bg-cyan-500/20 text-cyan-400' :
                      'bg-sky-500/20 text-sky-400'
                    }`}>
                      {skill.icon}
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1.5">{skill.name}</h3>
                    <p className="text-sm text-white/40 mb-3 leading-relaxed">{skill.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs rounded bg-white/5 text-white/50 border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="w-full mt-4 py-3 rounded-lg border border-white/10 text-white/60 text-sm font-medium hover:bg-white/5 hover:border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <span>View all templates</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Right: Custom Skills */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-4 h-4 text-white/40" />
                <span className="text-sm font-medium text-white/60 uppercase tracking-wider">Create Your Own</span>
              </div>

              {/* Easy One-Click Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="rounded-xl bg-gradient-to-br from-kiwi-500/10 to-transparent border border-kiwi-500/20 p-6"
              >
                <div className="w-14 h-14 rounded-xl bg-kiwi-500/20 flex items-center justify-center mb-5">
                  <Zap className="w-7 h-7 text-kiwi-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">One-Click Custom Skills</h4>
                <p className="text-white/50 mb-6 leading-relaxed">
                  Just describe what you need. Vibecode creates a custom skill tailored to your project in seconds.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-lg bg-kiwi-500 text-black font-semibold hover:bg-kiwi-400 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Create a skill</span>
                </motion.button>
              </motion.div>

              {/* Feature Points */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="p-5 rounded-xl bg-white/[0.03] border border-white/10"
              >
                <h4 className="text-white font-semibold mb-4">No coding required</h4>
                <div className="space-y-3">
                  {[
                    { text: "Describe your skill in plain English", icon: <Check className="w-4 h-4" /> },
                    { text: "AI generates everything automatically", icon: <Check className="w-4 h-4" /> },
                    { text: "Reuse across all your projects", icon: <Check className="w-4 h-4" /> },
                    { text: "Share with the community", icon: <Check className="w-4 h-4" /> },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/60">
                      <span className="text-kiwi-400">{item.icon}</span>
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Three steps to launch
            </h2>
            <p className="text-xl text-white/50">
              Building software has never been this simple.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Describe", desc: "Tell Vibecode about your mobile or web app in plain language." },
              { step: "02", title: "Refine", desc: "Claude Code builds your app in real-time. Iterate through conversation." },
              { step: "03", title: "Deploy", desc: "Ship to the App Store or the web with one click." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative"
              >
                <div className="text-7xl font-bold text-kiwi-500/20 absolute -top-4 left-0">{item.step}</div>
                <div className="relative pt-12">
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-kiwi-500/5">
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
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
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
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Build your app today
            </h2>
            <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto">
              Join thousands of creators shipping professional mobile and web apps with Vibecode.
              Powered by Claude Code.
            </p>
            <button className="group inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full bg-kiwi-500 text-white font-medium text-lg hover:bg-kiwi-600 transition-all shadow-lg shadow-kiwi-500/25 hover:shadow-xl hover:shadow-kiwi-500/30">
              Get Started Free
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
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
            <p className="text-sm text-white/30">© 2025 Vibecode. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
