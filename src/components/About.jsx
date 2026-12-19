import React from "react";
import heropic from "../assets/images/heropic.jpg";

const highlights = [
  {
    label: "Focus",
    title: "Cloud Architecture",
    description: "Designing secure, scalable, and reliable AWS environments.",
  },
  {
    label: "Automation",
    title: "Infrastructure as Code",
    description:
      "Provisioning repeatable cloud infrastructure using Terraform and CI/CD.",
  },
  {
    label: "Strength",
    title: "Technical Troubleshooting",
    description:
      "Diagnosing Linux, networking, IAM, DNS, and application issues.",
  },
  {
    label: "Operations",
    title: "Monitoring & Reliability",
    description:
      "Improving visibility and reliability through CloudWatch, alerts, and operational practices.",
  },
];

const timeline = [
  {
    date: "2014",
    description: "BA in Industrial Art, KNUST",
  },
  {
    date: "2025",
    description: "Completed Junior Web Developer Training at MEST Africa",
  },
  {
    date: "Aug 2025",
    description: "Earned AWS Certified Cloud Practitioner",
  },
  {
    date: "Mar 2026",
    description:
      "Selected as an AWS Community Builder – Networking & Content Delivery",
  },
  {
    date: "Nov 2026",
    description: "Earned AWS Certified Solutions Architect – Associate",
  },
];

const skills = [
  "AWS Cloud",
  "Terraform",
  "Linux",
  "Cloud Networking",
  "Automation",
  "Technical Support",
  "Design Thinking",
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-slate-100 border-t border-slate-800 py-20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-sky-400 mb-4">
            About Me
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Building reliable cloud solutions through engineering, automation,
            and continuous learning.
          </p>
        </div>

        {/* Introduction and image */}
        <div className="grid md:grid-cols-2 gap-10 items-start mb-12">
          <div className="space-y-5">
            <p className="text-xs tracking-[0.25em] uppercase text-sky-400">
              Who I Am
            </p>
            <h3 className="text-2xl md:text-3xl font-semibold leading-snug">
              Hi, I'm Naomi, a Cloud Engineer and AWS Certified Solutions
              Architect – Associate.
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              I design, deploy, and troubleshoot AWS cloud infrastructure using
              Terraform, Linux, networking, and automation, with a focus on
              security, scalability, and reliability.
            </p>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              My background in frontend development and technical support
              enables me to approach infrastructure and application challenges
              with a practical, solution-oriented mindset.
            </p>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              As an AWS Community Builder in Networking & Content Delivery, I
              actively share technical knowledge, build hands-on projects, and
              contribute to the cloud community.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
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
                    .querySelector("#resume")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-6 py-2.5 rounded-full border
                           border-sky-500 text-sky-400
                           hover:bg-sky-500/10 text-sm
                           font-semibold transition"
              >
                View Resume
              </button>
            </div>
          </div>

          {/* Profile image */}
          <div className="flex justify-center">
            <div className="bg-slate-800/60 rounded-[2.5rem] p-4 w-full max-w-sm">
              <img
                src={heropic}
                alt="Naomi Ansah"
                className="rounded-[2rem] w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Professional highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="border border-slate-800 bg-slate-900/60
                         rounded-xl p-5 hover:border-sky-500/40
                         transition"
            >
              <p className="text-xs text-sky-400 mb-2">{item.label}</p>

              <h4 className="text-sm font-semibold mb-2">{item.title}</h4>

              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Professional timeline and philosophy */}
        <div className="grid gap-10 md:grid-cols-2 items-center">
          {/* Timeline */}
          <div>
            <h3 className="text-xl font-semibold text-sky-400 mb-6">
              My Professional Journey
            </h3>

            <div className="border-l border-slate-700 ml-2 space-y-6">
              {timeline.map((item) => (
                <div key={item.date} className="relative pl-6">
                  <span
                    className="absolute -left-[5px] top-1.5
                               w-2.5 h-2.5 rounded-full bg-sky-400"
                  />

                  <p className="text-sky-400 text-xs font-semibold mb-1">
                    {item.date}
                  </p>

                  <p className="text-sm text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Philosophy and skills */}
          <div className="text-center md:text-left">
            <p className="text-xs tracking-[0.25em] uppercase text-sky-400 mb-4">
              My Philosophy
            </p>

            <p className="text-xl italic text-slate-200 leading-relaxed">
              “The cloud has no finish line. Every challenge is an opportunity
              to learn, build, and become better.”
            </p>

            <div className="mt-6 flex flex-wrap gap-2 justify-center md:justify-start">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full border
                             border-slate-700 text-xs text-slate-300
                             hover:border-sky-400/60 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
