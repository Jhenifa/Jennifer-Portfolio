import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite",
      "NPM",
    ],
  },
];

const learning = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#0a0a0a] px-6 py-24 text-white lg:px-10 lg:py-25"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-lime-400">
            02 / Skills
          </p>

          <div className="mt-6 max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Technologies I use to{" "}
              <span className="text-lime-400">
                build.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-500">
              A growing set of tools and technologies I use to
              create responsive, functional, and user-focused
              applications.
            </p>
          </div>
        </motion.div>

        {/* Skills */}
        <div className="mt-16 grid gap-5 md:grid-cols-2">

          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
            >
              <h3 className="text-lg font-medium">
                {group.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400 transition hover:border-lime-400/40 hover:text-lime-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>

        {/* Currently learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 rounded-2xl border border-lime-400/20 bg-lime-400/[0.03] p-7"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-lime-400">
                Currently Learning
              </p>

              <h3 className="mt-2 text-lg font-medium">
                Backend Development
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Expanding my knowledge beyond the frontend and
                learning how to build server-side applications,
                APIs, and work with databases.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {learning.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-lime-400/20 px-4 py-2 text-sm text-lime-400"
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;