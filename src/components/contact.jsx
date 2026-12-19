import React, { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xeoyzgdg", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        setStatus({
          type: "success",
          message: "Thank you for reaching out. I'll get back to you soon!",
        });

        form.reset();
      } else {
        setStatus({
          type: "error",
          message: "Something went wrong. Please try again in a moment.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg bg-slate-900/70 border border-slate-700 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors";

  return (
    <section
      id="contact"
      className="bg-slate-900 text-slate-100 border-t border-slate-800 py-20"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-sky-400 mb-4">
            Contact
          </h2>

          <p className="text-slate-400 text-sm md:text-base">
            Open to cloud engineering opportunities, technical collaborations,
            and meaningful professional connections.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-sky-300 mb-3">
                Let's Connect
              </h3>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Have a cloud project, career opportunity, or technical
                collaboration in mind? I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-6 text-sm md:text-base">
              {/* Email */}
              <div>
                <p className="font-semibold text-slate-100 mb-2">Email</p>

                <a
                  href="mailto:naomiansah2023@gmail.com"
                  className="text-sky-400 hover:underline break-all"
                >
                  naomiansah2023@gmail.com
                </a>
              </div>

              {/* Location */}
              <div>
                <p className="font-semibold text-slate-100 mb-2">Location</p>

                <p className="text-slate-300">Accra, Ghana</p>

                <p className="text-slate-400 text-sm mt-1">
                  Open to remote opportunities and relocation.
                </p>
              </div>

              {/* Professional Links */}
              <div>
                <p className="font-semibold text-slate-100 mb-3">
                  Find Me Online
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.linkedin.com/in/naomi-ansah-5399a2100/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-slate-700
                               rounded-lg text-sm text-sky-400
                               hover:border-sky-500
                               hover:bg-sky-500/10 transition"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href="https://github.com/Naomiansah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-slate-700
                               rounded-lg text-sm text-sky-400
                               hover:border-sky-500
                               hover:bg-sky-500/10 transition"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://dev.to/naomi_ansah_d792faf7a1276"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-slate-700
                               rounded-lg text-sm text-sky-400
                               hover:border-sky-500
                               hover:bg-sky-500/10 transition"
                  >
                    Dev.to ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="rounded-xl p-6 md:p-8
                          border border-slate-700
                          bg-slate-800/40 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  required
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="How can we work together?"
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-6 py-3
                           rounded-lg bg-sky-500 hover:bg-sky-600
                           text-white font-semibold text-sm
                           transition-colors
                           disabled:opacity-50
                           disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {/* Submission Status */}
              <div aria-live="polite">
                {status.message && (
                  <p
                    className={`text-sm ${
                      status.type === "success"
                        ? "text-emerald-400"
                        : "text-red-400"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
