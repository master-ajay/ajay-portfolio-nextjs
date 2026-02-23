"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => {
      clearTimeout(id);
    };
  }, []);

  const skills = [
    { name: "React.js / Next.js", level: 95 },
    { name: "Node.js / Express.js", level: 90 },
    { name: "JavaScript / TypeScript", level: 92 },
    { name: "LangChain / RAG / GenAI", level: 85 },
    { name: "MongoDB / MySQL / Redis", level: 88 },
    { name: "AWS Amplify / Azure AI", level: 82 },
    { name: "Tailwind CSS / Material UI", level: 90 },
    { name: "Git / Docker / CI/CD", level: 85 },
  ];

  const stats = [
    { value: 8, label: "Projects Completed" },
    { value: 4, label: "Years Experience" },
    { value: 40, label: "% Performance Boost" },
    { value: 98, label: "% Client Satisfaction" },
  ];

  if (!mounted) {
    return (
      <div className="py-20 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2>About Me</h2>
            <p>
              Full-Stack Developer | MERN Stack Expert | AI Integration
              Specialist
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* About Section */}
      <section className="container mx-auto px-4 mb-20">
        <div className="section-title">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Full-Stack Developer | MERN Stack Expert | AI Integration
            Specialist
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/img/my-avatar.png"
              alt="Ajay Pal Rawat"
              width={400}
              height={400}
              className="rounded-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4 text-[#45505b]">
              Full-Stack Developer & AI Integration Specialist
            </h2>
            <p className="text-gray-600 mb-6 italic">
              I build high-performance web applications and AI-powered solutions
              that solve real business problems. With 4+ years of experience at
              Metacube Software and Readibots (Canada), I specialize in React.js,
              Next.js, Node.js, and cutting-edge AI technologies including
              LangChain, Azure AI Search, and GenAI-powered automation.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Location:</strong> Jaipur, Rajasthan, India
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Email:</strong> palrawatajay@gmail.com
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Industry Experience:</strong> 4+ Years
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Freelance:</strong> Available
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Degree:</strong> B.Tech CSE
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>University:</strong> JECRC University
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>Projects:</strong> 8+ Completed
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-[#0563bb] mr-2 mt-1 shrink-0" />
                    <span>
                      <strong>AI/ML:</strong> LangChain, RAG, GenAI
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-gray-600">
              From security dashboards to healthcare platforms, from RPA engines
              powered by GenAI to intelligent chatbots with Azure AI Search — I
              deliver scalable solutions that drive measurable results. My expertise
              spans React.js, Next.js, Node.js, TypeScript, Python, LangChain, and
              cloud platforms like AWS and Azure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2>Technical Skills</h2>
            <p>
              Expert in modern web technologies, AI integration, and cloud platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {skills.map((skill) => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-[#45505b]">
                    {skill.name}
                  </span>
                  <span className="text-[#0563bb]">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-[#0563bb] h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="section-title">
            <h2>Professional Achievements</h2>
            <p>
              Track record of delivering high-quality solutions and exceeding
              client expectations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-white p-8 rounded-lg shadow-md"
              >
                <div className="text-4xl font-bold text-[#0563bb] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
