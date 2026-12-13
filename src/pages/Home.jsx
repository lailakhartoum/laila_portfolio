
function Home() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-28 text-center">

      <p className="mb-4 text-lg font-medium text-purple-400">
        Hello, I'm
      </p>

      <h2 className="text-5xl font-extrabold tracking-tight md:text-7xl">
        Laila Khartoum
      </h2>

      <h3 className="mt-5 text-2xl font-semibold text-purple-400 md:text-3xl">
        Web Developer | Data & AI Enthusiast
      </h3>

      <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
        I create modern web experiences and explore data analysis
        and artificial intelligence to build useful digital solutions.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="/projects"
          className="rounded-full bg-purple-600 px-7 py-3 font-semibold transition hover:bg-purple-700"
        >
          View My Projects
        </a>

        <a
          href="/contact"
          className="rounded-full border border-purple-500 px-7 py-3 font-semibold text-purple-400 transition hover:bg-purple-500 hover:text-white"
        >
          Contact Me
        </a>
      </div>

    </section>
  );
}

export default Home;
