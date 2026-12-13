
const experiences = [
  {
    company: "INTICSOLUTIONS",
    position: "Final Year Internship",
    type: "Internship",
    date: "17 April 2023 — 07 June 2023",
    description:
      "Participated in a final-year internship focused on web development and the implementation of a digital project. Collaborated with a team to develop an e-commerce platform called Taghazout Market.",
    skills: ["Web Development", "ReactJS", "Tailwind CSS", "Teamwork"],
    number: "01",
  },
  {
    company: "SMART SOLUCE",
    position: "Observation Internship",
    type: "Internship",
    date: "13 July 2022 — 13 August 2022",
    description:
      "Discovered the professional environment and gained an introduction to web development, WordPress and digital content creation.",
    skills: ["WordPress", "Web Development", "Digital Tools"],
    number: "02",
  },
];

function Experience() {
  return (
    <section className="min-h-screen px-6 pb-20 pt-32 md:px-16" style={{ fontFamily: '"Time new roman", Times, serif' }} >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-20 text-center">
          <p className="mb-4 font-semibold tracking-[5px] text-purple-400">
            MY JOURNEY
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Professional <span className="text-purple-500">Experience</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            My internships and professional experiences that helped me
            develop my technical and personal skills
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

              {/* Timeline number */}
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-purple-500 bg-[#111111] text-sm font-bold text-purple-400 md:left-3 md:h-12 md:w-12">
                {experience.number}
              </div>

              {/* Experience Card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-purple-500/60 hover:bg-white/[0.05] md:p-9">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="rounded-full bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-400">
                    {experience.type}
                  </span>

                  <span className="text-sm text-gray-400">
                    {experience.date}
                  </span>
                </div>

                <h2 className="text-2xl font-bold md:text-3xl">
                  {experience.company}
                </h2>

                <h3 className="mt-2 text-lg font-medium text-purple-400">
                  {experience.position}
                </h3>

                <p className="mt-5 leading-8 text-gray-400">
                  {experience.description}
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
