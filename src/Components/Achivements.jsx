import bg from "../assets/BG.png";
import React from "react";
import { motion as Motion } from "framer-motion";

export default function Achievements() {
  const achievements = [
    {
      title: "2nd Runner-Up",
      description: "National Level Paper Presentation Competition",
      organizer: "Impetus 2024, SIT Yadrav",
    },
    {
      title: "2nd Runner-Up",
      description: "TechX Paper Presentation Competition (Season 1)",
      organizer: "MESA, DYPCET",
    },
    {
      title: "IEEE Conference Publication",
      description:
        "Transforming Industrial Operations through Industry 4.0’s Integration of Emerging Solutions",
      organizer: "IEEE Conference Proceedings",
    },
  ];

  return (
    <section
      id="achievements"
      className="min-h-screen bg-cover bg-center bg-no-repeat py-24 px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <h2 className="text-center text-white text-4xl font-bold tracking-wide mb-12 pt-16">
        Achievements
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
            <p className="text-sm opacity-90 mb-2">{item.description}</p>
            <p className="text-xs opacity-70">{item.organizer}</p>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}
