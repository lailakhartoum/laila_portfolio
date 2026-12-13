
import { useState } from "react";

const projects = [
  {
    title: "Taghazout Market",
    category: "E-commerce Website",
    description:
      "A web platform dedicated to showcasing and selling local products from the Taghazout region.",
    technologies: ["ReactJS", "Tailwind CSS", "Laravel", "MySQL"],
    images: [
      "/images/projects/taghazout/screen1.png",
      "/images/projects/taghazout/screen2.png",
      "/images/projects/taghazout/screen33.png",
    ],
  },
  {
    title: "Beauty Secret",
    category: "E-commerce Website",
    description:
      "A beauty e-commerce website developed with WordPress, designed to showcase beauty products and provide users with a smooth and user-friendly online shopping experience.",
    technologies: ["WordPress", "E-commerce", "Web Design"],
    images: [
      "/images/projects/Beauty_secret/screen1.png",
      "/images/projects/Beauty_secret/screen2.png",
      "/images/projects/Beauty_secret/screen3.png",
    ],
  },
  {
    title: "Bags App",
    category: "UI/UX Design — Mobile Application",
    description:
      "Design of a mobile shopping application dedicated to bags, created using Figma. Focused on user interface and visual experience.",
    technologies: ["Figma", "UI Design", "Mobile Design"],
    images: [
      "/images/projects/Lamsaty/screen111.png",
      "/images/projects/Lamsaty/screen22.png",
   
    ],
  },
];

function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      className="min-h-screen px-6 pb-20 pt-32 md:px-16"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-16 text-center">
          <p className="mb-4 font-semibold tracking-widest text-purple-400">
            MY WORK
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            My <span className="text-purple-500">Projects</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Here are some of the projects I have worked on during my
            academic journey.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <article key={project.title}>

              {/* Project Information */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold md:text-4xl">
                  {project.title}
                </h2>

                <p className="mt-4 max-w-3xl leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Screenshots */}
              <div className="grid gap-6 md:grid-cols-3">
                {project.images.map((image, imageIndex) => (
                  <div
                    key={image}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] shadow-lg transition duration-300 hover:-translate-y-2 hover:border-purple-500"
                  >
                    <div
                      onClick={() => setSelectedImage(image)}
                      className="cursor-zoom-in"
                    >
                      <img
                        src={image}
                        alt={`${project.title} screenshot ${imageIndex + 1}`}
                        className="h-72 w-full object-contain transition duration-300 group-hover:scale-105 md:h-80"
                      />
                    </div>
                  </div>
                ))}
              </div>

            </article>
          ))}
        </div>
      </div>

      {/* Image Zoom */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/95 p-4"
        >
          <img
            src={selectedImage}
            alt="Zoomed screenshot"
            className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain"
          />
        </div>
      )}

    </section>
  );
}

export default Projects;
