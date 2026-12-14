// Skills.js

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../variants';
import {
  SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiRedux,
  SiTailwindcss, SiMui, SiBootstrap, SiDaisyui, SiSass, SiFramer, SiThreedotjs,
  SiHugo, SiMarkdown, SiNodedotjs, SiExpress, SiJsonwebtokens, SiMongodb,
  SiMongoose, SiMysql, SiPostgresql, SiPrisma, SiFirebase, SiStripe, SiPaypal,
  SiDiscord, SiGoogle, SiAndroidstudio, SiXcode, SiFigma, SiAdobexd, SiSketch,
  SiCanva, SiAdobephotoshop, SiVisualstudiocode, SiGit, SiGithub, SiDocker,
  SiVercel, SiNetlify, SiCpanel, SiOpenai,
} from 'react-icons/si';
import {
  FaCode, FaServer, FaLock, FaCreditCard, FaRobot, FaBolt, FaShieldAlt,
  FaCube, FaCloud, FaEdit, FaEnvelope,
} from 'react-icons/fa';

// name: [Icon, brand color]
const meta = {
  "HTML5": [SiHtml5, "#E34F26"], "CSS3": [SiCss3, "#1572B6"],
  "JavaScript": [SiJavascript, "#F7DF1E"], "TypeScript": [SiTypescript, "#3178C6"],
  "React": [SiReact, "#61DAFB"], "Next.js": [SiNextdotjs, "#FFFFFF"],
  "Redux": [SiRedux, "#764ABC"], "Zustand": [FaBolt, "#F5A623"],
  "TailwindCSS": [SiTailwindcss, "#38BDF8"], "Material UI": [SiMui, "#007FFF"],
  "Bootstrap": [SiBootstrap, "#8A5CF6"], "DaisyUI": [SiDaisyui, "#FFB400"],
  "SCSS": [SiSass, "#CC6699"], "Shadcn UI": [FaCode, "#FFFFFF"],
  "Framer Motion": [SiFramer, "#FF4DFF"], "Three.js": [SiThreedotjs, "#FFFFFF"],
  "ReactBricks": [FaCube, "#4FC3F7"], "TinaCMS": [FaEdit, "#EC4815"],
  "Hugo": [SiHugo, "#FF4088"], "Markdown": [SiMarkdown, "#FFFFFF"],
  "Node.js": [SiNodedotjs, "#68A063"], "Express.js": [SiExpress, "#FFFFFF"],
  "Next.js API Routes": [SiNextdotjs, "#FFFFFF"], "REST APIs": [FaServer, "#3BACE2"],
  "NextAuth": [FaLock, "#B936EE"], "JWT": [SiJsonwebtokens, "#FB015B"],
  "MongoDB": [SiMongodb, "#47A248"], "Mongoose": [SiMongoose, "#880000"],
  "MySQL": [SiMysql, "#4479A1"], "PostgreSQL": [SiPostgresql, "#4169E1"],
  "Prisma": [SiPrisma, "#7C86FF"], "Firebase": [SiFirebase, "#FFCA28"],
  "Stripe": [SiStripe, "#635BFF"], "Paddle": [FaCreditCard, "#3BACE2"],
  "PayPal": [SiPaypal, "#00A3E0"], "Lemon Squeezy": [FaCreditCard, "#FFC233"],
  "Cloudinary": [FaCloud, "#3448C5"], "Discord API": [SiDiscord, "#5865F2"],
  "Google OAuth": [SiGoogle, "#4285F4"], "Nodemailer": [FaEnvelope, "#22B573"],
  "reCAPTCHA": [FaShieldAlt, "#4285F4"],
  "React Native": [SiReact, "#61DAFB"], "Android Studio": [SiAndroidstudio, "#3DDC84"],
  "Xcode": [SiXcode, "#1575F9"],
  "Figma": [SiFigma, "#F24E1E"], "Adobe XD": [SiAdobexd, "#FF61F6"],
  "Sketch": [SiSketch, "#F7B500"], "Canva": [SiCanva, "#00C4CC"],
  "Photoshop": [SiAdobephotoshop, "#31A8FF"],
  "VS Code": [SiVisualstudiocode, "#007ACC"], "Brackets": [FaCode, "#0083E8"],
  "Git": [SiGit, "#F05032"], "GitHub": [SiGithub, "#FFFFFF"],
  "Docker": [SiDocker, "#2496ED"], "Vercel": [SiVercel, "#FFFFFF"],
  "Netlify": [SiNetlify, "#00C7B7"], "cPanel": [SiCpanel, "#FF6C2C"],
  "Hostinger": [FaServer, "#673DE6"], "Cursor AI": [FaRobot, "#FFFFFF"],
  "ChatGPT": [SiOpenai, "#74AA9C"], "Claude": [FaRobot, "#D97757"],
  "Gemini": [FaRobot, "#4285F4"],
};

const base = {
  Frontend: [
    "HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Zustand",
    "TailwindCSS", "Material UI", "Bootstrap", "DaisyUI", "SCSS", "Shadcn UI",
    "Framer Motion", "Three.js", "ReactBricks", "TinaCMS", "Hugo", "Markdown",
  ],
  Backend: [
    "Node.js", "Express.js", "Next.js API Routes", "REST APIs", "NextAuth", "JWT",
    "MongoDB", "Mongoose", "MySQL", "PostgreSQL", "Prisma", "Firebase",
  ],
  Integrations: [
    "Stripe", "Paddle", "PayPal", "Lemon Squeezy", "Cloudinary",
    "Discord API", "Google OAuth", "Nodemailer", "reCAPTCHA",
  ],
  Mobile: ["React Native", "Android Studio", "Xcode"],
  Design: ["Figma", "Adobe XD", "Sketch", "Canva", "Photoshop"],
  Tools: [
    "VS Code", "Brackets", "Git", "GitHub", "Docker", "Vercel", "Netlify", "cPanel",
    "Hostinger", "Cursor AI", "ChatGPT", "Claude", "Gemini",
  ],
};

const categories = { All: [...new Set(Object.values(base).flat())], ...base };

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <section className="section" id="skills">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView={'show'}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-10"
        >
          <h2 className="h2 text-accent mb-4">My Skills</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Technologies and tools I use to build modern, scalable, and responsive applications.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          whileInView={'show'}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-primary border transition-all duration-300 ${
                activeTab === cat
                  ? 'btn text-white border-transparent'
                  : 'border-white/30 text-white/60 hover:text-white hover:border-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid: logo + name */}
        <motion.div
          key={activeTab}
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {categories[activeTab].map((skill) => {
            const [Icon, color] = meta[skill] || [FaCode, "#FFFFFF"];
            return (
              <div
                key={skill}
                className="flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 rounded-lg border border-white/30 backdrop-blur-md bg-white/5 text-white font-medium text-sm sm:text-base transition hover:bg-white/10 hover:scale-105 hover:border-accent cursor-pointer"
              >
                <Icon className="text-lg sm:text-xl flex-shrink-0" style={{ color }} />
                {skill}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 