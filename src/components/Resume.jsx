import React from "react";

const certifications = [
  {
    date: "Nov 2026",
    title: "AWS Certified Solutions Architect – Associate",
    description: "Amazon Web Services (AWS)",
    link: "https://www.credly.com/badges/f6602263-fba1-4203-9120-d440cd19e0c8/public_url",
  },
  {
    date: "Aug 2025",
    title: "AWS Certified Cloud Practitioner",
    description: "Amazon Web Services (AWS)",
    link: "https://www.credly.com/badges/569552c3-0627-42db-9af7-861ea0ff093d/public_url",
  },
];

const education = [
  {
    date: "2025",
    title: "Junior Web Developer Training",
    description: "MEST Africa & Generation Ghana",
  },
  {
    date: "2025",
    title: "AWS re/Start Programme",
    description:
      "AmaliTech — Cloud computing, Linux, networking, and AWS fundamentals.",
  },
  {
    date: "2010 – 2014",
    title: "BA Industrial Art",
    description:
      "Kwame Nkrumah University of Science and Technology (KNUST), Ghana.",
  },
];

const experience = [
  {
    date: "2022 – Present",
    title: "Cloud Engineer",
    company: "Sichera Technologies",
    description:
      "Designing and implementing secure, scalable AWS infrastructure with a focus on operational reliability.",
    responsibilities: [
      "Provision and manage AWS infrastructure using Terraform.",
      "Configure cloud networking, IAM, security, and monitoring.",
      "Implement load balancing and auto scaling for high availability.",
      "Troubleshoot Linux, DNS, connectivity, and cloud workloads.",
      "Document infrastructure configurations and technical solutions.",
    ],
  },
  {
    date: "Apr 2025 – May 2025",
    title: "Frontend Developer Intern",
    company: "Silver Rock Technology Services",
    description:
      "Contributed to an AI-powered educational management platform using React.",
    responsibilities: [
      "Developed responsive, reusable frontend components.",
      "Tested and debugged application functionality.",
      "Collaborated on frontend development and application improvements.",
    ],
  },
];

const Resume = () => {
  return (
    <section
      id="resume"
      className="bg-slate-900 text-slate-100 border-t border-slate-800 py-20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-sky-400 mb-4">
            Resume
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Cloud engineering, technical expertise, and professional experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT COLUMN */}
          <div className="space-y-10">
            {/* Professional Certifications */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-6">
                Professional Certifications
              </h3>

              <div className="border-l border-slate-700 ml-2 space-y-6">
                {certifications.map((cert) => (
                  <div key={cert.title} className="relative pl-6">
                    <span
                      className="absolute -left-[5px] top-1.5
                                     w-2.5 h-2.5 rounded-full bg-sky-400"
                    />

                    <p
                      className="text-xs uppercase tracking-wider
                                  text-sky-400 mb-2"
                    >
                      {cert.date}
                    </p>

                    <h4 className="text-sm md:text-base font-semibold">
                      {cert.title}
                    </h4>

                    <p className="text-sm text-slate-400 mt-1">
                      {cert.description}
                    </p>

                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm text-sky-400
                                 hover:underline mt-2"
                    >
                      Verify Credential ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Education and Training */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-6">
                Education & Training
              </h3>

              <div className="border-l border-slate-700 ml-2 space-y-6">
                {education.map((item) => (
                  <div key={item.title} className="relative pl-6">
                    <span
                      className="absolute -left-[5px] top-1.5
                                     w-2.5 h-2.5 rounded-full bg-sky-400"
                    />

                    <p
                      className="text-xs uppercase tracking-wider
                                  text-sky-400 mb-2"
                    >
                      {item.date}
                    </p>

                    <h4 className="text-sm md:text-base font-semibold">
                      {item.title}
                    </h4>

                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Involvement */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-6">
                Community Involvement
              </h3>

              <div className="border-l border-slate-700 ml-2">
                <div className="relative pl-6">
                  <span
                    className="absolute -left-[5px] top-1.5
                                   w-2.5 h-2.5 rounded-full bg-sky-400"
                  />

                  <p
                    className="text-xs uppercase tracking-wider
                                text-sky-400 mb-2"
                  >
                    Mar 2026 – Present
                  </p>

                  <h4 className="text-sm md:text-base font-semibold">
                    AWS Community Builder
                  </h4>

                  <p className="text-sm text-sky-400 mt-1">
                    Networking & Content Delivery
                  </p>

                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    Contributing to the AWS community through technical content,
                    hands-on projects, and knowledge sharing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-10">
            {/* Professional Experience */}
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-6">
                Professional Experience
              </h3>

              <div className="border-l border-slate-700 ml-2 space-y-10">
                {experience.map((job) => (
                  <div key={job.company} className="relative pl-6">
                    <span
                      className="absolute -left-[5px] top-1.5
                                     w-2.5 h-2.5 rounded-full bg-sky-400"
                    />

                    <p
                      className="text-xs uppercase tracking-wider
                                  text-sky-400 mb-2"
                    >
                      {job.date}
                    </p>

                    <h4 className="text-base md:text-lg font-semibold">
                      {job.title}
                    </h4>

                    <p className="text-sm text-sky-400 mt-1">{job.company}</p>

                    <p
                      className="text-sm text-slate-400 mt-3 mb-4
                                  leading-relaxed"
                    >
                      {job.description}
                    </p>

                    <ul className="space-y-3 text-sm text-slate-300">
                      {job.responsibilities.map((task) => (
                        <li key={task} className="flex items-start gap-3">
                          <span
                            className="w-1.5 h-1.5 rounded-full
                                           bg-sky-400 shrink-0 mt-2"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
