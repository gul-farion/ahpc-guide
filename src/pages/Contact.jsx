import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Contact = () => (
  <motion.main
    className="contact-page"
    initial="hidden"
    animate="visible"
    variants={pageVariants}
    style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}
  >
    <Helmet>
      <title>Contact – AHPC Guide</title>
      <meta name="description" content="Get in touch with the college via the mobile‑first guide." />
    </Helmet>
    <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>Связаться с нами</h1>
    {/* Replace the action URL with a real Formspree endpoint when available */}
    <form
      method="POST"
      action="https://formspree.io/f/your-form-id"
      style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
    >
      <input
        type="text"
        name="name"
        placeholder="Ваше имя"
        required
        style={{ padding: "0.8rem", fontSize: "1rem", borderRadius: 6, border: "1px solid #ccc" }}
      />
      <input
        type="email"
        name="email"
        placeholder="Ваш email"
        required
        style={{ padding: "0.8rem", fontSize: "1rem", borderRadius: 6, border: "1px solid #ccc" }}
      />
      <textarea
        name="message"
        placeholder="Ваше сообщение"
        rows={5}
        required
        style={{ padding: "0.8rem", fontSize: "1rem", borderRadius: 6, border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{
          background: "linear-gradient(135deg, #2E2C84 60%, #1B196B 100%)",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          padding: "0.8rem",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Отправить
      </button>
    </form>
  </motion.main>
);

export default Contact;
