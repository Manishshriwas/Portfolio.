import { useEffect, useRef, useState } from "react";
import {
  Code,
  Server,
  Database,
  GitBranch,
  Cpu,
  Paintbrush,
} from "lucide-react";

const skills = [
  { name: "Java", icon: Cpu },
  { name: "Spring Boot", icon: Server },
  { name: "React", icon: Code },
  { name: "Tailwind CSS", icon: Paintbrush },
  { name: "MySQL", icon: Database },
  { name: "REST APIs", icon: Server },
  { name: "Git", icon: GitBranch },
  { name: "DSA", icon: Cpu },
];

const Skills = () => {
  const skillsRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  return (
    <section
      id="skills"
      ref={skillsRef}
      className="relative py-28 overflow-hidden bg-black"
    >
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2
          className={`
            text-4xl font-extrabold mb-14 text-center
            transition-all duration-700 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
        >
          My{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Skills
          </span>
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`
                  bg-gray-900/60 backdrop-blur-md
                  border border-white/10 rounded-2xl
                  p-6 text-center
                  transition-all duration-700 ease-out
                  hover:-translate-y-2 hover:border-blue-500
                  hover:shadow-xl hover:shadow-blue-500/20
                  ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-16"
                  }
                `}
              >
                {/* Icon */}
                <div className="flex justify-center mb-3">
                  <Icon className="text-blue-400" size={24} />
                </div>

                {/* Skill Name */}
                <p className="text-lg font-semibold text-gray-200">
                  {skill.name}
                </p>

                {/* Accent Line */}
                <span
                  className="
                    block mx-auto mt-4 w-10 h-[2px]
                    bg-gradient-to-r from-blue-400 to-purple-500
                  "
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
