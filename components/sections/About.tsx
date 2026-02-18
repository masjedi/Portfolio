export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 section-animate opacity-0 translate-y-10">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 font-mono text-sm rounded-full mb-4">
            // About Me
          </span>
          <h2
            id="about-title"
            className="text-3xl sm:text-5xl font-bold text-gray-100"
          >
            Who I <span className="gradient-text">Am</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className="section-animate opacity-0 translate-y-10"
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="flex items-center space-x-2 px-4 py-3 bg-dark-700/50 border-b border-gray-700/50">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-gray-500 text-sm font-mono ml-4">
                  masjedi@portfolio:~
                </span>
              </div>
              <div className="p-6 font-mono text-sm space-y-3">
                <div className="flex">
                  <span className="text-cyan-400 mr-2">$</span>
                  <span className="text-gray-300">cat about.txt</span>
                </div>
                <div className="pl-4 text-gray-400 leading-relaxed">
                  <p className="mb-4">
                    <span className="text-cyan-400">Name:</span> Masjedi Aqtash
                  </p>
                  <p className="mb-4">
                    <span className="text-cyan-400">Location:</span> Kabul,
                    Afghanistan 🇦🇫
                  </p>
                  <p className="mb-4">
                    <span className="text-cyan-400">Role:</span> Full Stack Web
                    Developer
                  </p>
                  <p className="mb-4">
                    <span className="text-cyan-400">Education:</span> B.Tech in
                    Computer Applications
                    <br />
                    <span className="text-gray-500 text-xs ml-12">
                      @ Reva University, Bangalore, India
                    </span>
                  </p>
                  <p>
                    <span className="text-cyan-400">Current:</span> Backend
                    Developer @ Da Afghanistan Bank
                  </p>
                </div>
                <div className="flex items-center pt-2">
                  <span className="text-cyan-400 mr-2">$</span>
                  <span className="text-gray-500 animate-blink">▋</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="section-animate opacity-0 translate-y-10"
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate{" "}
                <span className="text-cyan-400 font-semibold">
                  Full Stack Developer
                </span>{" "}
                with a strong foundation in both frontend and backend
                technologies. My journey in tech started with curiosity and has
                evolved into building enterprise-level systems.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently working at{" "}
                <span className="text-cyan-400">Da Afghanistan Bank (DAB)</span>
                , I handle complex projects independently and within teams,
                covering the full software development lifecycle from
                requirements analysis to deployment.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6">
                {[
                  { value: "3+", label: "Years Exp." },
                  { value: "15+", label: "Projects" },
                  { value: "6+", label: "Technologies" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="glass-card rounded-xl p-4 text-center hover:border-cyan-500/50 transition-colors"
                  >
                    <div className="text-3xl font-bold gradient-text">
                      {s.value}
                    </div>
                    <div className="text-gray-500 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
