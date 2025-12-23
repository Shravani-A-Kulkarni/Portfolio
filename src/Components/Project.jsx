import bg from "../assets/BG.png";
import React from "react";
import { motion as Motion } from "framer-motion";
export default function Project() {
  const projects = [
    {
      name: "Mediscan",
      tagline: "AI-Powered Medical Image Classifier",
      details: `
        Developed an AI-based system to detect and classify Diabetic Retinopathy from retinal fundus images

Implemented CNN models to classify images into multiple severity levels

Performed image preprocessing (resizing, normalization, noise handling) to improve model performance

Addressed class imbalance and optimized accuracy through model tuning

Built an interactive Streamlit web app for real-time image upload and prediction

Enabled visual display of prediction results for better interpretability`,
      tech: [
        "Languages: Python",
        "Frameworks & Libraries: TensorFlow, Keras, NumPy, OpenCV",
        "Deep Learning: Convolutional Neural Networks (CNN)",
        "Web Interface & Deployment: Streamlit",
      ],
    },
    {
      name: "Tracknet",
      tagline: "YOLO based object detection and tracking system",
      details: `
        Developed a real-time computer vision–based traffic monitoring system using YOLO

Implemented multiple detection modules including helmet detection, triple riding detection, object detection, number plate detection, and speed estimation

Trained and fine-tuned YOLOv8 models on annotated traffic datasets for accurate detection

Integrated object tracking to monitor vehicle movement across frames

Calculated vehicle speed using frame-based distance and time estimation

Built a Flask backend to connect trained models with the frontend interface

Designed the system to assist in traffic rule enforcement and road safety analysis`,
      tech: [
        "Languages: Python",
        "Deep Learning & CV: YOLOv8, OpenCV",
        "Frameworks: Flask",
        "Streamlit",
        "Techniques: Object Detection, Object Tracking, Speed Estimation",
        "Tools: NumPy, Roboflow (for annotations), PyTorch",
      ],
    },
    {
      name: "Shopinion",
      tagline:
        "Customer feedback and role based access system for retail stores",
      details: `
       Developed a system to analyze customer reviews and ratings.

Applied Natural Language Processing (NLP) techniques to extract sentiment from textual reviews

Classified reviews into positive, negative, and neutral categories

Integrated role-based access with separate dashboards for customers/users, store owners and admins

Designed the system to assist data-driven decision making for buyers and sellers with the hep of visualizations and insights.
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
    {
      name: "AI-Based Traffic Planner",
      tagline: "Intelligent Trip Recommendation System",
      details: `
        Developed an AI-powered travel planning application that generates personalized travel itineraries based on user preferences

Integrated the GROQ API (LLM-based inference) to generate intelligent travel suggestions and recommendations

Collected user inputs such as destination, budget, duration, travel type, and preferences

Generated customized itineraries including places to visit, food recommendations, and activity suggestions

Focused on improving response speed and relevance using optimized prompt engineering

Designed the system to enhance user experience through conversational AI-driven planning`,
      tech: [
        "Languages: Python / JavaScript ",
        "AI & APIs: GROQ API (LLM inference)",
        "Frameworks: React + Node.js ",
        "Streamlit",
        "Techniques: Prompt Engineering, Recommendation Logic, API Integration",
      ],
    },
  ];
  return (
    <section
      id="projects"
      className="min-h-screen bg-cover bg-no-repeat bg-center py-24 px-6"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <h2 className="text-center text-white text-4xl font-bold tracking-wide mb-12 pt-16 md:pt-20">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        {projects.map((pro, index) => (
          <HoverCard key={index} pro={pro} />
        ))}
      </div>
    </section>
  );
}

function HoverCard({ pro }) {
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
        <h3 className="text-2xl font-bold mb-2">{pro.name}</h3>
        <p className="text-sm opacity-90">{pro.tagline}</p>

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
              {pro.details}
            </p>

            <h4 className="font-semibold mb-2 text-sm">Tech used:</h4>
            <div className="flex flex-wrap gap-2">
              {pro.tech.map((t) => (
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
