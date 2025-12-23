import bg from "../assets/BG.png";
import React from "react";
import { motion as Motion } from "framer-motion";
export default function Experience() {
  const experiences = [
    {
      company: "IIT Bombay",
      role: "Research Intern",
      duration: "Jun 2025 - Oct 2025",
      location: "Remote",
      details: `
        • Performed unsupervised clustering on multimodal data (EEG, GSR, eye-tracking, facial emotions) to identify
engagement and emotional archetypes.
• Implemented K-Means, GMM, and DBSCAN algorithms for behavioral segmentation and pattern discovery..
• Developed an interactive Streamlit interface enabling dataset upload, algorithm selection, and dynamic
visualization of results.
• Designed Power BI dashboards to present correlations and insights across integrated physiological signals.`,
      tech: [
        "Python",
        "Unsupervised learning",
        "Streamlit",
        "Data visualization",
      ],
    },
    {
      company: "Infosys Springboard- Internship-5.0",
      role: "Software Developer Intern",
      duration: "Nov 2024 - Jan 2025",
      location: "Remote",
      details: `
        • Developed MediScan, an AI-powered tool for Diabetic Retinopathy detection using Convolutional Neural Networks
(CNN).
• Built a Streamlit web application for real-time medical image classification and visualization.
• Focused on system scalability, accuracy optimization, and efficient deployment of ML models.`,
      tech: [
        "Tensorflow",
        "Python",
        "Deep learning",
        "Streamlit",
        "Computer Vision",
        "Numpy",
      ],
    },
    {
      company: "Pragati: Path to Future Cohort-3",
      role: "AI Trainee",
      duration: "Dec 2024 - Mar 2025",
      location: "Pune, Maharashtra",
      details: `
       • Trained in Machine Learning, Deep Learning, Agile Methodology, SDLC and Computer Vision through hands-on labs and mentorship.
• Participated in industry-led sessions by Infosys experts focused on applied AI in enterprise systems.
• Collaborated with Tech Enthusiasts all over India and participated in various Professional Personality Development sessions.
• Completed several certification as the part of program including python, deep learning, machine learning and communication skills.
`,
      tech: [
        "Tensorflow",
        "Python",
        "Deep learning",
        "Streamlit",
        "Computer Vision",
        "Numpy",
      ],
    },
  ];
  return (
    <section
      id="experience"
      className="min-h-screen bg-cover bg-no-repeat bg-center py-24 px-6"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <h2 className="text-center text-white text-4xl font-bold tracking-wide mb-12 pt-16 md:pt-20">
        Experience
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        {experiences.map((exp, index) => (
          <HoverCard key={index} exp={exp} />
        ))}
      </div>
    </section>
  );
}

function HoverCard({ exp }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <Motion.div
      layout="size"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={false}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl text-white shadow-xl 
      border border-white/20 cursor-pointer overflow-hidden"
    >
      <Motion.div layout className="p-6">
        {/* SUMMARY (ALWAYS VISIBLE) */}
        <h3 className="text-2xl font-bold mb-2">{exp.company}</h3>
        <p className="text-sm opacity-90">{exp.role}</p>
        <p className="text-xs mt-1 opacity-70">{exp.duration}</p>
        <p className="text-xs opacity-70 mb-3">{exp.location}</p>

        {/* DETAILS */}
        {hovered && (
          <Motion.div
            layout
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-sm leading-relaxed whitespace-pre-line mb-4">
              {exp.details}
            </p>

            <h4 className="font-semibold mb-2 text-sm">Tech used:</h4>
            <div className="flex flex-wrap gap-2">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/20 text-xs rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </Motion.div>
        )}
      </Motion.div>
    </Motion.div>
  );
}
