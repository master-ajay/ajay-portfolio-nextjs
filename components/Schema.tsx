export default function Schema() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ajay Pal Rawat",
    jobTitle: "Full-Stack & AI Developer",
    description:
      "Full-Stack Developer, AI Integration Specialist & MERN Stack Expert based in Jaipur, India",
    url: "https://ajay-pal-rawat.vercel.app",
    image: "https://ajay-pal-rawat.vercel.app/og-image.png",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "India",
    },
    sameAs: [
      "https://www.linkedin.com/in/ajay-pal-rawat",
      "https://github.com/master-ajay",
    ],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "LangChain",
      "RAG",
      "Azure AI Search",
      "GenAI",
      "Full Stack Development",
      "AI Integration",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
