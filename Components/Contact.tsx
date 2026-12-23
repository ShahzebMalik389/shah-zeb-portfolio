
"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Send,

} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#08080d] text-white px-6 py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-cyan-300 text-sm tracking-[4px] font-semibold">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Together.
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl leading-7">
            Have a project in mind or want to collaborate?
            Feel free to contact me. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold mb-7">
              Contact Information
            </h3>

            {[
              {
                icon: Mail,
                title: "Email",
                value: "jundkhan43@gmail.com",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+92 319 9171040",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "Peshawar, Pakistan",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 p-5 mb-4 rounded-xl border border-white/10 bg-[#111118] hover:border-purple-400/50 transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-purple-500/15 text-cyan-300">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>
                    <p className="text-gray-200 mt-1">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <div className="flex gap-4 mt-7">
              <a
                href="https://github.com/ShahzebMalik389"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl border border-white/10 hover:bg-purple-500/20 hover:text-cyan-300 transition"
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
          </motion.div>

          {/* Right Side Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
           onSubmit={async (e) => {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Message sent successfully!");
      form.reset();
    } else {
      alert(result.message || "Something went wrong.");
    }
  } catch {
    alert("Unable to send message. Please try again.");
  }
}}
       className="rounded-2xl border border-white/10 bg-[#111118] p-7 md:p-9 space-y-5"
          >
            <div>
              <label className="text-sm text-gray-300">
                Your Name
              </label>
              <input
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                className="w-full mt-2 p-4 rounded-xl bg-[#08080d] border border-white/10 outline-none focus:border-purple-400 transition text-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">
                Your Email
              </label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full mt-2 p-4 rounded-xl bg-[#08080d] border border-white/10 outline-none focus:border-cyan-400 transition text-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">
                Your Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Write your message..."
                required
                className="w-full mt-2 p-4 rounded-xl bg-[#08080d] border border-white/10 outline-none focus:border-purple-400 transition text-white resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold hover:scale-[1.02] transition-transform"
            >
              Send Message
              <Send size={18} />
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
