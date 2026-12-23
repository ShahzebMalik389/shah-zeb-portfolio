
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#08080d] text-white px-6 py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-cyan-300 text-sm font-semibold tracking-[4px]">
            ABOUT ME
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Get To Know{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Me.
            </span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
              I'm a Software Engineer who loves building
              <span className="text-cyan-300"> modern websites </span>
              and digital experiences.
            </h3>

            <p className="text-gray-400 mt-6 leading-8">
              I specialize in frontend and full stack web
              development. I enjoy creating responsive,
              user-friendly and visually appealing
              applications using modern technologies.
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              My goal is to turn creative ideas into
              functional digital products through clean
              code and thoughtful design.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold hover:scale-105 transition-transform"
            >
              Let's Talk
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Right */}
          <motion.div
  initial={{ opacity: 0, x: 40, scale: 0.95 }}
  whileInView={{ opacity: 1, x: 0, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  whileHover={{ y: -8, scale: 1.02 }}
  className="relative group"
>
  {/* Hover Glow */}
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-400 opacity-20 blur-xl transition duration-500 group-hover:opacity-60" />

  <div className="relative rounded-2xl border border-white/10 bg-[#111118] p-8 md:p-10 transition-all duration-500 group-hover:border-purple-400/50">

    <div className="flex items-center gap-3 mb-8">
      <div className="p-3 rounded-xl bg-purple-500/15 text-purple-300 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
        <Code2 size={25} />
      </div>

      <div>
        <h4 className="font-bold text-lg">My Focus</h4>
        <p className="text-gray-500 text-sm">
          Development & Design
        </p>
      </div>
    </div>

    {[
      "Frontend Development",
      "Full Stack Development",
      "Responsive Web Design",
      "Creative UI/UX",
    ].map((item, index) => (
      <motion.div
        key={item}
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15, duration: 0.5 }}
        whileHover={{ x: 8 }}
        className="flex items-center gap-3 py-4 border-b border-white/10 last:border-0 cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />

        <span className="text-gray-300 text-sm md:text-base transition-colors duration-300 hover:text-cyan-300">
          {item}
        </span>
      </motion.div>
    ))}
  </div>
</motion.div>

        </div>
      </div>
    </section>
  );
}
