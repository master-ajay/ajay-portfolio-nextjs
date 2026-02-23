"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaMobile,
  FaCloud,
  FaDatabase,
  FaServer,
  FaRobot,
  FaDesktop,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: FaCode,
      title: "Full-Stack Web Development",
      description:
        "Custom web applications using React.js, Next.js, Node.js, and TypeScript. Responsive, fast, and SEO-optimized with modern architecture.",
    },
    {
      icon: FaRobot,
      title: "AI Integration & Automation",
      description:
        "Integrating AI into products using LangChain, RAG pipelines, Azure AI Search, GenAI, and YOLOv8. Chatbots, RPA engines, and intelligent search.",
    },
    {
      icon: FaServer,
      title: "Backend Development",
      description:
        "Scalable backend solutions with Node.js, Express.js, FastAPI, and RESTful APIs. Secure and efficient server-side logic.",
    },
    {
      icon: FaDatabase,
      title: "Database Design",
      description:
        "Database architecture and optimization with MongoDB, MySQL, and Redis. Efficient data management and query optimization.",
    },
    {
      icon: FaCloud,
      title: "Cloud & DevOps",
      description:
        "Cloud infrastructure on AWS Amplify and Azure. Docker, CI/CD pipelines, and deployment automation.",
    },
    {
      icon: FaDesktop,
      title: "Frontend Development",
      description:
        "Pixel-perfect UIs with React.js, Next.js, Tailwind CSS, and Framer Motion. Accessible, performant interfaces with smooth animations and great UX.",
    },
    {
      icon: FaMobile,
      title: "Security Dashboards & Enterprise",
      description:
        "Enterprise-grade security dashboards, multi-tenant Microsoft 365 solutions, and healthcare platforms with comprehensive testing.",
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
            Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comprehensive development solutions for your digital needs
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-[#0563bb] text-4xl mb-4">
                <service.icon />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#45505b]">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
