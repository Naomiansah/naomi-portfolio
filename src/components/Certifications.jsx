import React from "react";
import awsassociate from "../assets/images/awsassociate.png";
import awscert from "../assets/images/awscert.png";
import mestcert from "../assets/images/mestcert.png";

const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    image: awsassociate,
    issuer: "Amazon Web Services (AWS)",
    link: "https://www.credly.com/badges/f6602263-fba1-4203-9120-d440cd19e0c8/public_url",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    image: awscert,
    issuer: "Amazon Web Services (AWS)",
    link: "https://www.credly.com/badges/569552c3-0627-42db-9af7-861ea0ff093d/public_url",
  },
  {
    title: "Junior Web Developer Certificate",
    image: mestcert,
    issuer: "MEST Africa, Generation Ghana & Mastercard Foundation",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="min-h-screen bg-slate-900 text-slate-100 py-20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-center text-sky-400 mb-8">
          Certifications
        </h2>

        <p className="text-center text-slate-300 max-w-2xl mx-auto mb-12">
          A collection of certifications that validate my skills in cloud
          architecture, cloud computing, web development, and modern digital
          technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="rounded-2xl p-6
                         border border-slate-500/30
                         bg-slate-900/40 backdrop-blur-xl
                         shadow-lg shadow-sky-500/10
                         hover:border-sky-400/60
                         hover:shadow-sky-500/30
                         transition flex flex-col"
            >
              {cert.link ? (
                <a href={cert.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="rounded-lg w-full h-56 object-contain"
                  />
                </a>
              ) : (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="rounded-lg w-full h-56 object-contain"
                />
              )}

              <h3 className="text-xl font-semibold mt-4">{cert.title}</h3>

              <p className="text-slate-400 mt-2 mb-4">{cert.issuer}</p>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline mt-auto"
                >
                  Verify Credential ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
