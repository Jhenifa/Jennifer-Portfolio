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
          >
            <p className="text-7xl font-bold tracking-tight text-white/10 sm:text-8xl lg:text-9xl">
              01
            </p>

            <p className="mt-6 max-w-sm text-lg leading-8 text-gray-400">
              Frontend developer, girl child advocate, and lifelong
              learner passionate about creating meaningful impact.
            </p>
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
              continuously, and using my voice to create impact.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-gray-400">
              <p>
                I am a frontend developer passionate about building
                responsive, accessible, and user-focused digital
                experiences. I enjoy turning ideas into functional
                products and solving problems through technology.
              </p>

              <p>
                Beyond technology, I am a strong advocate for the
                girl child. I believe every girl deserves access to
                quality education, the confidence to express herself,
                and the opportunity to reach her full potential.
              </p>

              <p>
                I have used my voice to educate and encourage young
                girls on the importance of education, self-development,
                and believing in their abilities. This passion for
                empowerment also connects deeply with my work on
                projects such as RUGAN.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;