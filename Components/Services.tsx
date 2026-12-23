
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  Palette,
  Database,
  ShoppingBag,
  Layers3,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web Development",
    subtitle: "Modern Digital Experiences",
    description:
      "Building fast, modern and scalable websites that turn ideas into powerful digital experiences.",
    icon: Code2,
    tags: ["Next.js", "React.js"],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Interactive User Interfaces",
    description:
      "Creating beautiful, responsive and interactive interfaces with smooth animations and modern design.",
    icon: MonitorSmartphone,
    tags: ["React.js", "TypeScript"],
  },
  {
    number: "03",
    title: "UI / UX Design",
    subtitle: "Design That Connects",
    description:
      "Designing clean, attractive and user-friendly experiences that make every interaction meaningful.",
    icon: Palette,
    tags: ["UI Design", "UX Design"],
  },
  {
    number: "04",
    title: "Backend Development",
    subtitle: "Powerful Behind The Scenes",
    description:
      "Developing secure APIs, authentication systems and database solutions for reliable applications.",
    icon: Database,
    tags: ["Node.js", "MongoDB"],
  },
  {
    number: "05",
    title: "E-Commerce Development",
    subtitle: "Turn Visitors Into Customers",
    description:
      "Building complete online stores with product management, shopping carts and order functionality.",
    icon: ShoppingBag,
    tags: ["Store", "Dashboard"],
  },
  {
    number: "06",
    title: "Responsive Web Design",
    subtitle: "Perfect On Every Screen",
    description:
      "Making websites look stunning and work smoothly across mobile, tablet and desktop devices.",
    icon: Layers3,
    tags: ["Mobile First", "Responsive"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#08080d] text-white px-6 py-28"
    >
      {/* Background Effects */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-purple-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/20 bg-purple-500/10 text-cyan-300 text-xs font-semibold tracking-widest">
            <Sparkles size={14} />
            WHAT I CAN DO FOR YOU
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                My Creative{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                  Services.
                </span>
              </h2>

              <p className="text-gray-400 mt-5 max-w-xl leading-8">
                From beautiful interfaces to powerful web applications,
                I create digital solutions that make an impact.
              </p>
            </div>

            <div className="hidden md:block text-right">
              <p className="text-4xl font-bold text-white">06+</p>
              <p className="text-gray-500 text-sm mt-1">Services I Offer</p>
            </div>
          </div>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 45, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.025,
                  transition: { duration: 0.3 },
                }}
                className="group relative min-h-[340px] p-7 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#171522] via-[#111118] to-[#0c1019] hover:border-purple-400/50 transition-colors duration-500 overflow-hidden"
              >
                {/* Card Glow */}
                <div className="absolute -top-24 -right-24 w-52 h-52 bg-purple-500/10 blur-[75px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Top */}
                <div className="relative flex justify-between items-center">
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-400/10 border border-purple-400/20 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all duration-500">
                    <Icon
                      size={30}
                      className="text-cyan-300 group-hover:text-purple-300 transition-colors duration-300"
                    />
                  </div>

                  <span className="text-5xl font-black text-white/[0.04] group-hover:text-purple-400/20 transition-colors duration-500">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative mt-8">
                  <p className="text-cyan-300 text-xs font-semibold tracking-wider">
                    {service.subtitle}
                  </p>

                  <h3 className="text-2xl font-bold mt-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 mt-4">
                    {service.description}
                  </p>
                </div>

                {/* Bottom */}
                <div className="relative flex items-center justify-between mt-7 pt-5 border-t border-white/[0.07]">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-400/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="w-9 h-9 shrink-0 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-cyan-500 group-hover:text-white group-hover:border-transparent group-hover:rotate-45 transition-all duration-300">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      

      </div>
    </section>
  );
}
