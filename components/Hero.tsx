import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
            Software Engineer · Colombo, Sri Lanka
          </p>

          <div className="mt-8 mb-8">
            <img
              src="/PortfolioImage.jpg"
              alt="Portfolio"
              className="w-80 h-80 rounded-full border-2 border-purple/50 shadow-lg"
            />
          </div>

          {/**
           *  Link: https://ui.aceternity.com/components/text-generate-effect
           *
           *  change md:text-6xl, add more responsive code
           */}
          <TextGenerateEffect
            words="Building Full-Stack Web Apps and the AI Inside Them"
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <div className="text-justify md:tracking-wider mb-4 text-sm md:text-lg lg:text-xl max-w-4xl">
            <p>
              Hello, I&apos;m <span className="text-purple font-semibold">Nipuna Aluthdeniya</span>, a full-stack Software Engineer with <span className="text-purple">2+ years of professional experience</span> building production web applications with <span className="text-purple">Laravel</span>, <span className="text-purple">Vue.js</span> and <span className="text-purple">Java EE</span>, and adding LLM features with <span className="text-purple">Python</span> (<span className="text-purple">FastAPI</span>, <span className="text-purple">LangChain</span>, <span className="text-purple">LangGraph</span>).
            </p>
            <p className="mt-4">
              At <span className="text-purple">Exam Genius</span>, I&apos;m building an AI-powered learning platform end to end, from MySQL schemas and REST APIs to Vue dashboards and an LLM-based study planner. Before that, at <span className="text-purple">IFS</span>, I built ERP modules and REST integrations for airline maintenance that are used in live operations. I have also worked with <span className="text-purple">React.js</span>, <span className="text-purple">Angular</span>, <span className="text-purple">Node.js</span> and <span className="text-purple">Spring Boot</span>, and I back my features with automated tests.
            </p>
            <p className="mt-4">
              My research on RAG-based NLP won an <span className="text-purple">IEEE Best Student Paper Award</span>. I enjoy working in Agile (Scrum) teams, and I am open to opportunities that challenge me and help me grow.
            </p>
            <p className="mt-4">
              Outside of work, I enjoy traveling with friends and staying active at the gym, which helps me maintain balance and motivation.
            </p>
          </div>

          {/* <a href="#about">
            <MagicButton
              title="Show my skills"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default Hero;
