import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-red-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2"> Cookbook of Tomorrow</h3>
              <p className="text-gray-400 mb-4">
                A online Cookbook displaying a numerous amount of recipes, with
                a search engine and a user-friendly interface as well as
                different filters and includes a feature to upload your own
                recipes and share them with the community.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["JavaScript", "HTML", "CSS"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-red-500/10 text-red-500 py-1 px-3 rounded-full text-sm hover:bg-red-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://jmrepositories.github.io/Capstone-Pair-Project-2026/"
                  className="text-red-400 hover:text-red-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>
            <div
              className="
              glass p-6 rounded-xl border border-white/10
              hover:-translate-y-1 hover:border-red-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">Space Clicker Game</h3>
              <p className="text-gray-400 mb-4">
                An outer space themed clicker game where players can earn points
                by upgrading their planet clicker as well as collecting parts to
                make a spaceship.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["JavaScript", "HTML", "CSS"].map((tech, key) => (
                  <span
                    key={key}
                    className="
                      bg-red-500/10 text-re-500 py-1 px-3
                      rounded-full text-sm
                      transition
                      hover:bg-red-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="https://jmrepositories.github.io/IdleClicker/"
                  className="text-red-400 hover:text-red-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div
              className="
              glass p-6 rounded-xl border border-white/10
              hover:-translate-y-1 hover:border-red-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">Tic Tac Toe</h3>
              <p className="text-gray-400 mb-4">
                A classic Tic Tac Toe game built with React, allowing users to
                play against each other or against an AI.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "JavaScript", "CSS", "HTML"].map((tech) => (
                  <span
                    key={tech}
                    className="
                      bg-red-500/10 text-red-500 py-1 px-3
                      rounded-full text-sm
                      transition
                      hover:bg-red-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-red-400 hover:text-red-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div
              className="
              glass p-6 rounded-xl border border-white/10
              hover:-translate-y-1 hover:border-red-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">Shipping Game</h3>
              <p className="text-gray-400 mb-4">
                A shipping game where a player can sort different packages into
                the correct shipping containers based on their destination, with
                increasing difficulty levels and a time limit for added
                challenge.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["HTML", "CSS", "JavaScript"].map((tech, key) => (
                  <span
                    key={key}
                    className="
                      bg-red-500/10 text-red-500 py-1 px-3
                      rounded-full text-sm
                      transition
                      hover:bg-red-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center ">
                <a
                  href="https://jmrepositories.github.io/FBLA_Project_State/"
                  className="text-red-400 hover:text-red-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
