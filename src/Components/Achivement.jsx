import { useEffect, useRef, useState } from "react";
import {
  Trophy,
  Award,
  Code2,
  Star,
} from "lucide-react";

const achievements = [
  {
    title: "Top Performer in Internship",
    desc: "Recognized for strong backend development and API design during my Java Full Stack internship.",
    icon: Trophy,
  },
  {
    title: "Built Multiple Full-Stack Projects",
    desc: "Developed real-world applications using Java, Spring Boot, React, and MySQL.",
    icon: Code2,
  },
  {
    title: "Strong DSA & Problem Solving",
    desc: "Solved multiple Data Structures & Algorithms problems across arrays, trees, recursion, and binary search.",
    icon: Star,
  },
  {
    title: "Academic Excellence",
    desc: "Consistent academic performance in B.Tech (Computer Science & Engineering).",
    icon: Award,
  },
];

const Achievements = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={ref}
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
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
        >
          My{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Achievements
          </span>
        </h2>

        {/* Achievements Grid */}
        <div className="grid sm:grid-cols-2 gap-8">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{ transitionDelay: `${index * 120}ms` }}
                className={`
                  bg-gray-900/60 backdrop-blur-md
                  border border-white/10 rounded-2xl p-8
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Icon className="text-blue-400" size={22} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
