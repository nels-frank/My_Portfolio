
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, UserRound } from "lucide-react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhone,
} from "react-icons/fa";
import { MasterCv } from "./master-cv";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export default function HeroSection() {
  const contactLinks = [
    {
      title: "GitHub",
      description: "View my projects",
      href: "https://github.com/nels-frank",
      icon: FaGithub,
      external: true,
    },
    {
      title: "LinkedIn",
      description: "Connect with me",
      href: "https://www.linkedin.com/in/terhemen-adzua-523302324/",
      icon: FaLinkedin,
      external: true,
    },
    {
      title: "Email",
      description: "Send me a message",
      href: "mailto:frankadzua@gmail.com",
      icon: FaEnvelope,
      external: false,
    },
    {
      title: "Phone",
      description: "+234 706 665 2626",
      href: "tel:+2347066652626",
      icon: FaPhone,
      external: false,
    },
  ];

  return (
    <section
      id="home"
      className="relative isolate mt-10 w-full overflow-hidden border-none bg-purple-900 shadow-lg md:mx-[21px] md:w-auto lg:mx-0"
    >
      {/* Responsive background images */}
      <div className="pointer-events-none absolute inset-0 z-0">
      {/* Hero Images with Motion */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.0, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        {/* Mobile Background */}
        <Image
          src="/images/mov.jpg"
          alt="Frank - Full-Stack Software Developer"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:hidden"
        />

        {/* Tablet Background */}
        <Image
          src="/images/tablet-view.jpg"
          alt="Frank - Full-Stack Software Developer"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center sm:block lg:hidden"
        />

        {/* Desktop Background */}
        <Image
          src="/images/final.jpg"
          alt="Frank - Full-Stack Software Developer"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center lg:block"
        />
      </motion.div>
      </div>

      {/* Background overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-purple-950/40" />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-purple-900 via-purple-900/85 to-purple-950/10" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-purple-900/80 to-transparent" />

      {/* Subtle diagonal design */}
      <div className="pointer-events-none absolute -left-24 top-0 z-[2] h-full w-[42%] -skew-x-12 bg-white/[0.025]" />

      {/* Hero content overlay - same original appearance on all views */}
      <div className="relative z-10 flex w-full items-center">
        <div className="mx-auto flex w-full max-w-7xl items-center px-3 py-8 sm:px-5 sm:py-10 md:px-8 lg:px-12">
          <div className="w-full max-w-[720px]">
            {/* Animated introduction */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="w-full"
            >
              {/* Professional label */}
              <motion.div
                variants={fadeUp}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-white px-3 py-1.5 shadow-sm md:mb-3"
              >
                <div className="rounded-md bg-purple-950 p-1.5">
                  <UserRound className="h-3.5 w-3.5 text-white" />
                </div>

                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-purple-950 sm:text-xs">
                  Full-Stack Software Developer
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                variants={fadeLeft}
                className="mt-6 text-2xl font-black leading-tight tracking-[-0.035em] text-white sm:text-3xl md:text-3xl lg:text-4xl"
              >
                ADZUA TERHEMEN FRANK
              </motion.h1>

              {/* Core technologies */}
              <motion.p
                variants={fadeUp}
                className="mt-2 text-l font-bold tracking-wide text-amber-200 sm:text-base md:text-lg"
              >
                JavaScript, TypeScript &amp; Java
              </motion.p>

              {/* Supporting text */}
              <motion.p
                variants={fadeUp}
                className="mb-10 mt-6 max-w-[620px] text-l text-justify font-semibold leading-6 text-white/90 md:text-xl md:leading-6 lg:text-xl"
              >
                Full-Stack Software Developer experienced in building modern
                web applications and business systems across frontend,
                backend, databases, authentication, APIs, payment integrations
                and deployment.
              </motion.p>

              {/* Action buttons */}
              <motion.div
                variants={fadeUp}
                className="mb-10 mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center md:mt-4 md:gap-3"
              >
                <MasterCv />

                <a
                  href="#dashboard-content"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-200 px-4 py-5 text-xs font-bold text-purple-950 shadow-lg transition hover:bg-amber-100 sm:text-sm"
                >
                  Explore My Projects
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href="#developer-story"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20 sm:text-sm"
                >
                  My Developer Story
                  <ArrowDown className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.div>

            {/* Contact and professional links */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:mt-5 md:gap-2 lg:gap-3"
            >
              {contactLinks.map((contact) => {
                const Icon = contact.icon;

                return (
                  <motion.a
                    key={contact.title}
                    variants={fadeUp}
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={
                      contact.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex min-w-0 flex-col items-center justify-center rounded-xl border border-white/15 bg-white/10 px-2 py-3 text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 md:py-2.5"
                  >
                    <Icon className="mb-1.5 h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110 md:h-7 md:w-7" />

                    <h3 className="text-base font-bold text-white md:text-lg">
                      {contact.title}
                    </h3>

                    <p className="mt-0.5 text-[10px] font-bold leading-4 text-amber-200 sm:text-xs">
                      {contact.description}
                    </p>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Banner animation */}
      <style jsx>{`
        @keyframes banner-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes banner-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        .animate-banner-left {
          animation: banner-left 45s linear infinite;
        }

        .animate-banner-right {
          animation: banner-right 55s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-banner-left,
          .animate-banner-right {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
