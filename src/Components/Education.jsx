
import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarDays,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

const education = [
  {
    institution: "AltSchool Africa",
    degree: "Diploma in Frontend Engineering",
    department: "School of Engineering",
    year: "2025",
    description:
      "Completed a professional diploma focused on frontend engineering, developing practical skills in building responsive and interactive web applications.",
    icon: BookOpen,
  },
  {
    institution: "Women Techsters Fellowship(Tech4Dev)",
    degree: "Frontend Development",
    achievement: "Magnum Cum Laude",
    year: 2024,
    type: "Certification of Participation",
    description:
      "Completed a year-long fellowship program focused on frontend development, gaining hands-on experience in building web applications and enhancing technical skills.",
    icon: GraduationCap,
    },
  {
    institution: "University of Nigeria, Nsukka",
    degree: "Bachelor of Agriculture",
    department: "Agricultural Extension",
    year: "2023",
    achievement: "Second Class Honours (Upper Division)",
    description:
      "Built a foundation in agricultural science, crop production, agricultural research, extension services, and sustainable agricultural practices.",
    icon: GraduationCap,
  },
];

function Education() {
  return (
    <section
      id="education"
      className="bg-[#0a0a0a] px-6 py-24 text-white lg:px-10 lg:py-25"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-lime-400">
            04 / Education
          </p>

          <div className="mt-6 max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Learning has shaped{" "}
              <span className="text-lime-400">
                my journey.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-500">
              My educational background reflects my transition from agricultural studies to frontend development, showcasing my adaptability, commitment to learning, and interest in developing
              knowledge across different fields.
            </p>
          </div>
        </motion.div>

        {/* Education Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-2">

          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.institution}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:border-lime-400/40 sm:p-8"
              >

                {/* Card Header */}
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-lime-400 transition group-hover:border-lime-400/30">
                    <Icon size={23} />
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400">
                    <CalendarDays size={14} className="text-lime-400" />
                    {item.year}
                  </div>
                </div>

                {/* Qualification */}
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
                    {item.department}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold leading-snug">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {item.institution}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-6 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                {/* Achievement */}
                {item.achievement && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-gray-500">
                      Academic Achievement
                    </p>

                    <p className="mt-2 text-sm font-medium text-lime-400">
                      {item.achievement}
                    </p>
                  </div>
                )}

                {/* Bottom Label */}
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 mt-7">
                  <span className="text-xs text-gray-500">
                    {item.year === "2025"
                      ? "Professional Diploma"
                      : "Undergraduate Degree"}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-gray-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-400"
                  />
                </div>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Education;
