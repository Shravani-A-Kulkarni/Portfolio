import React from "react";
import bg from "../assets/BG.png";
import profile from "../assets/SK.jpeg";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-cover bg-center bg-no-repeat py-24 px-6"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="text-4xl font-bold text-white text-center pt-16 md:pt-20">
        {" "}
        ABOUT ME{" "}
      </div>
      <div className="h-1 w-52 mx-auto bg-gradient-to-r from-purple-300 to-blue-400 rounded-full mb-10"></div>

      {/*Glasscard*/}
      <div className="pt-3">
        <div className="bg-white/10 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)] pb-3 pt-3 rounded-3xl flex flex-col md:flex-row items-center gap-5 ">
          {/*Profile Photo*/}
          <div className="w-80 h-40 md:w-206 md:h-56 rounded-full overflow-hidden ml-4 border-4 border-white/30 shadow-xl">
            <img
              src={profile}
              alt="Shravani Kulkarni"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-center pl-4 md:text-left max-w-2xl">
            <p className="text-white leading-relaxed text-sm md:text-base">
              I’m{" "}
              <span className="font-semibold">Shravani Abhijit Kulkarni</span>,
              a final-year CSE (AI/ML) student with a strong interest in Data
              Analytics, Machine Learning, and AI-driven applications. I enjoy
              analyzing data to uncover meaningful insights, building
              intelligent models, and developing clean, user-focused interfaces
              that solve real-world problems.
            </p>

            {/*timeline highlights*/}
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-blue-300 text-xl">⚡</span>
                <p className="text-gray-100">
                  IEEE-published researcher on Industry 4.0.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-blue-300 text-xl">🏆</span>
              <p className="text-gray-100">
                Multiple national-level awards for paper & project
                presentations.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-blue-300 text-xl">💡</span>
              <p className="text-gray-100">
                Built AI projects like MediScan, RephraseAI, and AI Travel
                Planner.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-blue-300 text-xl">🚀</span>
              <p className="text-gray-100">
                Experienced with AI/ML, Streamlit, MERN, APIs, and analysis
                tools.
              </p>
            </div>
          </div>

          {/*Skills*/}
          <div className="w-full text-center mt-8">
            <h3 className="text-white font-semibold mt-4 mb-3 text-large tracking-wide uppercase">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Data Analysis",
                "Machine Learning",
                "Deep Learning",
                "Computer Vision",
                "Python",
                "TensorFlow",
                "Scikit-learn",
                "Pandas",
                "NumPy",
                "Full-Stack Development (React.js, Node.js)",
                "Streamlit",
                "Data Visualization (Power BI)",
                "MySQL",
                "MongoDB",
                "Java",
                "Git & GitHub",
                "Zero Trust Cloud Security (Zscaler)",
                "Splunk",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white/20 text-white rounded-full text-xs backdrop-blur-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
