import { FaGraduationCap } from "react-icons/fa6";

import { education } from "@/data";

const Education = () => {
  return (
    <div className="py-20 w-full" id="education">
      <h1 className="heading">
        My <span className="text-purple">education</span>
      </h1>

      <div className="flex flex-col items-center justify-center gap-8 mt-10 max-w-4xl mx-auto px-4">
        {education.map((item) => (
          <div
            key={item.id}
            className="w-full flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-[#0c1225] border border-white/[0.1]"
          >
            <div className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#10132E] flex items-center justify-center">
              <FaGraduationCap className="w-12 h-12 text-purple" />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-bold text-lg sm:text-xl lg:text-2xl text-white leading-tight">
                {item.degree}
              </h2>
              <p className="mt-1 text-base sm:text-lg font-medium text-purple">
                {item.institution}
              </p>
              <p className="mt-1 text-sm text-[#8a8fa3]">{item.period}</p>
              <p className="mt-3 text-sm sm:text-base text-[#BEC1DD]">
                {item.result}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
