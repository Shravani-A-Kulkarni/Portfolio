import React from "react";
import bg from "../assets/BG.png";
import aiIcon from "../assets/ai.png";
import codeIcon from "../assets/code.png";

export default function Hero() {
  return (
    <header
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div
        className="max-w-6xl mx-auto w-full px-6 
                      flex flex-col items-center justify-center 
                      min-h-screen pt-32 text-center relative"
      >
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wide">
          Hi! I am <span className="uppercase">Shravani Kulkarni</span>
        </h1>

        <p className="mt-4 text-gray-100 text-sm md:text-base font-medium">
          AI & ML Enthusiast | Web Developer | Researcher
        </p>

        <div className="mt-8">
          <button
            className="gloss-btn bg-[#1f0fb8] text-white px-8 py-3 
                       text-sm md:text-base font-semibold hover:brightness-110"
            onClick={() => {
              document
                .getElementById("about")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            EXPLORE PROFILE
          </button>
        </div>

        <img
          src={aiIcon}
          alt="AI icon"
          className="absolute left-6 bottom-8 w-20 opacity-95"
        />
        <img
          src={codeIcon}
          alt="code icon"
          className="absolute right-6 bottom-8 w-28 opacity-95"
        />
      </div>
    </header>
  );
}
