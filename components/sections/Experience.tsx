export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-4 bg-dark-800/30"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 section-animate opacity-0 translate-y-10">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 font-mono text-sm rounded-full mb-4">
            // Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-100">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent sm:-translate-x-1/2" />

          {/* Experience Item 1 - Current */}
          <div className="relative flex flex-col sm:flex-row items-start mb-12 section-animate opacity-0 translate-y-10">
            <div className="sm:w-1/2 sm:pr-12 sm:text-right pl-12 sm:pl-0">
              <div className="glass-card rounded-2xl p-6 hover:border-cyan-500/50 transition-colors relative">
                {/* Timeline Dot */}
                <div className="absolute left-[-32px] sm:left-auto sm:right-[-44px] top-6 w-4 h-4 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full ring-4 ring-dark-900" />

                <div className="flex items-center justify-start sm:justify-end space-x-2 mb-3">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-semibold rounded-full">
                    Current
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-100 mb-2">
                  Backend Developer
                </h3>

                <div className="flex items-center justify-start sm:justify-end space-x-2 text-cyan-400 font-medium mb-3">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <span>Da Afghanistan Bank (DAB)</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed text-left sm:text-right">
                  Working on enterprise-level banking systems. Handling projects
                  independently and within teams. Full software development
                  lifecycle involvement from requirements to deployment.
                </p>

                <div className="flex flex-wrap gap-2 mt-4 justify-start sm:justify-end">
                  <span className="px-2 py-1 bg-dark-700 text-gray-400 text-xs rounded">
                    Laravel
                  </span>
                  <span className="px-2 py-1 bg-dark-700 text-gray-400 text-xs rounded">
                    .NET Core
                  </span>
                  <span className="px-2 py-1 bg-dark-700 text-gray-400 text-xs rounded">
                    SQL Server
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden sm:block sm:w-1/2 sm:pl-12">
              <div className="text-gray-500 font-mono text-sm pt-6">
                2022 - Present
              </div>
            </div>
          </div>

          {/* Experience Item 2 - Education */}
          <div
            className="relative flex flex-col sm:flex-row items-start section-animate opacity-0 translate-y-10"
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="hidden sm:block sm:w-1/2 sm:pr-12 sm:text-right">
              <div className="text-gray-500 font-mono text-sm pt-6">
                2018 - 2022
              </div>
            </div>

            <div className="sm:w-1/2 sm:pl-12 pl-12">
              <div className="glass-card rounded-2xl p-6 hover:border-cyan-500/50 transition-colors relative">
                {/* Timeline Dot */}
                <div className="absolute left-[-32px] sm:left-[-44px] top-6 w-4 h-4 bg-gradient-to-br from-cyan-400/60 to-cyan-600/60 rounded-full ring-4 ring-dark-900" />

                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-semibold rounded-full">
                    Education
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-100 mb-2">
                  Bachelor&apos;s in Computer Applications
                </h3>

                <div className="flex items-center space-x-2 text-cyan-400 font-medium mb-3">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0v7.5"
                    />
                  </svg>
                  <span>Reva University, Bangalore, India</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  Comprehensive study of computer science fundamentals, software
                  engineering, database management, and web development
                  technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
