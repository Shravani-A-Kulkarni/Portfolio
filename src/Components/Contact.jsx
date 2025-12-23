import bg from "../assets/BG.png";
import { motion as Motion } from "framer-motion";
import React from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaFilePdf,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-cover bg-center bg-no-repeat py-24 px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="text-center text-white mb-14 pt-12">
        <h2 className="text-center text-white text-4xl font-bold tracking-wide">
          Contact Me
        </h2>
        <p className="text-lg opacity-90 max-w-3xl mx-auto">
          Feel free to reach out for internships, full-time roles,
          collaborations, or project discussions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
        {[
          {
            icon: <FaEnvelope size={28} />,
            title: "Email",
            value: "shrau.k.7@gmail.com",
          },
          {
            icon: <FaMapMarkerAlt size={28} />,
            title: "Location",
            value: "Kolhapur,Maharashtra, India",
          },
        ].map((item, index) => (
          <Motion.div
            key={index}
            whileHover={{ scale: 1.04, y: -6 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 text-white shadow-xl border border-white/20 text-center"
          >
            <div className="flex justify-center mb-4 text-white">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>

            <p className="text-sm opacity-90 break-all">{item.value}</p>
          </Motion.div>
        ))}
      </div>

      <div className="flex justify-center gap-6">
        {[
          {
            icon: <FaLinkedin size={28} />,
            link: "https://www.linkedin.com/in/shravani-a-kulkarni/",
          },
          {
            icon: <FaGithub size={28} />,
            link: "https://github.com/Shravani-A-Kulkarni/",
          },
          {
            icon: <FaFilePdf size={28} />,
            link: "https://drive.google.com/file/d/1MIJiN3QdjwWHZuty-lrzxpF500ncU70p/view?usp=sharing",
          },
        ].map((item, index) => (
          <Motion.a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 text-white p-4 rounded-full shadow-lg"
          >
            {item.icon}
          </Motion.a>
        ))}
      </div>
      <p className="text-center text-white opacity-80 mt-12 text-lg">
        Currently open to software development, AI/ML, and data analytics
        opportunities.
      </p>
    </section>
  );
}
