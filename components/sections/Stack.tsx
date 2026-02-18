"use client";

import { useState } from "react";

export default function Stack() {
  const [copyLabel, setCopyLabel] = useState("Copy");

  const handleCopy = async () => {
    const codeEl = document.getElementById("code-content");
    if (!codeEl) return;

    const raw = codeEl.textContent ?? "";
    const cleaned = raw.replace(/^\s*\d+\s*/gm, "").trim();

    try {
      await navigator.clipboard.writeText(cleaned);
      setCopyLabel("Copied!");
      setTimeout(() => setCopyLabel("Copy"), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="stack" className="relative py-24 sm:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 section-animate opacity-0 translate-y-10">
          <span className="inline-block px-4 py-2 bg-cyan-500/10 text-cyan-400 font-mono text-sm rounded-full mb-4">
            // Tech Stack
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-100">
            My <span className="gradient-text">Technologies</span>
          </h2>
        </div>

        {/* VS Code Editor */}
        <div
          className="section-animate opacity-0 translate-y-10"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="code-editor rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10 border border-gray-700/50">
            {/* Editor Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#1e1e2e] border-b border-gray-700/50">
              <div className="flex items-center space-x-4">
                {/* Window Controls */}
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 cursor-pointer transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 cursor-pointer transition-colors" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-400 cursor-pointer transition-colors" />
                </div>

                {/* File Tabs */}
                <div className="flex items-center space-x-1 ml-4">
                  <div className="flex items-center space-x-2 px-3 py-1.5 bg-[#181825] rounded-t-lg border-t-2 border-cyan-400">
                    <svg
                      className="w-4 h-4 text-yellow-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.113-.484.687-.629 1.137-.495.293.086.567.332.733.721.756-.491.756-.491 1.285-.829-.196-.324-.302-.466-.432-.592-.493-.537-1.148-.765-2.226-.763l-.552.067c-.533.123-.988.392-1.277.72-.951 1.025-.679 2.815.466 3.553.575.343 1.179.593 1.679.827.504.246.773.598.721 1.074-.078.501-.496.805-1.032.852-.533.047-1.035-.169-1.343-.553-.126-.206-.234-.448-.33-.759l-1.356.599c.109.327.255.639.478.876 1.088 1.148 3.807 1.087 4.317-.96l.044-.183c.238-1.02-.055-1.655-.682-2.29l.003-.005zM9.29 16.994l1.359-.002.001-6.18H12.5l.001-1.234h-4.42l-.002 1.234h1.712v6.182z" />
                    </svg>
                    <span className="text-gray-300 text-sm">developer.ts</span>
                    <span className="text-gray-500 text-xs hover:text-gray-300 cursor-pointer">
                      ×
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 px-3 py-1.5 hover:bg-[#181825]/50 rounded-t-lg cursor-pointer transition-colors">
                    <svg
                      className="w-4 h-4 text-blue-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
                    </svg>
                    <span className="text-gray-500 text-sm">App.tsx</span>
                  </div>
                </div>
              </div>

              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center space-x-2 px-3 py-1.5 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors text-sm"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                <span>{copyLabel}</span>
              </button>
            </div>

            {/* Editor Sidebar + Content */}
            <div className="flex">
              {/* Mini Sidebar */}
              <div className="hidden sm:flex flex-col items-center py-4 px-2 bg-[#181825] border-r border-gray-700/30 space-y-4">
                <div className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors">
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
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                </div>

                <div className="w-8 h-8 flex items-center justify-center text-cyan-400 cursor-pointer">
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>

                <div className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors">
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
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Code Content */}
              <div className="flex-1 overflow-x-auto">
                <pre className="p-4 sm:p-6 text-xs sm:text-sm leading-relaxed">
                  <code id="code-content">
                    <span className="line-number"> 1</span>{" "}
                    <span className="syntax-comment">
                      // developer.ts - Masjedi Aqtash's Profile
                    </span>
                    {"\n"}
                    <span className="line-number"> 2</span>
                    {"\n"}
                    <span className="line-number"> 3</span>{" "}
                    <span className="syntax-keyword">interface</span>{" "}
                    <span className="syntax-type">Developer</span>{" "}
                    <span className="syntax-bracket">{"{"}</span>
                    {"\n"}
                    <span className="line-number"> 4</span>{" "}
                    <span className="syntax-property">name</span>:{" "}
                    <span className="syntax-type">string</span>;{"\n"}
                    <span className="line-number"> 5</span>{" "}
                    <span className="syntax-property">role</span>:{" "}
                    <span className="syntax-type">string</span>;{"\n"}
                    <span className="line-number"> 6</span>{" "}
                    <span className="syntax-property">location</span>:{" "}
                    <span className="syntax-type">string</span>;{"\n"}
                    <span className="line-number"> 7</span>{" "}
                    <span className="syntax-property">skills</span>:{" "}
                    <span className="syntax-type">TechStack</span>;{"\n"}
                    <span className="line-number"> 8</span>{" "}
                    <span className="syntax-bracket">{"}"}</span>
                    {"\n"}
                    <span className="line-number"> 9</span>
                    {"\n"}
                    <span className="line-number"> 10</span>{" "}
                    <span className="syntax-keyword">type</span>{" "}
                    <span className="syntax-type">TechStack</span> ={" "}
                    <span className="syntax-bracket">{"{"}</span>
                    {"\n"}
                    <span className="line-number"> 11</span>{" "}
                    <span className="syntax-property">backend</span>:{" "}
                    <span className="syntax-type">string</span>[];
                    {"\n"}
                    <span className="line-number"> 12</span>{" "}
                    <span className="syntax-property">frontend</span>:{" "}
                    <span className="syntax-type">string</span>[];
                    {"\n"}
                    <span className="line-number"> 13</span>{" "}
                    <span className="syntax-property">databases</span>:{" "}
                    <span className="syntax-type">string</span>[];
                    {"\n"}
                    <span className="line-number"> 14</span>{" "}
                    <span className="syntax-property">styling</span>:{" "}
                    <span className="syntax-type">string</span>[];
                    {"\n"}
                    <span className="line-number"> 15</span>{" "}
                    <span className="syntax-property">tools</span>:{" "}
                    <span className="syntax-type">string</span>[];
                    {"\n"}
                    <span className="line-number"> 16</span>{" "}
                    <span className="syntax-bracket">{"}"}</span>;{"\n"}
                    <span className="line-number"> 17</span>
                    {"\n"}
                    <span className="line-number"> 18</span>{" "}
                    <span className="syntax-keyword">const</span>{" "}
                    <span className="syntax-const">MasjediAqtash</span>:{" "}
                    <span className="syntax-type">Developer</span> ={" "}
                    <span className="syntax-bracket">{"{"}</span>
                    {"\n"}
                    <span className="line-number"> 19</span>{" "}
                    <span className="syntax-property">name</span>:{" "}
                    <span className="syntax-string">"Masjedi Aqtash"</span>,
                    {"\n"}
                    <span className="line-number"> 20</span>{" "}
                    <span className="syntax-property">role</span>:{" "}
                    <span className="syntax-string">
                      "Full Stack Developer"
                    </span>
                    ,{"\n"}
                    <span className="line-number"> 21</span>{" "}
                    <span className="syntax-property">location</span>:{" "}
                    <span className="syntax-string">
                      "Kabul, Afghanistan 🇦🇫"
                    </span>
                    ,{"\n"}
                    <span className="line-number"> 22</span>{" "}
                    <span className="syntax-property">skills</span>:{" "}
                    <span className="syntax-bracket">{"{"}</span>
                    {"\n"}
                    <span className="line-number"> 23</span>{" "}
                    <span className="syntax-property">backend</span>: [
                    <span className="syntax-string">"Laravel"</span>,{" "}
                    <span className="syntax-string">".NET Core"</span>],
                    {"\n"}
                    <span className="line-number"> 24</span>{" "}
                    <span className="syntax-property">frontend</span>: [
                    <span className="syntax-string">"React"</span>,{" "}
                    <span className="syntax-string">"Next.js"</span>,{" "}
                    <span className="syntax-string">"Vue.js"</span>],
                    {"\n"}
                    <span className="line-number"> 25</span>{" "}
                    <span className="syntax-property">databases</span>: [
                    <span className="syntax-string">"SQL Server"</span>,{" "}
                    <span className="syntax-string">"MySQL"</span>,{" "}
                    <span className="syntax-string">"PostgreSQL"</span>],
                    {"\n"}
                    <span className="line-number"> 26</span>{" "}
                    <span className="syntax-property">styling</span>: [
                    <span className="syntax-string">"CSS"</span>,{" "}
                    <span className="syntax-string">"TailwindCSS"</span>],
                    {"\n"}
                    <span className="line-number"> 27</span>{" "}
                    <span className="syntax-property">tools</span>: [
                    <span className="syntax-string">"GitHub"</span>,{" "}
                    <span className="syntax-string">"DAB GitLab"</span>,{" "}
                    <span className="syntax-string">"Tuleap"</span>]{"\n"}
                    <span className="line-number"> 28</span>{" "}
                    <span className="syntax-bracket">{"}"}</span>
                    {"\n"}
                    <span className="line-number"> 29</span>{" "}
                    <span className="syntax-bracket">{"}"}</span>;{"\n"}
                    <span className="line-number"> 30</span>
                    {"\n"}
                    <span className="line-number"> 31</span>{" "}
                    <span className="syntax-keyword">export const</span>{" "}
                    <span className="syntax-method">buildAmazingThings</span> ={" "}
                    <span className="syntax-keyword">async</span> (){" "}
                    <span className="syntax-keyword">=&gt;</span>{" "}
                    <span className="syntax-bracket">{"{"}</span>
                    {"\n"}
                    <span className="line-number"> 32</span>{" "}
                    <span className="syntax-keyword">return await</span>{" "}
                    <span className="syntax-const">MasjediAqtash</span>.
                    <span className="syntax-method">createSolutions</span>();
                    {"\n"}
                    <span className="line-number"> 33</span>{" "}
                    <span className="syntax-bracket">{"}"}</span>;
                    <span className="animate-blink text-cyan-400">▋</span>
                  </code>
                </pre>
              </div>
            </div>

            {/* Editor Footer / Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-t border-gray-700/30 text-xs">
              <div className="flex items-center space-x-4">
                <span className="text-gray-500">TypeScript</span>
                <span className="text-gray-500">UTF-8</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-500">Ln 33, Col 1</span>
                <span className="text-cyan-400">Spaces: 2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div
          className="mt-12 section-animate opacity-0 translate-y-10"
          style={{ transitionDelay: "0.4s" }}
        >
          <div className="flex flex-wrap justify-center gap-3">
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2" />
              Laravel
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mr-2" />
              .NET Core
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2" />
              React
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-gray-100 rounded-full mr-2" />
              Next.js
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2" />
              Vue.js
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full mr-2" />
              SQL Server
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mr-2" />
              MySQL
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mr-2" />
              PostgreSQL
            </span>
            <span className="tech-tag px-4 py-2 glass-card rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30 hover:border-cyan-400 cursor-default">
              <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2" />
              TailwindCSS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
