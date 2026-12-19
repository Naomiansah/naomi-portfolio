import React from "react";

const services = [
  {
    title: "AWS Cloud Architecture & Infrastructure",
    subtitle: "Secure, scalable, and reliable cloud environments",
    description:
      "I design and deploy AWS infrastructure with a focus on security, scalability, high availability, and operational reliability.",
    points: [
      "EC2, S3, VPC, IAM, and Route 53",
      "Load balancing and Auto Scaling",
      "Secure networking and access management",
    ],
    tags: ["AWS", "Cloud Architecture", "Networking"],
  },
  {
    title: "Infrastructure as Code & Automation",
    subtitle: "Consistent and repeatable deployments",
    description:
      "I use Terraform and automation practices to provision and manage cloud infrastructure efficiently and consistently.",
    points: [
      "Terraform-based AWS deployments",
      "Reusable infrastructure configurations",
      "CI/CD workflows using GitHub Actions",
    ],
    tags: ["Terraform", "IaC", "CI/CD"],
  },
  {
    title: "Cloud Support & Troubleshooting",
    subtitle: "Infrastructure and application problem-solving",
    description:
      "I investigate and resolve infrastructure, networking, access, and application connectivity issues using structured troubleshooting approaches.",
    points: [
      "Linux and application troubleshooting",
      "IAM permissions and access issues",
      "DNS, CloudFront, and network connectivity",
    ],
    tags: ["Linux", "Troubleshooting", "DNS"],
  },
  {
    title: "Monitoring & Reliability",
    subtitle: "Operational visibility and infrastructure health",
    description:
      "I configure monitoring and alerting to improve visibility into cloud workloads, infrastructure performance, and operational events.",
    points: [
      "Amazon CloudWatch metrics, logs, and alarms",
      "SNS notifications and operational alerts",
      "Infrastructure health and performance monitoring",
    ],
    tags: ["CloudWatch", "Monitoring", "SNS"],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-slate-900 text-slate-100 border-t border-slate-800 py-20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-sky-400 mb-4">
            Services
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Building, automating, and supporting secure and reliable cloud
            infrastructure.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col h-full
                         bg-slate-800/40 border border-slate-700
                         rounded-xl p-6 md:p-7 shadow-lg
                         hover:border-sky-500/50
                         hover:shadow-sky-500/10
                         transition-all duration-300"
            >
              {/* Service Title */}
              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-semibold text-sky-300">
                  {service.title}
                </h3>

                <p className="text-xs md:text-sm text-slate-400 mt-2">
                  {service.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Service Points */}
              <ul className="space-y-3 text-sm text-slate-300 mb-6">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full
                                     bg-sky-400 shrink-0 mt-2"
                    />

                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Technology Tags */}
              <div
                className="flex flex-wrap gap-2 mt-auto pt-4
                              border-t border-slate-700"
              >
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs
                               bg-sky-500/10 text-sky-400
                               rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
