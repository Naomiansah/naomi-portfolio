import React from "react";

import portfolioarchitecture from "../assets/images/portfolioarchitecture.png";
import dmsmigration from "../assets/images/dmsmigration.png";
import vpcendpoint from "../assets/images/vpcendpoint.png";

const projects = [
  {
    title: "Secure AWS Static Website Architecture",
    image: portfolioarchitecture,
    alt: "AWS Static Website Architecture",
    tags: ["AWS", "S3", "CloudFront", "Terraform", "CI/CD"],
    description:
      "Designed and deployed a secure static website architecture using Amazon S3, CloudFront, and Origin Access Control, with automated deployments through a Git-based CI/CD workflow.",
    caseStudy:
      "https://dev.to/naomi_ansah_d792faf7a1276/how-i-secured-my-static-website-at-the-edge-using-amazon-cloudfront-12ho",
    github: "https://github.com/Naomiansah/s3-cloudfront-terraform",
  },
  {
    title: "AWS Database Migration with Terraform",
    image: dmsmigration,
    alt: "AWS Database Migration Architecture",
    tags: ["Terraform", "AWS DMS", "RDS", "PostgreSQL", "CDC"],
    description:
      "Designed and implemented a database migration architecture using Terraform and AWS DMS, migrating MariaDB to Amazon RDS for PostgreSQL with ongoing replication through Change Data Capture.",
    github:
      "https://github.com/Naomiansah/terraform-aws-dms-mariadb-postgresql-migration",
  },
  {
    title: "Secure Private EC2-to-S3 Architecture",
    image: vpcendpoint,
    alt: "Private EC2 to S3 VPC Endpoint Architecture",
    tags: ["VPC", "EC2", "S3", "VPC Endpoint", "IAM"],
    description:
      "Implemented private connectivity between Amazon EC2 and S3 using a Gateway VPC Endpoint, eliminating the need for a NAT Gateway or public internet access for S3 traffic.",
    articleProfile: "https://dev.to/naomi_ansah_d792faf7a1276",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="bg-slate-900 text-slate-100 py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-sky-400 mb-4">
            Portfolio
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Hands-on AWS projects demonstrating cloud architecture,
            infrastructure automation, networking, and security.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col h-full bg-slate-800/40
                         border border-slate-700 rounded-xl p-5
                         shadow-lg hover:border-sky-500/50
                         hover:shadow-sky-500/10 transition-all
                         duration-300"
            >
              {/* Architecture Diagram */}
              <div
                className="h-56 flex items-center justify-center
                              overflow-hidden rounded-lg mb-5"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Project Title */}
              <h3
                className="text-lg md:text-xl font-semibold
                             text-sky-300 mb-4"
              >
                {project.title}
              </h3>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs
                               bg-sky-500/10 text-sky-400 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Project Links */}
              <div
                className="flex flex-wrap gap-3 mt-auto pt-4
                              border-t border-slate-700"
              >
                {project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-sky-500 text-white
                               rounded-lg text-sm font-medium
                               hover:bg-sky-600 transition-colors"
                  >
                    Case Study ↗
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-sky-500
                               text-sky-400 rounded-lg text-sm
                               font-medium hover:bg-sky-500/10
                               transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.articleProfile && (
                  <a
                    href={project.articleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-sky-500 text-white
                               rounded-lg text-sm font-medium
                               hover:bg-sky-600 transition-colors"
                  >
                    Technical Articles ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
