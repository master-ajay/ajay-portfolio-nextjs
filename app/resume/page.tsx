"use client";

import { motion } from "framer-motion";

export default function Resume() {
  const experiences = [
    {
      title: "Software Engineer L2",
      period: "Aug 2024 – Present",
      company: "Metacube Software Pvt. Ltd.",
      points: [
        "Built UI for chatbots and implemented Monaco Editor for advanced JSON data handling with diff editor capabilities",
        "Developed an RPA execution engine leveraging GenAI and YOLOv8 for enhanced automation and accuracy",
        "Designed system prompts for the execution engine to perform prompt-driven actions on web UIs",
        "Built a chatbot using Azure AI Search to process user queries and retrieve relevant Confluence data from Jira",
      ],
    },
    {
      title: "Software Developer (Remote)",
      period: "Dec 2022 – Present",
      company: "Readibots, Canada",
      points: [
        "Working with a Canada-based IT automation platform that transforms manual IT tasks into streamlined processes",
        "Developed Security Dashboards displaying savings metrics from Readibots product",
        "Worked on Microsoft 365 Manager enabling multi-tenant management across any number of tenants",
      ],
    },
    {
      title: "Software Engineer L1",
      period: "Aug 2022 – Oct 2024",
      company: "Metacube Software Pvt. Ltd.",
      points: [
        "Developed Truro Analytics, a healthcare platform for scheduling management and patient appointment booking",
        "Built reusable React components using TypeScript and AWS Amplify",
        "Implemented comprehensive testing with unit tests (Jest, Enzyme) and E2E tests (Jest-Puppeteer)",
        "Enabled optimized scheduling features including double booking and short call list management",
      ],
    },
    {
      title: "Software Engineer Trainee",
      period: "Feb 2022 – Jul 2022",
      company: "Metacube Software Pvt. Ltd.",
      points: [
        "Completed comprehensive training in frontend development and software engineering practices",
        "Gained foundational skills in CSS, modern JavaScript, React.js, and web development best practices",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech in Computer Science Engineering (CSE)",
      period: "Jul 2018 – Jul 2022",
      institution: "JECRC University, Jaipur",
      description:
        "Focused on computer science fundamentals, data structures, algorithms, and modern web development technologies.",
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="section-title">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Resume
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comprehensive overview of my education, professional experience, and
            technical expertise
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Left Column - Summary and Education */}
          <div>
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 text-[#45505b]">
                Summary
              </h3>
              <div className="border-l-2 border-[#0563bb] pl-6 pb-8">
                <h4 className="text-xl font-bold mb-2">Ajay Pal Rawat</h4>
                <p className="text-gray-600 mb-4 italic">
                  Full-Stack & AI Developer with 4+ years of experience building
                  high-performance web applications and AI-powered solutions.
                  Expertise in React.js, Next.js, Node.js, LangChain, Azure AI
                  Search, and GenAI. Delivered scalable solutions at Metacube
                  Software and Readibots (Canada).
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>Jaipur, Rajasthan, India</li>
                  <li>palrawatajay@gmail.com</li>
                  <li>Available for freelance projects</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#45505b]">
                Education
              </h3>
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="border-l-2 border-[#0563bb] pl-6 pb-8 last:pb-0"
                >
                  <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                  <h5 className="bg-gray-100 inline-block px-3 py-1 rounded text-sm mb-2">
                    {edu.period}
                  </h5>
                  <p className="text-gray-600 italic mb-2">{edu.institution}</p>
                  <p className="text-gray-600">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Professional Experience */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-[#45505b]">
              Professional Experience
            </h3>
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="border-l-2 border-[#0563bb] pl-6 pb-8 last:pb-0"
              >
                <h4 className="text-xl font-bold mb-1">{exp.title}</h4>
                <h5 className="bg-gray-100 inline-block px-3 py-1 rounded text-sm mb-2">
                  {exp.period}
                </h5>
                <p className="text-gray-600 italic mb-3">{exp.company}</p>
                <ul className="space-y-2">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start">
                      <span className="mr-2 text-[#0563bb]">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
