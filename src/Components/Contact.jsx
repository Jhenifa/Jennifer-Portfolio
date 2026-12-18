import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28 text-white lg:px-10 lg:py-25"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-lime-400">
            05 / Contact
          </p>

          <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
            Let's build something{" "}
            <span className="text-lime-400">
              meaningful.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-7 text-gray-500">
            I am always open to interesting opportunities, collaborations,
            and conversations about technology. If you have a project
            or opportunity in mind, I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="mt-16 grid gap-5 md:grid-cols-2">

          {/* Email */}
          <motion.a
            href="mailto:nnennaezeugwu20@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition hover:border-lime-400/30 hover:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between">
              <Mail
                size={22}
                strokeWidth={1.5}
                className="text-lime-400"
              />

              <ArrowUpRight
                size={20}
                className="text-gray-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-400"
              />
            </div>

            <p className="mt-12 text-xs uppercase tracking-[0.2em] text-gray-600">
              Email
            </p>

            <p className="mt-2 text-lg text-gray-300">
              nnennaezeugwu20@gmail.com
            </p>
          </motion.a>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
          >
            <MapPin
              size={22}
              strokeWidth={1.5}
              className="text-lime-400"
            />

            <p className="mt-12 text-xs uppercase tracking-[0.2em] text-gray-600">
              Location
            </p>

            <p className="mt-2 text-lg text-gray-300">
              Abuja, Nigeria
            </p>
          </motion.div>

        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="https://github.com/Jhenifa"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-gray-400 transition hover:border-lime-400/30 hover:text-lime-400"
          >
            <FaGithub size={17} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/jennifer-ezeugwu/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-gray-400 transition hover:border-lime-400/30 hover:text-lime-400"
          >
            <FaLinkedinIn size={17} />
            LinkedIn
          </a>
        </motion.div>

        {/* Footer */}
        <div className="mt-28 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Jennifer Nnenna Ezeugwu.
            All rights reserved.
          </p>

          <p className="text-xs text-gray-600">
            Designed & built with React.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;