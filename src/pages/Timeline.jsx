import React from "react";
import { Helmet } from "react-helmet-async";
import timelineData from "../assets/timeline.json";
import Collapsible from "../components/Collapsible";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Timeline = () => (
  <motion.main
    className="timeline-page"
    initial="hidden"
    animate="visible"
    variants={pageVariants}
  >
    <Helmet>
      <title>College Timeline – AHPC Guide</title>
      <meta name="description" content="History of the college in an interactive timeline." />
    </Helmet>
    <h1 style={{ textAlign: "center", marginTop: "1rem" }}>College Timeline</h1>
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      {timelineData.map((item) => (
        <Parallax key={item.year} y={[30, -30]} style={{ padding: '1rem 0' }}>
          <Collapsible title={`${item.year} – ${item.title}`} defaultOpen={false}>
            <p>{item.description}</p>
          </Collapsible>
        </Parallax>
      ))}
    </div>
  </motion.main>
);

export default Timeline;
