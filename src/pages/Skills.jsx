
function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Java","Python", "JavaScript"],
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "PHP", "Laravel", "ReactJS", "Tailwind CSS"],
    },
      {
      title: "Mobile Development",
      skills: ["Android", "Kotlin", "Android Studio"],
    },
    {
      title: "Databases",
      skills: ["SQL", "MySQL", "SQL Server", "Oracle"],
    },
    {
      title: "Data Analytics & AI",
      skills: ["Data Analytics", "Artificial Intelligence", "Data Processing"],
    },
    {
      title: "UI/UX Design & Creativity",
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
      title: "Personal Skills",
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
    <section className="min-h-screen px-6 py-28 md:px-16" style={{ fontFamily: '"Time new roman", Times, serif' }}>
      <div className="mx-auto max-w-6xl">

        <p className="mb-4 text-center font-semibold tracking-widest text-purple-400">
          WHAT I CAN DO
        </p>

        <h2 className="mb-16 text-center text-4xl font-bold md:text-5xl">
          My <span className="text-purple-500">Skills</span>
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
