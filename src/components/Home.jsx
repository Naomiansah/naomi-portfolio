import React, { useState, useEffect } from "react";
import heropic from "../assets/images/heropic.jpg";

const roles = ["Cloud Engineer", "AWS Builder", "Front-End Developer"];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed =
      !isDeleting && charIndex === currentRole.length
        ? 1200
        : isDeleting
          ? 50
          : 120;

    const handleTyping = () => {
      if (!isDeleting && charIndex < currentRole.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const currentRole = roles[roleIndex];
  const displayedText = currentRole.slice(0, charIndex);

  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 text-slate-100 flex items-center pt-24 pb-12"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <p className="text-sky-400 font-semibold text-lg">Hello, I'm</p>

          <h1 className="text-4xl md:text-6xl leading-tight">
            <span className="font-['Monoton'] tracking-wider">Naomi</span>{" "}
            <span className="text-sky-400 font-bold">Ansah</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 min-h-[2rem]">
            I am a{" "}
            <span className="text-sky-400 font-semibold">{displayedText}</span>
            <span className="ml-1 animate-pulse">|</span>
          </p>

          {/* AWS Associate Certification */}
          <a
            href="https://www.credly.com/badges/f6602263-fba1-4203-9120-d440cd19e0c8/public_url"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2
                       rounded-lg border border-sky-500/30
                       bg-sky-500/10 text-sky-400 text-sm
                       font-semibold hover:bg-sky-500/20 transition"
          >
            AWS Certified Solutions Architect – Associate ↗
          </a>

          <p className="text-slate-300 max-w-xl leading-relaxed">
            I design, deploy, and troubleshoot secure, scalable cloud
            infrastructure on AWS using Terraform, Linux, networking, and
            automation.
          </p>

          <p className="text-slate-300 max-w-xl leading-relaxed">
            With a background in frontend development and cloud engineering, I
            bridge the gap between applications and infrastructure, focusing on
            building secure, reliable, and resilient cloud solutions.
          </p>

          <ul className="text-slate-300 max-w-xl space-y-2">
            {[
              "AWS Cloud Architecture and Infrastructure as Code",
              "Cloud Networking, Security, and Monitoring",
              "Linux and Infrastructure Troubleshooting",
              "Cloud Automation and CI/CD",
            ].map((skill) => (
              <li key={skill} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() =>
                document
                  .querySelector("#portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full bg-sky-500
                         hover:bg-sky-600 font-semibold transition"
            >
              View Projects
            </button>

            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full border border-sky-500
                         text-sky-400 hover:bg-sky-500/10
                         font-semibold transition"
            >
              Get In Touch
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2.5rem] overflow-hidden bg-slate-800/60 p-4">
            <img
              src={heropic}
              alt="Naomi Ansah portrait"
              className="w-full h-full object-cover rounded-[2rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
