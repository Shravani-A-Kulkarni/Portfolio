import bg from "../assets/BG.png";
import React from "react";
import { motion as Motion } from "framer-motion";

export default function ExtraCuricular() {
  const achievements = [
    {
      title: "🏓Table Tennis – State Level Player",
      description: `
      ⁘ Represented at Inter-School Table Tennis Tournaments

⁘ Competed at District, Zonal, and State Levels

⁘ Demonstrated consistency, discipline, and competitive sportsmanship`,
    },
    {
      title: "🎭 Cultural Coordinator – Student Association (AI/ML)",
      description: `⁘ Served as Cultural Coordinator during Second Year

⁘ Planned and managed cultural events and student activities

⁘ Coordinated with teams to ensure smooth execution of events`,
    },
    {
      title: "📋 Management Coordinator – Student Association (AI/ML)",
      description: `⁘ Served as Management Coordinator during Third Year

⁘ Handled event logistics, coordination, and team management

⁘ Supported academic and technical events through effective planning`,
    },
  ];

  return (
    <section
      id="extra-curricular"
      className="min-h-screen bg-cover bg-center bg-no-repeat py-24 px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <h2 className="text-center text-white text-4xl font-bold tracking-wide mb-12 pt-16">
        Extra Curricular Activities
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {achievements.map((item, index) => (
          <Motion.div
            key={index}
            whileHover={{
              scale: 1.04,
              y: -6,
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 text-white 
                       shadow-xl border border-white/20 cursor-pointer
                       hover:shadow-2xl hover:border-white/40"
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-sm opacity-90 mb-2 whitespace-pre-line">
              {item.description}
            </p>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}
