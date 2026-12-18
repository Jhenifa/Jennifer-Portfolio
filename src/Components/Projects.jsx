import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const projects = [
  {
    title: "RUGAN",
    category: "Featured Project",
    description:
      "RUGAN is a non-governmental organisation dedicated to promoting the well-being, education, and empowerment of rural girls across Nigeria. I contributed to the development of its website as a Frontend Developer, where I worked on building key pages, including the Homepage, Partnership page, and Impact page, among other sections. My responsibilities involved translating designs into responsive and user-friendly interfaces, creating structured layouts, and ensuring a consistent experience across different screen sizes. Through this project, I gained practical experience in collaborative development while contributing to a digital platform that communicates the organisation's mission, initiatives, and impact.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/Hero.jpg",
    live: "http://rugan.org/",
    github: "https://github.com/Jhenifa/rugan.git",
    featured: true,
  },

  {
    title: "BigFarma",
    category: "Featured Project",
    description:
      "BigFarma is a digital agricultural marketplace developed as a collaborative final project at AltSchool Africa to connect farmers with consumers. I worked with a multidisciplinary team, contributing to the frontend development of the sign-up page, farmer and consumer dashboards, and marketplace. I also applied my Agricultural Extension background to provide insights into farmers' needs and help shape a solution that addresses real challenges in agricultural marketing.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/BigFarma-Image.png",
    live: "https://big-farma-frontend-omega.vercel.app/",
    github: "https://github.com/Jhenifa/BigFarma_Frontend.git",
    featured: true,
  },

  {
    title: "Todo Application",
    category: "Learning Project",
    description:
      "Built a To-do application as part of my frontend engineering learning journey at AltSchool Africa, using dummy JSON data to practise application functionality and user interactions. I later recreated the application using Vue.js and Next.js to explore how different frameworks and libraries approach building the same application.",
    technologies: [
      "JavaScript",
      "Vue",
      "Next.js",
      "CSS",
    ],
    image: "/Todo App.png",
    live: "https://todo-application-altschool-exam.vercel.app/",
    github: "https://github.com/Jhenifa/Todo-Application.git",
  },

  {
    title: "Weather App",
    category: "API Integration",
    description:
      "A weather application that consumes weather API data and presents current weather information through a simple and responsive interface.",
    technologies: [
      "JavaScript",
      "Node.js",
      "API",
      "CSS",
    ],
    image: "/weather image.png",
    live: "#",
  },

  {
    title: "Quiz App",
    category: "JavaScript Project",
    description:
      "An interactive quiz application built to practice JavaScript logic, DOM manipulation, user interactions, and dynamically updating content.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    image: "/quiz app.png",
    live: "#",
  },

  {
    title: "Photo-Gallery",
    category: "Web Application",
    description:
      "SPOT, is a photo gallery application designed to showcase images in an aesthetically pleasing and user-friendly interface, it has a modal effect and a feature where you can love your favorite images.",
    technologies: [
      "HTML",
      "JavaScript",
      "CSS",
    ],
    image: "/Spots-image.png",
    live: "https://altshcool.github.io/Circle-08-Spots-Website-Assignment/",
    github: "https://github.com/Jhenifa/Circle-08-Spots-Website-Assignment.git",
  },
];

function Projects() {
  return (
    <section
      id="projects"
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
            03 / Projects
          </p>

          <div className="mt-6 max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Projects I have{" "}
              <span className="text-lime-400">
                built.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-500">
              A collection of projects I have built while learning,
              experimenting, solving problems, and growing as a
              developer.
            </p>
          </div>
        </motion.div>

        {/* Featured Project */}
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group mt-16 overflow-hidden rounded-3xl border border-white/10 bg-[#111111]"
            >
              <div className="grid lg:grid-cols-[1.25fr_0.75fr]">

                {/* Image */}
                <div className="relative min-h-[350px] overflow-hidden bg-[#151515] lg:min-h-[520px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs backdrop-blur-md">
                    Featured
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-8 sm:p-10">

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-lime-400">
                      {project.category}
                    </p>

                    <h3 className="mt-4 text-4xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="mt-6 text-sm leading-7 text-gray-500">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 flex gap-6">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium transition hover:text-lime-400"
                    >
                      Live website
                      <ArrowUpRight size={17} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-lime-400"
                    >
                      <FaGithub size={17} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

        {/* Other projects */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">

          {projects
            .filter((project) => !project.featured)
            .map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition hover:border-white/20"
              >

                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-[#151515]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">

                  <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex items-center gap-5">

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-sm transition hover:text-lime-400"
                      >
                        Live
                        <ArrowUpRight size={15} />
                      </a>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-gray-400 transition hover:text-lime-400"
                    >
                      <FaGithub size={15} />
                      GitHub
                    </a>

                  </div>
                </div>
              </motion.article>
            ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;