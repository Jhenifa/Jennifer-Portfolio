
import { motion } from "framer-motion";

function AboutMe() {
  return (
    <section
      id="about"
      className="bg-[#0a0a0a] px-6 py-28 text-white lg:px-10 lg:py-25"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-4"
        >
          <span className="text-sm uppercase tracking-[0.25em] text-lime-400">
            01 / About Me
          </span>
          <span className="h-px w-20 bg-white/10" />
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div>
              <p className="text-7xl font-bold tracking-tight text-white/10 sm:text-8xl lg:text-9xl">
                01
              </p>

              <p className="mt-6 text-sm uppercase tracking-[0.2em] text-lime-400">
                A little about me
              </p>

              <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                Jennifer Nnenna Ezeugwu
              </h3>

              <p className="mt-2 text-base text-gray-500">
                Frontend Developer
              </p>
            </div>

            <div className="mt-10 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              <span className="text-xs uppercase tracking-wider text-gray-500">
                Open to opportunities
              </span>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Building with{" "}
              <span className="text-lime-400">purpose</span>, learning
              continuously.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-gray-400">
              <p>
                I am a Frontend Developer with two years of experience
                building responsive web applications and creating
                user-friendly digital experiences.
              </p>

              <p>
                My journey into frontend development started with curiosity.
                I studied Agricultural Extension at the University of
                Nigeria, Nsukka, where I had the opportunity to watch a
                friend venture into technology. Seeing their involvement
                sparked a question in me:{" "}
                <span className="font-medium text-white">
                  What exactly is this tech all about?
                </span>{" "}
                That curiosity led me to explore different areas of
                technology, and along the way, I discovered frontend
                development. I became fascinated by the idea of turning
                designs and ideas into interactive experiences that people
                can see and use, and I knew I wanted to pursue it.
              </p>

              <p>
                What started as curiosity gradually became a deliberate
                career path. I took my first structured step through the
                Women Techsters Fellowship, where I spent a year learning
                the fundamentals of frontend development, building my
                technical foundation, and developing the discipline to
                keep learning. Determined to deepen my knowledge, I went
                on to earn a Diploma in Frontend Engineering from AltSchool
                Africa, where I further developed my skills through
                practical learning and project-based experience.
              </p>

              <p>
                Since then, my journey has been one of continuous learning,
                experimentation, and growth. I've worked on projects that
                have challenged me to think critically, solve problems,
                build responsive interfaces, and collaborate with others.
                I enjoy exploring new technologies, improving my approach
                to development, and finding better ways to turn ideas into
                functional digital products.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
