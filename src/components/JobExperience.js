// JobExperience.js

import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../variants";

// Auto duration for current job (never goes stale)
const getDuration = (startYear, startMonth) => {
  const now = new Date();
  const total = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1;
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""]
    .filter(Boolean)
    .join(" ");
};

const jobs = [
  {
    id: "01",
    title: "Full Stack Developer",
    company: "PineForgeLabs",
    type: "Full-time",
    period: `Dec 2025 – Present · ${getDuration(2025, 12)}`,
    location: "Dhaka, Bangladesh · Remote",
    current: true,
    badgeColor: "from-[#ff56f6] to-[#b936ee]",
    borderColor: "border-[#ff56f6]/30",
    highlights: [
      "Delivered 5+ production platforms end to end: Planovae, HGN Office, 64/4 Ateliers, IEC and more",
      "Built SaaS with Paddle billing, 2FA, role-based access and encrypted file management",
      "Architected a 165-API-route staff platform with Discord and Minecraft integrations",
      "Created 3D interactive experiences with Three.js",
      "Handled architecture, backend, UI, deployment and client communication",
    ],
  },
  {
    id: "02",
    title: "Full Stack Developer",
    company: "Weberspoint",
    type: "Contract",
    period: "Nov 2025 – Dec 2026 · 1 yr 2 mos",
    location: "Dhaka, Bangladesh · Remote",
    current: false,
    badgeColor: "from-[#3bace2] to-[#ff56f6]",
    borderColor: "border-[#3bace2]/30",
    highlights: [
      "Communicated with and closed deals with 50+ international clients",
      "Built custom websites and web apps from scratch per client specs",
      "Delivered IEC (B2B export catalog) and AMC Dubai (visa consultancy website)",
      "Used Next.js, React, Node.js, MySQL and MongoDB",
      "Handled multiple projects at once in a fast-paced remote setup",
    ],
  },
  {
    id: "03",
    title: "Software Engineer",
    company: "Nexis365",
    type: "Full-time",
    period: "May 2023 – Nov 2025 · 2 yrs 7 mos",
    location: "Baridhara, Dhaka · On-site",
    current: false,
    badgeColor: "from-[#b936ee] to-[#3bace2]",
    borderColor: "border-[#b936ee]/30",
    highlights: [
      "Built and scaled SaaS platforms with React, Node.js, Express, Tailwind CSS and MySQL",
      "Developed SEO-friendly, server-rendered apps with Next.js",
      "Created interactive 3D web experiences using Three.js",
      "Designed and optimised RESTful APIs; deployed on cPanel and other hosts",
      "Worked in agile teams delivering features on schedule",
    ],
  },
  {
    id: "04",
    title: "Front-End Developer",
    company: "Upwork",
    type: "Freelance",
    period: "Feb 2022 – Dec 2023 · 1 yr 11 mos",
    location: "Bangladesh · Remote",
    current: false,
    badgeColor: "from-[#3bace2] to-[#406aff]",
    borderColor: "border-[#406aff]/30",
    highlights: [
      "Earned 5-star client ratings and repeat hires",
      "Built responsive UIs with React, Next.js, TypeScript and Tailwind CSS",
      "Converted Figma / XD / PSD designs into pixel-accurate frontends",
      "Optimised for fast load times and cross-device support",
      "Debugged, improved and deployed apps directly with clients",
    ],
  },
];

const JobExperience = () => {
  return (
    <section className="py-16 lg:py-24" id="experience">
      <div className="container mx-auto ">
        <motion.div
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[4px] text-accent mb-2">Career</p>
          <h2 className="h2 text-white">Job Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Center vertical line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff56f6] via-[#b936ee] to-[#3bace2] -translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {jobs.map((job, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={job.id}
                  variants={fadeIn(isLeft ? "right" : "left", 0.3 + index * 0.1)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.2 }}
                  className="relative flex flex-col lg:flex-row items-center lg:items-start"
                >
                  {/* Left card */}
                  <div className={`w-full lg:w-[calc(50%-40px)] ${isLeft ? "lg:mr-auto" : "lg:ml-auto lg:order-2"}`}>
                    <div className={`border ${job.borderColor} bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-all duration-300`}>
                      {/* Badge */}
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${job.badgeColor} text-white`}>
                          {job.company} · {job.type}
                        </span>
                        {job.current && (
                          <span className="text-[10px] px-2 py-1 rounded-full border border-[#ff56f6]/40 text-[#ff56f6] bg-[#ff56f6]/10">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-[18px] font-primary font-semibold text-white mb-1">
                        {job.title}
                      </h3>
                      <p className="text-sm text-white/50 mb-1">{job.period}</p>
                      <p className="text-sm text-white/40 mb-4">{job.location}</p>

                      <ul className="space-y-2">
                        {job.highlights.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                            <span className={`mt-[6px] w-[6px] h-[6px] rounded-full flex-shrink-0 bg-gradient-to-br ${job.badgeColor}`} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gradient-to-br from-[#ff56f6] to-[#3bace2] items-center justify-center text-white text-[13px] font-bold z-10 shadow-lg">
                    {job.id}
                  </div>

                  {/* Mobile dot */}
                  <div className="flex lg:hidden w-10 h-10 rounded-full bg-gradient-to-br from-[#ff56f6] to-[#3bace2] items-center justify-center text-white text-[12px] font-bold mb-4">
                    {job.id}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobExperience;