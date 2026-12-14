// Work.js

import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../variants";

import Img1 from "../assets/portfolio-img1.png";
import Img2 from "../assets/portfolio-img2.png";
import Img3 from "../assets/portfolio-img3.png";
import planovaeImg from "../assets/projects/planovae.jpg";
import hgnImg from "../assets/projects/hgn-office.jpg";
import ateliersImg from "../assets/projects/ateliers.jpg";
import iecImg from "../assets/projects/iec.jpg";
import amcImg from "../assets/projects/amc-dubai.jpg";
import pflImg from "../assets/projects/pineforgelabs.jpg";

const projects = [
  {
    id: 1, image: planovaeImg, category: "SaaS Platform", title: "Planovae — Event Planning SaaS",
    description: [
      "Multi-tenant platform for events, clients, vendors, budgets and tasks",
      "Paddle subscription billing with plan-based limits",
      "Team invites with permission roles and a client share view",
      "Next.js · TypeScript · MongoDB · Zustand",
    ],
    link: "https://planovae.pineforgelabs.com",
  },
  {
    id: 2, image: hgnImg, category: "Web Application", title: "HGN Office — Staff Platform",
    description: [
      "165 API routes, 100+ pages: ranks, scheduling, tasks, contracts",
      "TOTP 2FA, Google OAuth, rank-based permissions",
      "Encrypted file manager and Discord bot control panel",
      "Next.js · TypeScript · MongoDB · MySQL",
    ],
    link: "https://office.horizongate.network",
  },
  {
    id: 3, image: ateliersImg, category: "E-Commerce", title: "64/4 Ateliers — Fashion Store",
    description: [
      "Fuzzy search, wishlist, coupons and Cash-on-Delivery checkout",
      "Pathao courier API integration",
      "17-module admin dashboard with role-based access",
      "Next.js · MongoDB · Cloudinary · Docker",
    ],
    link: "https://64by4ateliers.com",
  },
  {
    id: 4, image: iecImg, category: "B2B Platform", title: "IEC — Export Catalog",
    description: [
      "Enquiry-driven B2B catalog with 3-level categories",
      "Bulk CSV product upload and drag-to-reorder admin CMS",
      "reCAPTCHA-protected forms and email alerts",
      "Next.js · MongoDB · Cloudinary",
    ],
    link: "https://iechamber.in",
  },
  {
    id: 5, image: amcImg, category: "Business Website", title: "AMC Dubai — Consultancy Site",
    description: [
      "Corporate site for a Dubai visa and workforce consultancy",
      "Animated hero, destination marquee and stat counters",
      "B2B and B2C service sections with WhatsApp chat",
      "Fully responsive, conversion-focused design",
    ],
    link: "https://amc-dubai.com",
  },
  {
    id: 6, image: pflImg, category: "3D Website", title: "PineForgeLabs Website",
    description: [
      "Scroll-driven Three.js 3D storytelling site",
      "Case studies, portfolio and contact flow",
      "Secured admin CMS with 2FA and activity logs",
      "Next.js · TypeScript · Three.js · MongoDB",
    ],
    link: "https://www.pineforgelabs.com",
  },
  {
    id: 7, image: Img1, category: "Web Development", title: "Subscription News Platform",
    description: [
      "Dynamic articles with category browsing",
      "NextAuth login and Lemon Squeezy premium paywall",
      "Zustand global state, MongoDB database",
      "Next.js · Tailwind CSS",
    ],
    link: "https://the-new-york-times-nine.vercel.app",
  },
  {
    id: 8, image: Img2, category: "Web Development", title: "Full-Stack E-Commerce",
    description: [
      "Product catalog with filters and dynamic product pages",
      "Redux cart with persistent state",
      "Stripe checkout (client and server)",
      "Next.js · Node.js · MongoDB",
    ],
    link: "https://full-stack-ecommerce-eta.vercel.app",
  },
  {
    id: 9, image: Img3, category: "UI/UX Design", title: "Nike Store",
    description: [
      "Pixel-perfect Figma-to-React conversion",
      "Smooth scroll animations and hover interactions",
      "Dynamic color and size selection",
      "Fully responsive across all screen sizes",
    ],
    link: "https://raihanhn.github.io/Nike-Store",
  },
];

