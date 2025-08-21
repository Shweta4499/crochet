import React, { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pastelBeige to-white p-8">
      {/* Header */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-[#8B4513] mb-4 text-center">
        Get in Touch
      </h1>
      <p className="text-[#8B4513] mb-10 text-center max-w-2xl leading-relaxed text-lg">
        We'd love to hear from you! Whether you have questions about our handmade
        crochet flowers, custom orders, or upcoming events, reach out and we'll respond
        promptly with a personal touch.
      </p>

      {/* Form Container */}
      <div className="w-full max-w-2xl bg-white p-10 rounded-3xl shadow-xl border border-[#f0e4d7]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#d4a373] shadow-sm placeholder-gray-400 transition"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#d4a373] shadow-sm placeholder-gray-400 transition"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#d4a373] shadow-sm placeholder-gray-400 h-40 resize-none transition"
            required
          />
          <button
            type="submit"
            className="bg-[#8B4513] text-white py-3 px-6 rounded-xl hover:bg-[#7a3f0f] hover:scale-105 transform transition-all duration-300 font-semibold shadow-md"
          >
            Send Message
          </button>
        </form>

       
      </div>
    </section>
  );
}
