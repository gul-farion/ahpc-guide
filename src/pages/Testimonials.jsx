import React from "react";
import { Helmet } from "react-helmet-async";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import testimonials from "../assets/testimonials.json";
import { motion } from "framer-motion";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Testimonials = () => (
  <motion.main
    className="testimonials-page"
    initial="hidden"
    animate="visible"
    variants={pageVariants}
  >
    <Helmet>
      <title>Student Testimonials – AHPC Guide</title>
      <meta name="description" content="What current and former students say about the college." />
    </Helmet>
    <h1 style={{ textAlign: "center", marginTop: "1rem" }}>Testimonials</h1>
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      navigation
      style={{ padding: "2rem 0" }}
    >
      {testimonials.map((t, idx) => (
        <SwiperSlide key={idx}>
          <div
            style={{
              background: "#f7f8fa",
              borderRadius: 12,
              padding: "1.5rem",
              maxWidth: 600,
              margin: "0 auto",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            <p style={{ fontStyle: "italic", marginBottom: "0.5rem" }}>{t.text}</p>
            <p style={{ fontWeight: 600, textAlign: "right" }}>– {t.author}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </motion.main>
);

export default Testimonials;
