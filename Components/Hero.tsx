
"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Download, Code2 } from "lucide-react";
import { useEffect, useState } from "react";
import Hero3D from "./Hero3D";

const roles = [
  "Full Stack Developer",
  "Web Designer",
  "UI/UX Designer",
];

const stats = [
  { number: "3+", label: "Years Experience" },
  { number: "10+", label: "Projects Completed" },
  { number: "11+", label: "Technologies" },
];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 25,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const smoothX = useSpring(glowX, {
    stiffness: 60,
    damping: 20,
  });

  const smoothY = useSpring(glowY, {
    stiffness: 60,
    damping: 20,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    glowX.set(e.clientX - rect.left - rect.width / 2);
    glowY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    glowX.set(0);
    glowY.set(0);
  };

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!deleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(
            currentRole.slice(0, displayText.length + 1)
          );
        } else {
          setDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, deleting ? 45 : displayText === currentRole ? 2000 : 100);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#070709] text-white px-6 pt-28 pb-16"
    >
      {/* Background Effects */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-purple-700/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto min-h-[75vh] grid md:grid-cols-2 items-center gap-12">

        {/* LEFT CONTENT */}
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative isolate"
        >
          {/* Mouse Glow */}
          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
            }}
            className="absolute pointer-events-none -z-10 top-1/2 left-1/2 w-[350px] h-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-600/20 to-cyan-400/20 blur-[100px]"
          />

          {/* Software Engineer Badge */}
          <motion.div variants={itemVariants} className="mb-7">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/40 bg-gradient-to-r from-purple-500/15 to-cyan-400/10 text-cyan-300 text-sm font-semibold tracking-wider shadow-[0_0_20px_rgba(34,211,238,0.08)]">
              <Code2 size={16} />
              SOFTWARE ENGINEER
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight"
          >
            Shah{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              Zeb.
            </span>
          </motion.h1>

          {/* Profession */}
          <motion.h2
            variants={itemVariants}
            className="mt-5 text-3xl md:text-5xl font-extrabold tracking-tight min-h-[60px]"
          >
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              {displayText}
            </span>
            <span className="text-cyan-300 animate-pulse">|</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
           className="text-gray-400 leading-7 md:leading-8  md:mt-7 max-w-xl text-sm sm:text-base md:text-lg px-1 sm:px-0"
          >
            I design and develop modern, responsive and
            scalable web applications. Passionate about
            building beautiful user interfaces and powerful
            backend systems.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
           className="flex flex-row flex-nowrap gap-2 sm:gap-4 mt-9 w-full"
          >
            <a
              href="#projects"
             className="flex flex-1 min-w-0 justify-center items-center gap-1.5 sm:gap-3 px-2 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-base whitespace-nowrap rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-600/20 font-semibold"
            >
              View Projects
              <ArrowRight size={19} />
            </a>

            <a
  href="/Shah-Zeb-CV.pdf"
  download="Shah-Zeb-CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
 className="flex flex-1 min-w-0 justify-center items-center gap-1.5 sm:gap-3 px-2 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-base whitespace-nowrap rounded-xl border border-cyan-400/30 hover:border-purple-400 hover:bg-purple-500/10 hover:scale-105 transition-all duration-300 font-semibold"
>
  <Download size={19} />
  Download CV
</a>
          </motion.div>

          {/* EXPERIENCE STATS - DIRECTLY VISIBLE */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-5 mt-12 max-w-xl border-t border-white/10 pt-7"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group"
              >
                <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-110 origin-left">
                  {stat.number}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-6 mt-9"
          >
            <a
              href="https://github.com/ShahzebMalik389"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-cyan-300 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-cyan-300 transition"
            >
              LinkedIn
            </a>

            <div className="h-6 w-px bg-white/20" />

            <span className="text-gray-500 text-sm">
              Based in Pakistan
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE - UNCHANGED */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[330px] h-[430px] md:w-[430px] md:h-[530px] bg-purple-600/20 blur-[100px] rounded-full" />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-[290px] h-[400px] md:w-[390px] md:h-[510px]"
          >
            <div className="absolute inset-0 rounded-[190px_190px_35px_35px] bg-gradient-to-b from-purple-400 via-purple-600 to-cyan-500 p-[2px] shadow-[0_0_70px_rgba(34,211,238,0.18)]">
              <div className="relative w-full h-full overflow-hidden rounded-[188px_188px_33px_33px] bg-[#111]">
                <Image
                  src="/images/Shahzeb.webp"
                  alt="Shah Zeb"
                  fill
                  priority
                  sizes="(max-width: 768px) 290px, 390px"
                  className="object-cover object-top"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* Full Stack Floating Box */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-6 -left-2 md:left-0 bg-[#17151f]/90 backdrop-blur-xl border border-cyan-400/40 rounded-2xl p-4 shadow-[0_0_25px_rgba(34,211,238,0.10)]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 to-cyan-400/20 text-cyan-300">
                <Code2 size={25} />
              </div>

              <div>
                <p className="font-bold text-sm">Full Stack</p>
                <p className="text-gray-400 text-xs">Developer</p>
              </div>
            </div>
          </motion.div>

          {/* Software Engineer Floating Box */}
          <div className="absolute -top-5 right-0 md:top-24 md:right-0 z-20 border border-cyan-400/40 bg-[#17151f]/90 backdrop-blur-xl rounded-xl px-3 md:px-4 py-3 shadow-[0_0_25px_rgba(34,211,238,0.10)]">
            <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent text-sm font-semibold">
              ✦ Software Engineer
            </span>
          </div>
        </motion.div>
      </div>

      <Hero3D />
    </section>
  );
}
