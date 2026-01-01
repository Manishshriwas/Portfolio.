import {
  FolderKanban,
  ExternalLink,
  Github,
  Code,
  Database,
  Server,
} from "lucide-react";

const projects = [
  {
    title: "IPO Management System",
    desc: "A full-stack Java Spring Boot + React application for managing IPO listings, company details, and investor information.",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
  },
  {
    title: "Nifty 50 Stock Dashboard",
    desc: "Real-time stock market dashboard showing Nifty 50 company data, prices, returns, and visual indicators.",
    tech: ["React", "API Integration", "Tailwind CSS"],
  },
];

const techIconMap = {
  Java: Code,
  "Spring Boot": Server,
  React: Code,
  MySQL: Database,
  "API Integration": Server,
  "Tailwind CSS": Code,
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-28 overflow-hidden bg-black"
    >
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-4xl font-extrabold mb-14 text-center text-white">
          Featured{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        {/* Slider Wrapper */}
        <div className="overflow-hidden">
          <div className="flex gap-8 w-max animate-scroll">

            {/* Duplicate projects for seamless loop */}
            {[...projects, ...projects].map((p, index) => (
              <div
                key={index}
                className="
                  min-w-[320px] md:min-w-[420px]
                  group bg-gray-900/70 backdrop-blur-md
                  border border-white/10 rounded-2xl p-8
                  hover:border-blue-500
                  hover:shadow-xl hover:shadow-blue-500/30
                  transition
                "
              >
                {/* Title */}
                <h3 className="flex items-center gap-2 text-2xl font-semibold mb-3 text-white group-hover:text-blue-400 transition">
                  <FolderKanban size={20} className="text-blue-400" />
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {p.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {p.tech.map((t) => {
                    const Icon = techIconMap[t] || Code;
                    return (
                      <span
                        key={t}
                        className="
                          flex items-center gap-2
                          px-3 py-1 text-sm rounded-full
                          text-gray-200
                          bg-gray-800/80 border border-white/10
                        "
                      >
                        <Icon size={14} className="text-blue-400" />
                        {t}
                      </span>
                    );
                  })}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-8">
                  <button
                    className="
                      flex items-center gap-2
                      px-5 py-2 text-sm rounded-lg
                      text-white
                      bg-gradient-to-r from-blue-500 to-purple-600
                      hover:opacity-90 transition
                    "
                  >
                    <ExternalLink size={16} />
                    View Project
                  </button>

                  <button
                    className="
                      flex items-center gap-2
                      px-5 py-2 text-sm rounded-lg
                      text-gray-200
                      border border-white/30
                      hover:bg-white/10 transition
                    "
                  >
                    <Github size={16} />
                    GitHub
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
