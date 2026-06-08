import { motion } from "framer-motion";
import "./Card.css";

const Card = ({ title, children, imageSrc, onClick, className = "" }) => {
  return (
    <motion.div
      className={`card ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {imageSrc && <img src={imageSrc} alt={title} className="card__image" />}
      <div className="card__content">
        {title && <h3 className="card__title">{title}</h3>}
        {children}
      </div>
    </motion.div>
  );
};

export default Card;