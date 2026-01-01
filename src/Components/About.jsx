import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  Code,
  Server,
  Database,
  Cpu,
} from "lucide-react";

const About = () => {
  const aboutRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.3 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative py-28 overflow-hidden bg-black"
    >
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2
          className={`
            text-4xl font-extrabold mb-14 text-center text-white
            transition-all duration-700
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
        >
          About{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        {/* Glass Card */}
        <div
          className={`
            bg-gray-900/60 backdrop-blur-md
            border border-white/10 rounded-2xl
            p-10 md:p-12 max-w-4xl mx-auto
            transition-all duration-700 ease-out
            hover:shadow-xl hover:shadow-blue-500/20
            ${
              visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-20"
            }
          `}
        >
          {/* Intro */}
          <p className="text-gray-300 leading-relaxed text-lg flex gap-3">
            <GraduationCap className="text-blue-400 shrink-0" />
            I’m a{" "}
            <span className="text-white font-semibold">
              B.Tech final year Computer Science student
            </span>{" "}
            passionate about backend development, system design, and building
            scalable web applications.
          </p>

          {/* Tech paragraph */}
          <p className="mt-5 text-gray-300 leading-relaxed flex gap-3">
            <Code className="text-purple-400 shrink-0" />
            I have hands-on experience with{" "}
            <span className="text-blue-400 font-medium">
              Java, Spring Boot, React, REST APIs, and MySQL
            </span>
            . I enjoy designing clean APIs and solving complex problems.
          </p>

          {/* Highlights with Icons */}
          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10">
              <Server className="text-blue-400" />
              <span className="text-gray-200">Backend Development</span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10">
              <Code className="text-purple-400" />
              <span className="text-gray-200">Java Full Stack</span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10">
              <Database className="text-blue-400" />
              <span className="text-gray-200">REST API Design</span>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-800/80 border border-white/10">
              <Cpu className="text-purple-400" />
              <span className="text-gray-200">DSA & Problem Solving</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
