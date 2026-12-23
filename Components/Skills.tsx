
"use client";

import { motion } from "framer-motion";

const skills = [
  {
    name: "HTML",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    logo: "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
  name: "Node.js",
  logo: "https://cdn.simpleicons.org/nodedotjs/339933",
},
  {
    name: "Express.js",
    logo: "https://cdn.simpleicons.org/express/FFFFFF",
  },
  {
    name: "MongoDB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#08080d] text-white px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-cyan-300 text-sm tracking-[4px] font-semibold">
            MY TECH STACK
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Technologies I{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Use.
            </span>
          </h2>
        </motion.div>

        <div  className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -7, scale: 1.06 }}
              className="group flex items-center gap-2 px-2 sm:px-4 py-3 sm:py-4 w-full min-w-0 rounded-xl border border-white/10 bg-[#111118] hover:border-purple-400/60 hover:bg-[#171522] transition-all duration-300 cursor-pointer"
            >
              <div className="w-9 h-9 flex items-center justify-center">
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center"
                />
              </div>

              <span className="text-sm font-semibold text-gray-300 group-hover:text-cyan-300 transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