const Work = () => {
  const [showAll, setShowAll] = useState(false);
  const featured = projects[0];
  const secondary = projects.slice(1, 3);
  const extra = showAll ? projects.slice(3) : projects.slice(3, 6);

  return (
    <section className="section lg:mt-[180px] lg:mb-[200px]" id="work">
      <div className="container mx-auto lg:mt-[230px]">

        {/* ── Original top layout: text left + big card right ── */}
        <div className="flex flex-col lg:flex-row gap-x-10">

          {/* Left Side */}
          <motion.div
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            className="flex-1 flex flex-col gap-y-12 mb-10 lg:mb-0"
          >
            <div>
              <h2 className="h2 leading-tight text-accent">
                My Latest <br /> Work.
              </h2>
              <p className="max-w-sm mb-16 text-gray-300">
                Here are some of my recent design and development projects —
                from sleek landing pages to fully functional apps and websites.    
              </p>
              <button
                className="btn btn-sm"
                onClick={() => {
                  setShowAll(true);
                  setTimeout(() => document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth" }), 100);
                }}
              >
                View all projects
              </button>
            </div>

            {/* First small card (bottom-left) */}
            <ProjectCard project={secondary[0]} />
          </motion.div>

          {/* Right Side */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            className="flex-1 flex flex-col gap-y-10"
          >
            {/* Big featured card */}
            <ProjectCard project={featured} />
            {/* Second small card (bottom-right) */}
            <ProjectCard project={secondary[1]} />
          </motion.div>

        </div>

        {/* ── Extra projects → 2-column grid below ── */}
        {extra.length > 0 && (
          <motion.div
            id="work-grid"
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10"
          >
            {extra.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        )}

        {/* Show more / Show less button */}
        {projects.length > 6 && (
          <div className="flex justify-center mt-10">
            <button className="btn btn-sm" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show less" : "Show more"}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen((o) => !o)}
      className="group relative overflow-hidden border-2 border-white/30 rounded-xl shadow-lg hover:shadow-accent/50 transition-all duration-500 cursor-pointer"
    >
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="lg:group-hover:scale-110 transition-all duration-700 w-full h-full object-cover"
      />

      {/* Label */}
      <div
        className={`absolute bottom-0 left-0 w-full p-4 sm:p-5 bg-gradient-to-t from-black/80 to-transparent z-30 transition-transform duration-500 ${
          open ? "translate-y-full" : "translate-y-0"
        } lg:group-hover:translate-y-full`}
      >
        <span className="text-gradient text-xs tracking-widest font-primary block mb-1">
          {project.category}
        </span>
        <h3 className="text-white text-base sm:text-lg font-semibold leading-snug">
          {project.title}
        </h3>
      </div>

      {/* Details overlay */}
      <div
        className={`absolute inset-0 z-40 transition-opacity duration-500 flex flex-col justify-center p-4 sm:p-6 overflow-y-auto ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        } lg:pointer-events-auto lg:group-hover:opacity-100`}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <div className="relative z-10">
          <span className="text-gradient text-xs tracking-widest font-primary block mb-1">
            {project.category}
          </span>
          <h3 className="text-white text-base sm:text-xl font-semibold mb-2 sm:mb-3 leading-snug">
            {project.title}
          </h3>
          <ul className="mb-3 sm:mb-5 space-y-1">
            {project.description.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-white/85 text-[12px] sm:text-sm leading-snug">
                <span className="mt-[6px] w-[5px] h-[5px] rounded-full flex-shrink-0 bg-gradient-to-br from-[#ff56f6] to-[#3bace2]" />
                {point}
              </li>
            ))}
          </ul>
          <button
            className="btn btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              window.open(project.link, "_blank", "noopener,noreferrer");
            }}
          >
            View Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default Work;