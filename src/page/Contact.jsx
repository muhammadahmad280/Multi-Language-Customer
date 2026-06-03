import React, { useState } from "react";

// Lightweight, bulletproof inline SVG icon components
const SparklesIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
    <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
  </svg>
);

const CheckCircleIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const MessageSquareIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const ChevronDownIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Share2Icon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const YoutubeIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const MapPinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Contact = () => {
  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    businessName: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion states
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: "How secure is AetherAI?",
      answer: "AetherAI utilizes enterprise-grade AES-256 encryption for data at rest and TLS 1.3 for data in transit. We are SOC2 Type II compliant and offer private VPC cloud deployments for enterprise customers."
    },
    {
      question: "Can I integrate with Zendesk?",
      answer: "Yes! AetherAI features native integrations with Zendesk, Salesforce Service Cloud, Intercom, Hubspot, and major CRM systems. Integration takes less than 10 minutes via our secure OAuth connector."
    },
    {
      question: "Pricing for enterprises?",
      answer: "We offer customized volume pricing, dedicated server hosting nodes, tailored service level agreements (SLAs), and custom trained LLM models to meet the exact compliance and security needs of your enterprise."
    }
  ];

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "email" ? value.trim() : value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Basic validation logic
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Work email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid work email address";
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    // Simulate API request delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        businessName: "",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020B2D] text-white font-sans">
      
      {/* Hero Section */}
      <section className="text-center pt-24 px-6 max-w-5xl mx-auto">
        <span className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-300 text-xs px-3 py-1.5 rounded-full border border-blue-500/20 mb-6">
          <SparklesIcon className="w-3.5 h-3.5" /> Direct Line to AI Architects
        </span>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[#8FD3FF] leading-tight">
          Talk to our team
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mt-6 leading-relaxed">
          Our AI experts and support engineers are ready to help you scale your
          customer operations. Reach out for technical support, enterprise
          inquiries, or partnership opportunities.
        </p>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 py-16">
        
        {/* Form Container */}
        <div className="lg:col-span-2 border border-blue-900/60 rounded-3xl p-8 md:p-10 bg-[#07163D]/80 backdrop-blur-md shadow-2xl">
          
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center text-center py-12 px-4 animate-fadeIn">
              <CheckCircleIcon className="w-20 h-20 text-green-400 mb-6" />
              <h2 className="text-3xl font-bold text-white mb-4">Inquiry Received Successfully!</h2>
              <p className="text-gray-300 text-lg max-w-md leading-relaxed mb-8">
                Thank you for reaching out! Our team is processing your request. An AI solutions engineer will contact you shortly to schedule a demo.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="bg-gradient-to-r from-[#9BD8FF] to-purple-600 text-black font-semibold px-8 py-3 rounded-xl hover:scale-105 duration-300 transition-all shadow-lg hover:shadow-blue-500/20 cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`w-full bg-[#0B1B47] border rounded-xl p-4 text-white outline-none transition duration-250 ${
                      errors.fullName ? "border-red-500/80 focus:border-red-500" : "border-blue-900/80 focus:border-blue-400"
                    }`}
                  />
                  {errors.fullName && (
                    <span className="text-red-400 text-xs mt-1.5 font-medium">{errors.fullName}</span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-300 mb-2">Work Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className={`w-full bg-[#0B1B47] border rounded-xl p-4 text-white outline-none transition duration-250 ${
                      errors.email ? "border-red-500/80 focus:border-red-500" : "border-blue-900/80 focus:border-blue-400"
                    }`}
                  />
                  {errors.email && (
                    <span className="text-red-400 text-xs mt-1.5 font-medium">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-300 mb-2">Business Name</label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="Aether Systems Inc."
                  className={`w-full bg-[#0B1B47] border rounded-xl p-4 text-white outline-none transition duration-250 ${
                    errors.businessName ? "border-red-500/80 focus:border-red-500" : "border-blue-900/80 focus:border-blue-400"
                  }`}
                />
                {errors.businessName && (
                  <span className="text-red-400 text-xs mt-1.5 font-medium">{errors.businessName}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell us about your support needs..."
                  className={`w-full bg-[#0B1B47] border rounded-xl p-4 text-white outline-none resize-none transition duration-250 ${
                    errors.message ? "border-red-500/80 focus:border-red-500" : "border-blue-900/80 focus:border-blue-400"
                  }`}
                ></textarea>
                {errors.message && (
                  <span className="text-red-400 text-xs mt-1.5 font-medium">{errors.message}</span>
                )}
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-gradient-to-r from-[#9BD8FF] to-purple-600 text-black font-semibold px-10 py-4 rounded-xl hover:scale-102 transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Inquiry...
                    </>
                  ) : (
                    "Send Inquiry"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          
          {/* Live Support Card */}
          <div className="border border-blue-900/60 rounded-3xl p-8 bg-[#07163D]/80 backdrop-blur-md shadow-lg">
            <p className="text-green-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span> Live Support Online
            </p>

            <h2 className="text-3xl font-bold tracking-tight">
              Need immediate help?
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              Our AI-augmented support team is ready to chat with you right now to solve urgent setup or configuration queries.
            </p>

            <button 
              onClick={() => alert("Launching live support chat...")}
              className="w-full mt-6 border border-blue-800 hover:border-blue-450 py-3.5 rounded-xl flex justify-center items-center gap-3 bg-[#0B1B47]/60 hover:bg-[#0B1B47] duration-300 font-semibold cursor-pointer"
            >
              <MessageSquareIcon className="w-4 h-4 text-blue-400" />
              Start Live Chat
            </button>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 px-1">Frequently Asked</h3>

            <div className="space-y-2">
              {faqData.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-blue-900/50 rounded-xl overflow-hidden bg-[#07163D]/60 hover:bg-[#07163D] transition-colors duration-200"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-4 flex justify-between items-center text-left text-sm font-medium"
                    >
                      <span>{faq.question}</span>
                      <ChevronDownIcon className={`w-4 h-4 text-blue-400 transition-transform duration-250 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-gray-300 border-t border-blue-950 bg-[#061233]/40 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Social Icons Card */}
          <div className="border border-blue-900/60 rounded-3xl p-8 bg-[#07163D]/80 backdrop-blur-md shadow-lg">
            <h3 className="text-gray-300 text-sm font-semibold uppercase tracking-wider mb-6">Connect With Us</h3>

            <div className="grid grid-cols-4 gap-3 text-center">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-xl border border-blue-900 group-hover:border-blue-400 transition flex items-center justify-center bg-[#0B1B47]/60 group-hover:bg-[#0B1B47]">
                  <LinkedinIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition" />
                </div>
                <span className="text-xs text-gray-400 group-hover:text-white transition">LinkedIn</span>
              </a>

              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-xl border border-blue-900 group-hover:border-blue-400 transition flex items-center justify-center bg-[#0B1B47]/60 group-hover:bg-[#0B1B47]">
                  <Share2Icon className="w-5 h-5 text-gray-400 group-hover:text-blue-450 transition" />
                </div>
                <span className="text-xs text-gray-400 group-hover:text-white transition">X</span>
              </a>

              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-xl border border-blue-900 group-hover:border-blue-400 transition flex items-center justify-center bg-[#0B1B47]/60 group-hover:bg-[#0B1B47]">
                  <GithubIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition" />
                </div>
                <span className="text-xs text-gray-400 group-hover:text-white transition">GitHub</span>
              </a>

              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-xl border border-blue-900 group-hover:border-blue-400 transition flex items-center justify-center bg-[#0B1B47]/60 group-hover:bg-[#0B1B47]">
                  <YoutubeIcon className="w-5 h-5 text-gray-400 group-hover:text-red-400 transition" />
                </div>
                <span className="text-xs text-gray-400 group-hover:text-white transition">YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Global Operations Background Image Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div
          className="rounded-3xl border border-blue-900/60 overflow-hidden py-24 text-center bg-cover bg-center shadow-xl relative"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="relative z-10 py-4 px-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Global Operations</h2>

            <p className="text-gray-300 max-w-2xl mx-auto mt-6 text-base md:text-lg leading-relaxed">
              Operating from San Francisco, London, and Tokyo to provide 24/7
              technical surveillance and elite customer support.
            </p>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-10 text-base md:text-lg font-medium">
              <div className="flex items-center gap-2">
                <MapPinIcon className="text-[#8FD3FF] w-5 h-5" />
                San Francisco, CA
              </div>

              <div className="flex items-center gap-2">
                <MapPinIcon className="text-[#8FD3FF] w-5 h-5" />
                London, UK
              </div>

              <div className="flex items-center gap-2">
                <MapPinIcon className="text-[#8FD3FF] w-5 h-5" />
                Tokyo, JP
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;