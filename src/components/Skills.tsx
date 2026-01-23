import React from "react";
import { Code, Database, Wrench, Layers } from "lucide-react";

const Skills: React.FC = () => {
  return (
    <section className="py-12 px-6 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        Skills & Technologies
      </h2>
      <p className="text-gray-600 mb-10">
        Here are the technologies and tools I work with to bring ideas to life.
      </p>

      {/* Skill Categories */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {/* Programming Languages */}
        <div className="rounded-2xl p-6 bg-blue-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Code className="text-blue-600" />
            <h3 className="text-xl font-semibold text-blue-700">
              Programming Languages
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Python", "Java", "C", "HTML", "CSS", "JavaScript"].map((lang) => (
              <span
                key={lang}
                className="px-3 py-1 text-sm rounded-full bg-white shadow-sm text-blue-700"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Frameworks & Technologies */}
        <div className="rounded-2xl p-6 bg-teal-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="text-teal-600" />
            <h3 className="text-xl font-semibold text-teal-700">
              Frameworks & Technologies
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {["React.js", "Node.js", "REST APIs", "Machine Learning"].map(
              (fw) => (
                <span
                  key={fw}
                  className="px-3 py-1 text-sm rounded-full bg-white shadow-sm text-teal-700"
                >
                  {fw}
                </span>
              )
            )}
          </div>
        </div>

        {/* Databases */}
        <div className="rounded-2xl p-6 bg-purple-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Database className="text-purple-600" />
            <h3 className="text-xl font-semibold text-purple-700">Databases</h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {["MongoDB", "MySQL", "PostgreSQL"].map((db) => (
              <span
                key={db}
                className="px-3 py-1 text-sm rounded-full bg-white shadow-sm text-purple-700"
              >
                {db}
              </span>
            ))}
          </div>
        </div>

        {/* Tools & Platforms */}
        <div className="rounded-2xl p-6 bg-orange-50 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="text-orange-600" />
            <h3 className="text-xl font-semibold text-orange-700">
              Tools & Platforms
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {["GitHub", "Google Colab", "Figma"].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-sm rounded-full bg-white shadow-sm text-orange-700"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Expertise */}
      <h3 className="text-2xl font-bold mt-14 mb-6">Additional Expertise</h3>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h4 className="font-semibold text-lg mb-2">Problem Solving</h4>
          <p className="text-gray-600 text-sm">
            Strong analytical thinking and algorithmic problem-solving skills
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h4 className="font-semibold text-lg mb-2">UI/UX Design</h4>
          <p className="text-gray-600 text-sm">
            Experience with Figma and creating user-friendly interfaces
          </p>
        </div>
        <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
          <h4 className="font-semibold text-lg mb-2">Team Collaboration</h4>
          <p className="text-gray-600 text-sm">
            Excellent communication and teamwork in agile development
            environments
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;