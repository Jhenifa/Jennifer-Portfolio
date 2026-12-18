
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0a0a0a] px-6 pt-32 text-white lg:px-10"
    >
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Animated background glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-[-200px] top-[100px] h-[500px] w-[500px] rounded-full bg-lime-400/10 blur-[140px]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl items-center">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Left side */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex items-center gap-3"
            >
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 40 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-px bg-lime-400"
              />

              <span className="text-sm font-medium uppercase tracking-[0.25em] text-lime-400">
                Frontend Developer
              </span>
            </motion.div>

            {/* Animated heading */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                  },
                },
              }}
              className="max-w-5xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-8xl"
            >
              <motion.span
                className="block"
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: "easeOut" },
                  },
                }}
              >
                I build
              </motion.span>

              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: "easeOut" },
                  },
                }}
                className="inline-block text-lime-400"
              >
                digital
              </motion.span>{" "}
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: "easeOut" },
                  },
                }}
                className="inline-block"
              >
                experiences.
              </motion.span>
            </motion.h1>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3.5 font-semibold text-black transition hover:bg-lime-300"
              >
                View my work
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>

              <motion.a
                href="https://github.com/Jhenifa"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-lime-400 hover:text-lime-400"
              >
                <FaGithub size={18} />
                GitHub
              </motion.a>

              <motion.a
                href="/public/Jennifer_Ezeugwu_CV_final (1).pdf"
                download="Jennifer_Ezeugwu_CV_final (1).pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-lime-300"
              >
                Download CV
                <Download size={17} />
              </motion.a>
            </motion.div>

            {/* Scroll indicator */}
            <motion.a
              href="#about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-16 flex w-fit items-center gap-3 text-sm text-gray-500 transition hover:text-white"
            >
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10"
              >
                <ArrowDown size={16} />
              </motion.span>

              Scroll to explore
            </motion.a>
          </div>

          {/* Right side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative mx-auto aspect-square max-w-[420px]"
            >
              {/* Outer circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border border-white/10"
              />

              {/* Accent circle */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-8 rounded-full border border-lime-400/20"
              />

              {/* Terminal */}
              <div className="absolute left-1/2 top-1/2 w-[330px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/50">

                {/* Terminal header */}
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />

                  <span className="ml-auto text-xs text-gray-600">
                    developer.js
                  </span>
                </div>

                {/* Terminal content */}
                <div className="p-6 font-mono text-sm leading-7">
                  <p className="text-gray-500">
                    // currently building
                  </p>

                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-300">developer</span> = {"{"}
                  </p>

                  <p className="pl-4">
                    name:{" "}
                    <span className="text-green-300">"Jennifer"</span>,
                  </p>

                  <p className="pl-4">
                    role:{" "}
                    <span className="text-green-300">
                      "Frontend Developer"
                    </span>,
                  </p>

                  <p className="pl-4">stack: [</p>

                  <p className="pl-8 text-orange-300">"React",</p>
                  <p className="pl-8 text-orange-300">"JavaScript",</p>
                  <p className="pl-8 text-orange-300">"Node.js"</p>

                  <p className="pl-4">]</p>
                  <p>{"}"}</p>

                  <p className="mt-4">
                    <span className="text-lime-400">$</span>{" "}
                    <span className="text-gray-400">npm run build</span>
                  </p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1] }}
                    transition={{ duration: 1, delay: 2, repeat: Infinity, repeatDelay: 3 }}
                    className="text-lime-400"
                  >
                    ✓ Ready to build something great
                  </motion.p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-8 left-0 rounded-xl border border-white/10 bg-[#111111]/90 px-4 py-3 backdrop-blur-xl"
              >
                <p className="text-xs text-gray-500">
                  Currently learning
                </p>

                <p className="mt-1 font-semibold text-white">
                  Node.js & Backend
                </p>
              </motion.div>

              {/* Floating number */}
              <div className="absolute right-0 top-8">
                <p className="text-6xl font-bold text-white/5">01</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="relative mx-auto max-w-7xl border-t border-white/10 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-gray-600">
          <span>Frontend Development</span>
          <span>React</span>
          <span>JavaScript</span>
          <span>Node.js</span>
          <span>Open to opportunities</span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
