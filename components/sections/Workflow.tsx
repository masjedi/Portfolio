export default function Workflow() {
  return (
    <section
      id="workflow"
      className="relative py-24 sm:py-32 px-4 bg-dark-800/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 section-animate opacity-0 translate-y-10">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 font-mono text-sm rounded-full mb-4">
            // My Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-100">
            Development <span className="gradient-text">Workflow</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A streamlined process from client requirements to production
            deployment
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500/20 via-cyan-500/50 to-cyan-500/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {[
              {
                n: 1,
                title: "Client SRS",
                sub: "Requirements & Analysis",
                icon: "doc",
              },
              {
                n: 2,
                title: "IDE",
                sub: "Development & Testing",
                icon: "code",
              },
              { n: 3, title: "GitHub", sub: "Version Control", icon: "github" },
              {
                n: 4,
                title: "DAB GitLab",
                sub: "Enterprise Repo",
                icon: "gitlab",
              },
              {
                n: 5,
                title: "Deployment",
                sub: "Production Release",
                icon: "cloud",
              },
            ].map((s, idx) => (
              <div
                key={s.title}
                className="workflow-step group"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div className="glass-card rounded-2xl p-6 text-center hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center text-dark-900 font-bold text-sm">
                    {s.n}
                  </div>

                  <div className="w-16 h-16 mx-auto mb-4 bg-cyan-500/10 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    {s.icon === "doc" && (
                      <svg
                        className="w-8 h-8 text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    )}
                    {s.icon === "code" && (
                      <svg
                        className="w-8 h-8 text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                        />
                      </svg>
                    )}
                    {s.icon === "github" && (
                      <svg
                        className="w-8 h-8 text-cyan-400"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    )}
                    {s.icon === "gitlab" && (
                      <svg
                        className="w-8 h-8 text-cyan-400"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z" />
                      </svg>
                    )}
                    {s.icon === "cloud" && (
                      <svg
                        className="w-8 h-8 text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-100 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 section-animate opacity-0 translate-y-10">
          <div className="glass-card rounded-2xl p-8 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-dark-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-100">
                Project Management
              </h3>
            </div>
            <p className="text-gray-400 mb-4">
              Using <span className="text-cyan-400 font-semibold">Tuleap</span>{" "}
              for project management and workflow tracking
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Sprint Planning",
                "Issue Tracking",
                "Kanban Boards",
                "CI/CD Integration",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
