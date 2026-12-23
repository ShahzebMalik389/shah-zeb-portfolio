
"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Jamal Store",
    category: "Full Stack E-Commerce",
    description:
      "A modern fashion e-commerce website with authentication, shopping cart, wishlist and order management.",
    image: "/images/jamal-store.png",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    live: "https://jamal-store-nine.vercel.app/",
    github: "https://github.com/ShahzebMalik389/jamal-store",
  },
  {
    title: "TimeTable Generator",
    category: "Frontend Development",
    description:
      "A smart timetable generator to organize classes, teachers and schedules with a clean dashboard.",
    image: "/images/timetable.png",
    tech: ["Next.js","TypeScript", "Tailwind CSS", "JavaScript","MongoDb"],
    live: "https://time-table-gen11-3ueqe1e7w-shahzebmalik389s-projects.vercel.app/",
    github: "https://github.com/ShahzebMalik389/TimeTableGen11",
  },
  {
    title: "MELCA – Modern Academy Management Website",
    category: "Full-Stack Academy Project",
    description:
      "Responsive academy website featuring course details, staff mem with Next.js and Tailwind CSS. ",
    image: "/images/academy.png",
    tech: ["Next.js","TypeScript","TailwindCss","MongoDb"],
    live: "https://academyproject-six.vercel.app/",
    github: "https://github.com/ShahzebMalik389/academyProject",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#08080d] text-white px-6 py-28"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-cyan-300 text-sm tracking-[4px] font-semibold">
            MY WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl leading-7">
            Some of the projects I have built using modern
            web technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -9 }}
              className="group rounded-2xl overflow-hidden border border-white/10 bg-[#111118] hover:border-purple-400/50 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-[#191925]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#111118] to-transparent opacity-70" />

                <span className="absolute bottom-4 left-5 text-xs text-cyan-300 font-semibold tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={21}
                    className="text-purple-400 group-hover:text-cyan-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-7">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-sm font-semibold hover:opacity-90 transition"
                  >
                    Live Demo <ExternalLink size={15} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center px-4 rounded-lg border border-white/15 hover:border-cyan-400 hover:text-cyan-300 transition"
                  >
                   <img
    src="https://cdn.simpleicons.org/github/FFFFFF"
    alt="GitHub"
    width={20}
    height={20}
    className="w-5 h-5"
  />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
