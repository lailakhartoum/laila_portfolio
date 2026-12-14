
import { useTranslation } from "react-i18next";

const experiences = [
  {
    company: "INTICSOLUTIONS",
    number: "01",
    skills: ["ReactJS", "Tailwind CSS", "Teamwork"],
    translationKey: "inticsolutions",
    date: "17 April 2023 — 07 June 2023",
  },
  {
    company: "SMART SOLUCE",
    number: "02",
    skills: ["WordPress", "Web Development", "Digital Tools"],
    translationKey: "smartSoluce",
    date: "13 July 2022 — 13 August 2022",
  },
];

function Experience() {
  const { t } = useTranslation();

  return (
    <section
      className="min-h-screen px-6 pb-20 pt-32 md:px-16"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-20 text-center">
          <p className="mb-4 font-semibold tracking-[5px] text-purple-400">
            {t("experience.subtitle")}
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            {t("experience.heading")}{" "}
            <span className="text-purple-500">
              {t("experience.title")}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            {t("experience.description")}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-12">

          {/* Vertical line */}
          <div className="absolute bottom-10 left-5 top-10 w-px bg-purple-500/40 md:left-8"></div>

          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="relative pl-16 md:pl-24"
            >

              {/* Experience Card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-purple-500/60 hover:bg-white/[0.05] md:p-9">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="rounded-full bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-400">
                    {t("experience.type")}
                  </span>

                  <span className="text-sm text-gray-400">
                    {experience.date}
                  </span>
                </div>

                <h2 className="text-2xl font-bold md:text-3xl">
                  {experience.company}
                </h2>

                <h3 className="mt-2 text-lg font-medium text-purple-400">
                  {t(`experience.items.${experience.translationKey}.position`)}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {t(`experience.items.${experience.translationKey}.description`)}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
