import { ArrowRight, Briefcase, Code, Cpu, Palette } from "lucide-react";
import { useEffect, useState } from "react";

const roles = [
  { name: "Web Developer", icon: Code },
  { name: "Java Developer", icon: Cpu },
  { name: "UI/UX Designer", icon: Palette },
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setCurrentRole((prev) => (prev + 1) % roles.length);
        setAnimate(true);
      }, 300);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const RoleIcon = roles[currentRole].icon;

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center text-center px-4 overflow-hidden">

      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-3xl">

        {/* Badge (ICON ADDED) */}
        <span className="inline-flex items-center gap-2 mb-6 px-4 py-1 text-sm rounded-full 
          bg-blue-500/10 text-blue-300 border border-blue-500/30">
          <Briefcase size={14} className="text-blue-400" />
           Open to Internships & Full-Time Roles
        </span>

        {/* Name */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Manish Shriwas
          </span>
        </h1>

        {/* Animated Role (ICON ADDED) */}
        <div className="mt-6 h-10 flex justify-center items-center gap-2 overflow-hidden">
          <RoleIcon className="text-blue-400" size={22} />
          <p
            className={`
              text-xl md:text-2xl font-semibold
              bg-gradient-to-r from-blue-400 to-purple-500
              bg-clip-text text-transparent
              transition-all duration-300
              ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
            `}
          >
            {roles[currentRole].name}
          </p>
        </div>

        {/* Description */}
        <p className="mt-6 text-gray-300 max-w-xl mx-auto text-lg leading-relaxed">
          B.Tech CSE Final Year Student focused on building scalable applications
          using <span className="text-white font-medium">Java</span>,{" "}
          <span className="text-white font-medium">Spring Boot</span>,{" "}
          <span className="text-white font-medium">React</span>, and clean{" "}
          <span className="text-white font-medium">UI/UX</span> principles.
        </p>

        {/* CTA Button (unchanged, already has icon) */}
        <div className="mt-10 flex justify-center">
          <a
            href="#projects"
            className="
              group inline-flex items-center gap-2
              px-8 py-3 rounded-xl font-semibold
              text-white
              bg-gradient-to-r from-blue-500 to-purple-600
              shadow-lg transition
              hover:opacity-90
            "
          >
            See my Work
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
