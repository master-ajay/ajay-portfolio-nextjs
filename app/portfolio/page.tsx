"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      image: "/img/masonry-portfolio/masonry-portfolio-4.jpg",
      title: "AI Resume Builder",
      category: "AI / ML",
      techStack: ["Next.js", "GenAI", "TypeScript"],
      link: "https://github.com/master-ajay/ai-resume-builder",
    },
    {
      image: "/img/masonry-portfolio/masonry-portfolio-8.jpg",
      title: "MedScheduleAI Pro",
      category: "AI / ML",
      techStack: ["React.js", "AI", "Node.js"],
      link: "https://github.com/master-ajay/medscheduleai-pro",
    },
    {
      image: "/img/masonry-portfolio/masonry-portfolio-3.jpg",
      title: "RAG with LangChain & FastAPI",
      category: "AI / ML",
      techStack: ["LangChain", "FastAPI", "Python"],
      link: "https://github.com/master-ajay/RAG-with-Langchain-and-FastAPI",
    },
    {
      image: "/img/masonry-portfolio/masonry-portfolio-5.jpg",
      title: "TrueFeedback",
      category: "Web development",
      techStack: ["Next.js", "MongoDB", "Node.js"],
      link: "https://github.com/master-ajay/truefeedback",
    },
    {
      image: "/img/masonry-portfolio/masonry-portfolio-6.jpg",
      title: "Glass & Aluminium Business Site",
      category: "Web development",
      techStack: ["Next.js", "Tailwind", "MongoDB"],
      link: "https://github.com/ankit10000/glass-aluminium-nextjs",
    },
    {
      image: "/img/masonry-portfolio/masonry-portfolio-1.jpg",
      title: "AgriProxy Agritech Platform",
      category: "Web development",
      techStack: ["Node.js", "Express.js", "MongoDB"],
      link: "https://github.com/ankit10000/agriproxy-agritech-backend",
    },
  ];

  const categories = ["All", "AI / ML", "Web development"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="section-title">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Recent projects and work samples
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mt-8 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === category
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target={project.link !== "#" ? "_blank" : undefined}
              rel={project.link !== "#" ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer bg-white dark:bg-gray-800"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg
                      className="w-12 h-12 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {project.category}
                </p>
                {project.techStack && (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
