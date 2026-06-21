import { motion } from "framer-motion";
import "./Programs.css";
import programs from "../assets/programs/Programs.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const Programs = () => (
  <main className="programs">
    <h2>Специальности</h2>
    <div className="programs__list">
      {programs.map((prog, idx) => (
        <motion.div
          key={prog.title}
          className={`programs__card programs__card--${prog.theme}`}
          custom={idx}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          {prog.image && (
            <div className="programs__card-image-wrap">
              <img src={prog.imageUrl} alt={prog.title} className="programs__card-image" />
            </div>
          )}
          <div className="programs__card-content">
            <div className="programs__card-info">
              <div className="programs__card-dates">
                <span className="programs__card-dates-text">{prog.dateNine}</span>
                <span className="programs__card-dates-text">{prog.dateEleven}</span>
              </div>
              <p className="programs__card-title">{prog.title}</p>
              <h3 className="programs__card-subtitle">{prog.subtitle}</h3>
              <div className="programs__card-codes">
                <span className="programs__card-code">{prog.code}</span>
                <span className="programs__card-code">{prog.subcode}</span>
              </div>
            </div>
            {prog.image && (
              <img src={prog.image} alt={prog.title} className="programs__card-icon" />
            )}
          </div>
              <p className="programs__card-desc">{prog.desc}</p>

        </motion.div>
      ))}
    </div>
  </main>
);

export default Programs;
