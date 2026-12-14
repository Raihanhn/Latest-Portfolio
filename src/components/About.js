// About.js

import React from 'react';
import { Link } from 'react-scroll';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { fadeIn } from '../variants';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.5,
  });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container mx-auto">
        <div className="flex flex-col gap-y-10 mt-[50px] lg:flex-row lg:items-center lg:gap-x-20 lg:gap-y-0 lg:h-screen">
          <motion.div
            variants={fadeIn('right', 0.3)}
            initial="hidden"
            whileInView={'show'}
            viewport={{ once: false, amount: 0.3 }}
            className="block md:hidden lg:block flex-1 bg-about bg-contain bg-no-repeat min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[620px] mix-blend-lighten bg-top"
          ></motion.div>

          <motion.div
            variants={fadeIn('left', 0.5)}
            initial="hidden"
            whileInView={'show'}
            viewport={{ once: false, amount: 0.3 }}
            className="flex-1"
          >
            <h2 className="h2 text-accent">About me</h2>
            <h3 className="h3 mb-2">
              I'm a Full Stack Developer with over 4 years of experience.
            </h3>
            <p className="mb-6">
              I build SaaS platforms, e-commerce stores and secure admin systems
              with React, Next.js, Node.js and MongoDB / MySQL / PostgreSQL. I
              have delivered 25+ live platforms for international clients,
              handling everything from architecture and APIs to UI, deployment
              and client communication.
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-4 lg:gap-x-10 mb-12">
              <div>
                <div className="text-[40px] font-tertiary text-gradient mb-2">
                  {inView ? <CountUp start={0} end={4} duration={3} /> : null}+
                </div>
                <div className="font-primary text-sm tracking-[2px]">
                  Years of <br />
                  Experience
                </div>
              </div>

              <div>
                <div className="text-[40px] font-tertiary text-gradient mb-2">
                  {inView ? <CountUp start={0} end={25} duration={3} /> : null}+
                </div>
                <div className="font-primary text-sm tracking-[2px]">
                  Live Platforms <br />
                  Delivered
                </div>
              </div>

              <div>
                <div className="text-[40px] font-tertiary text-gradient mb-2">
                  {inView ? <CountUp start={0} end={50} duration={3} /> : null}+
                </div>
                <div className="font-primary text-sm tracking-[2px]">
                  International <br />
                  Clients
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 items-center">
              <Link to="contact" smooth={true} spy={true} className="cursor-pointer">
                <button className="btn btn-lg">Contact me</button>
              </Link>
              <a
                href="/Mohammad_Raihan_CV.pdf"
                download
                className="text-gradient btn-link"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;