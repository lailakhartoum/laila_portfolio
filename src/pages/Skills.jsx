
import { useTranslation } from "react-i18next";

function Skills() {
  const { t } = useTranslation();

  const categories = [
    {
      title: t("skills.programming"),
      skills: ["C", "C++", "Java", "Python", "JavaScript"],
    },
    {
      title: t("skills.web"),
      skills: ["HTML", "CSS", "PHP", "Laravel", "ReactJS", "Tailwind CSS"],
    },
    {
      title: t("skills.mobile"),
      skills: ["Android", "Kotlin", "Android Studio"],
    },
    {
      title: t("skills.databases"),
      skills: ["SQL", "MySQL", "SQL Server", "Oracle"],
    },
    {
      title: t("skills.dataAI"),
      skills: [
        "Data Analytics",
        "Artificial Intelligence",
        "Data Processing",
      ],
    },
    {
      title: t("skills.design"),
      skills: [
        "Figma",
        "UI Design",
        "UX Design",
        "Prototyping",
        "Digital Design",
        "Drawing",
        "Creativity",
      ],
    },
    {
      title: t("skills.personal"),
      skills: [
        "Teamwork",
        "Group Collaboration",
        "Communication",
        "Problem Solving",
        "Adaptability",
        "Time Management",
        "Organization",
        "Self-Learning",
        "Perseverance",
        "Attention to Detail",
      ],
    },
  ];

  return (
    <section
      className="min-h-screen px-6 py-28 md:px-16"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <div className="mx-auto max-w-6xl">

        <p className="mb-4 text-center font-semibold tracking-widest text-purple-400">
          {t("skills.subtitle")}
        </p>

        <h2 className="mb-16 text-center text-4xl font-bold md:text-5xl">
          {t("skills.heading")}{" "}
          <span className="text-purple-500">
            {t("skills.title")}
          </span>
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-purple-500/50"
            >
              <h3 className="mb-6 text-2xl font-semibold text-purple-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-purple-500/30 px-4 py-2 text-gray-300 transition hover:border-purple-500 hover:bg-purple-500/10 hover:text-purple-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
