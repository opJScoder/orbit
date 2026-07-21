import { motion } from "framer-motion";

export default function Landing({ onContinue }) {
  return (
    <main className="min-h-screen relative overflow-hidden bg-[#06070d] text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3b82f630,transparent_55%)]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-8">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="max-w-4xl text-center"
        >

          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm tracking-widest uppercase">
            Orbit Student Dashboard
          </span>

          <h1 className="mt-8 text-7xl font-black tracking-tight">
            Academic
            <span className="block text-cyan-400">
              Intelligence
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 leading-9 max-w-3xl mx-auto">

            Track your GTU academic journey,
            visualize your SPI and CGPA,
            monitor achievements,
            and explore your complete academic profile
            inside one beautiful dashboard.

          </p>

          <div className="mt-12 flex justify-center gap-5">

            <button
              onClick={onContinue}
              className="rounded-full bg-cyan-500 px-10 py-4 text-lg font-semibold transition hover:scale-105"
            >
              Get Started
            </button>

            <button
              onClick={onContinue}
              className="rounded-full border border-white/20 px-10 py-4 text-lg transition hover:bg-white/10"
            >
              Log In
            </button>

          </div>

          <div className="mt-20 grid md:grid-cols-3 gap-6">

            <Feature
              title="Predict"
              desc="Estimate SPI and CGPA before results."
            />

            <Feature
              title="Visualize"
              desc="Beautiful academic analytics and charts."
            />

            <Feature
              title="Achieve"
              desc="Track milestones throughout your degree."
            />

          </div>

        </motion.div>

      </div>

    </main>
  );
}

function Feature({ title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7"
    >
      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-3 text-gray-400">
        {desc}
      </p>
    </motion.div>
  );
}