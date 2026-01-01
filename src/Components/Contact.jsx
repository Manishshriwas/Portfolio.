import {
  Mail,
  Linkedin,
  Github,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden bg-black"
    >
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-500/25 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center animate-fadeUp">

        {/* Heading */}
        <h2 className="text-4xl font-extrabold mb-4 text-white">
          Let’s{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Connect
          </span>
        </h2>

        <p className="text-gray-300 max-w-xl mx-auto mb-12">
          I’m always open to discussing new opportunities, internships,
          full-time roles, or interesting tech projects.
        </p>

        {/* Contact Card */}
        <div
          className="
            bg-gray-900/60 backdrop-blur-md
            border border-white/10 rounded-2xl
            p-8 md:p-10
            shadow-xl hover:shadow-blue-500/20
            transition
          "
        >
          {/* Email */}
          <p className="flex justify-center items-center gap-3 text-lg text-gray-300 mb-8">
            <Mail className="text-blue-400" />
            <span className="text-white font-medium">Email:</span>
            <a
              href="mailto:manishshriwas@email.com"
              className="text-blue-400 hover:underline"
            >
              manishshriwas@email.com
            </a>
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-6 flex-wrap">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="
                group flex items-center gap-2
                px-6 py-3 rounded-xl font-semibold
                text-gray-200
                border border-white/20
                hover:bg-white/10 hover:-translate-y-1
                transition
              "
            >
              <Linkedin className="text-blue-400" size={18} />
              LinkedIn
              <ArrowUpRight
                size={16}
                className="opacity-0 group-hover:opacity-100 transition"
              />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="
                group flex items-center gap-2
                px-6 py-3 rounded-xl font-semibold
                text-white
                bg-gradient-to-r from-blue-500 to-purple-600
                hover:opacity-90 hover:-translate-y-1
                transition
              "
            >
              <Github size={18} />
              GitHub
              <ArrowUpRight
                size={16}
                className="opacity-0 group-hover:opacity-100 transition"
              />
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-10 text-gray-500 text-sm">
          © {new Date().getFullYear()} Manish Shriwas · Built with React & Tailwind CSS
        </p>

      </div>
    </section>
  );
};

export default Contact;
