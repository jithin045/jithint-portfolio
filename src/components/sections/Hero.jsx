"use client";

import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-50 px-6 pb-16 pt-28 text-slate-900 transition-colors duration-300 dark:bg-[#080b14] dark:text-white">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-cyan-400/15 blur-[150px] dark:bg-cyan-500/10" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-400/15 blur-[150px] dark:bg-indigo-500/10" />

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Availability Bar */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-white/10"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>

            <span className="font-mono text-xs font-medium tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              OPEN TO FULL-TIME OPPORTUNITIES
            </span>
          </div>

          <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-neutral-500">
            KERALA, INDIA · OPEN TO RELOCATION
          </span>
        </motion.div>

        {/* Main Hero Layout */}
        <div className="grid min-h-[650px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT: INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 flex flex-col items-start lg:order-1"
          >
            <p className="mb-6 font-mono text-sm uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">
              Hello, I'm
            </p>

            <h1 className="mb-6 whitespace-nowrap text-5xl font-black uppercase leading-none tracking-tighter sm:text-6xl md:text-7xl xl:text-[5.25rem]">
              Jithin{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-400 dark:to-indigo-400">
                T
              </span>
            </h1>

            {/* Animated Role */}
            <div className="mb-8 border-l-2 border-cyan-500 py-2 pl-4 font-mono text-lg text-cyan-700 dark:border-cyan-400 dark:text-cyan-300 sm:text-2xl">
              <Typewriter
                options={{
                  strings: [
                    "Full-Stack Developer.",
                    "React & Next.js Developer.",
                    "Node.js & API Developer.",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 45,
                  deleteSpeed: 25,
                }}
              />
            </div>

            {/* Introduction */}
            <p className="mb-10 max-w-xl text-base leading-8 text-slate-600 dark:text-neutral-400 sm:text-lg">
              I build responsive web applications, REST APIs,
              authentication systems, and database-driven
              solutions using React, Next.js, Node.js,
              Express.js, and MongoDB.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group flex items-center gap-3 bg-cyan-500 px-7 py-4 text-xs font-bold uppercase tracking-widest text-slate-950 transition-all hover:bg-cyan-400"
              >
                View Projects
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="/Jithin_t_Resume.pdf"
                download="Jithin_t_Resume.pdf"
                className="border border-slate-300 px-7 py-4 text-xs font-bold uppercase tracking-widest text-slate-800 transition-all hover:border-cyan-500 hover:text-cyan-700 dark:border-white/20 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-400"
              >
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-slate-200 pt-7 dark:border-white/10">
              <a
                href="https://github.com/jithin045"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-400"
              >
                <FaGithub className="h-5 w-5" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/jithin-thaliyil"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-400"
              >
                <FaLinkedin className="h-5 w-5" />
                LinkedIn
              </a>

              <a
                href="mailto:jithint4977@gmail.com"
                className="flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-400"
              >
                <HiOutlineMail className="h-5 w-5" />
                Email
              </a>
            </div>
          </motion.div>

          {/* RIGHT: SWINGING ID CARD */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="order-1 flex min-h-[590px] items-start justify-center overflow-visible lg:order-2"
          >
            {/* Stationary anchor wrapper */}
            <div className="relative flex w-full justify-center pt-2">

              {/* Wall / Anchor Mount */}
              <div className="absolute left-1/2 top-0 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-slate-400 bg-slate-200 shadow-md dark:border-neutral-500 dark:bg-neutral-700">
                <div className="h-1.5 w-1.5 rounded-full bg-slate-600 dark:bg-neutral-300" />
              </div>

              {/* Swinging Assembly */}
              <div className="id-card-swing relative flex flex-col items-center hover:[animation-play-state:paused]">

                {/* Woven Lanyard Strap with Stitch Line */}
                <div className="relative flex h-24 w-3 justify-center rounded-b-sm bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 shadow-inner dark:from-neutral-600 dark:via-neutral-700 dark:to-neutral-800">
                  <div className="h-full w-[1px] border-l border-dashed border-cyan-400/50" />
                </div>

                {/* Split Ring */}
                <div className="-my-1 z-10 h-3.5 w-3.5 rounded-full border-2 border-neutral-400 bg-transparent shadow-sm" />

                {/* Metal Lobster Clasp */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-2.5 w-4 rounded-t-sm border border-neutral-400 bg-gradient-to-r from-neutral-300 via-white to-neutral-400 shadow" />
                  <div className="flex h-5 w-8 items-center justify-center rounded-md border border-neutral-500 bg-gradient-to-b from-neutral-200 via-neutral-400 to-neutral-600 shadow-md">
                    <div className="h-1.5 w-3 rounded-full bg-neutral-700/70" />
                  </div>
                </div>

                {/* Hinged Identity Badge */}
                <div className="id-card-body-hinge relative -mt-0.5 w-[285px] overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-b from-[#131c31] via-[#0f172a] to-[#0b101d] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:w-[325px]">

                  {/* Badge Slot Cutout */}
                  <div className="flex justify-center pt-3">
                    <div className="h-2 w-12 rounded-full border border-white/15 bg-slate-950/90 shadow-inner ring-2 ring-cyan-400/20" />
                  </div>

                  {/* Card Header */}
                  <div className="mt-2.5 flex items-center justify-between border-y border-white/10 bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-indigo-500/15 px-5 py-3">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-cyan-300">
                      ACCESS BADGE · DEV-01
                    </span>

                    <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      Active
                    </span>
                  </div>

                  {/* Profile Image */}
                  <div className="relative mx-auto mt-5 h-52 w-52 overflow-hidden rounded-xl border border-cyan-400/30 bg-neutral-800 shadow-[0_0_30px_rgba(34,211,238,0.12)] sm:h-56 sm:w-56">
                    <img
                      src="/image.png"
                      alt="Jithin T"
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent" />
                  </div>

                  {/* Identity Details */}
                  <div className="px-6 pb-5 pt-4 text-center">
                    <h2 className="whitespace-nowrap text-2xl font-bold tracking-wide text-white">
                      JITHIN T
                    </h2>

                    <p className="mt-1.5 font-mono text-xs tracking-[0.2em] text-cyan-400">
                      FULL-STACK DEVELOPER
                    </p>

                    <div className="my-4 h-px bg-white/10" />

                    <div className="flex items-center justify-between text-left">
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-neutral-500">
                          Stack
                        </p>
                        <p className="mt-1 text-xs text-neutral-300">
                          React · Node.js · Next.js
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[9px] uppercase tracking-widest text-neutral-500">
                          Pass ID
                        </p>
                        <p className="mt-1 font-mono text-xs text-cyan-400">
                          JT-2026
                        </p>
                      </div>
                    </div>

                    {/* Bottom Barcode Strip */}
                    <div className="mt-4 flex h-6 items-end justify-between gap-[2px] rounded bg-white/95 px-3 py-1">
                      <span className="h-full w-[2px] bg-slate-900" />
                      <span className="h-3/4 w-[1px] bg-slate-900" />
                      <span className="h-full w-[3px] bg-slate-900" />
                      <span className="h-4/5 w-[1px] bg-slate-900" />
                      <span className="h-full w-[2px] bg-slate-900" />
                      <span className="h-2/3 w-[2px] bg-slate-900" />
                      <span className="h-full w-[1px] bg-slate-900" />
                      <span className="h-full w-[3px] bg-slate-900" />
                      <span className="h-3/4 w-[2px] bg-slate-900" />
                      <span className="h-full w-[1px] bg-slate-900" />
                      <span className="h-4/5 w-[2px] bg-slate-900" />
                      <span className="h-full w-[2px] bg-slate-900" />
                      <span className="h-2/3 w-[1px] bg-slate-900" />
                      <span className="h-full w-[3px] bg-slate-900" />
                      <span className="h-3/4 w-[1px] bg-slate-900" />
                      <span className="h-full w-[2px] bg-slate-900" />
                    </div>
                  </div>

                  {/* Card Bottom Accent */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />
                </div>
              </div>

              {/* Floating Status Label */}
              <div className="absolute right-0 top-48 hidden rounded-xl border border-slate-200 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/90 xl:block">
                <p className="font-mono text-[9px] tracking-widest text-slate-500 dark:text-neutral-500">
                  CURRENT STATUS
                </p>

                <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Available for hire
                </p>
              </div>

              {/* Small Decorative Label */}
              <div className="absolute -left-2 top-72 hidden rounded-lg border border-slate-200 bg-white/90 px-3 py-2 font-mono text-[9px] tracking-widest text-slate-500 shadow-lg dark:border-white/10 dark:bg-neutral-900/90 dark:text-neutral-400 xl:block">
                CREATIVE DEVELOPER
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 dark:text-neutral-500">
          <FiArrowDown className="animate-bounce" />
          Scroll to explore
        </div>
      </div>
    </section>
  );
}