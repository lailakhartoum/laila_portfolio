
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();

  const languages = t("about.languages", {
    returnObjects: true,
  });

  return (
    <section
      className="flex min-h-screen items-center px-6 py-28 md:px-16"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

        {/* Personal Information */}
        <div>
          <p className="mb-4 font-semibold tracking-widest text-purple-400">
            {t("about.subtitle")}
          </p>

          <h2
            className="text-5xl font-extrabold tracking-tight md:text-7xl"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            Laila Khartoum
          </h2>

          <h3 className="mt-5 text-2xl font-semibold text-purple-400 md:text-3xl">
            {t("about.role")}
          </h3>

          {/* Social Links */}
          <div className="mt-6 mb-8 flex flex-wrap items-center gap-3">

            {/* GitHub */}
            <a
              href="https://github.com/lailakhartoum"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-400"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.52.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"/>
              </svg>
              GitHub
            </a>

            {/* Email */}
            <a
              href="mailto:lailakartoum@gmail.com"
              className="flex items-center gap-2 rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-400"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
              </svg>
              Email
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/laila-khartoum-9a92492a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-400"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.7V9.4h2.6ZM7 8.2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4.2c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18h-2.6V9.4h2.5v1.2h.1a2.8 2.8 0 0 1 2.5-1.4c2.7 0 3.2 1.8 3.2 4.1Z"/>
              </svg>
              LinkedIn
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/laila_khartoum?dmpr=MXI0emtnaWRnaDduMQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-500 hover:text-purple-400"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>

          </div>

          {/* Description */}
          <p className="mb-5 leading-8 text-gray-400">
            {t("about.paragraph1")}
          </p>

          <p className="leading-8 text-gray-400">
            {t("about.paragraph2")}
          </p>
        </div>

        {/* Profile Image and Languages */}
        <div className="sticky top-28 flex flex-col items-center self-start">
          <div className="flex flex-col items-center">

            <img
              src="/images/profile/profile11.png"
              alt="Laila Khartoum"
              className="h-[350px] w-[350px] rounded-full border-4 border-[#111111] object-cover"
            />

            <p className="mt-5 text-lg font-semibold text-gray-400">
              {t("about.location")}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {languages.map((language) => (
                <span
                  key={language}
                  className="rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm text-purple-300"
                >
                  {language}
                </span>
              ))}
            </div>

          </div>
        </div>

        {/* Education */}
        <div className="mt-10">
          <h4 className="mb-6 text-4xl font-bold text-white">
            {t("about.studies")}
            <span className="text-purple-500"></span>
          </h4>

          <div className="space-y-6 border-l-2 border-purple-500/40 pl-6">

            {/* Licence */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-purple-500"></div>

              <p className="text-sm font-semibold text-purple-400">
                2024 – 2025
              </p>

              <h5 className="mt-1 text-lg font-semibold text-white">
                {t("about.licence")}
              </h5>

              <p className="mt-1 text-sm text-gray-400">
                {t("about.faculty")}
              </p>
            </div>

            {/* DUT */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-purple-500"></div>

              <p className="text-sm font-semibold text-purple-400">
                2021 – 2023
              </p>

              <h5 className="mt-1 text-lg font-semibold text-white">
                {t("about.dut")}
              </h5>

              <p className="mt-1 text-sm text-gray-400">
                {t("about.computerEngineering")}
              </p>
            </div>

            {/* Baccalaureate */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-purple-500"></div>

              <p className="text-sm font-semibold text-purple-400">
                2021
              </p>

              <h5 className="mt-1 text-lg font-semibold text-white">
                {t("about.bac")}
              </h5>

              <p className="mt-1 text-sm text-gray-400">
                {t("about.school")}
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
