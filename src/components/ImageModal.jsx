import { AnimatePresence, motion } from "framer-motion";

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const content = {
  hidden: { y: 20, scale: 0.98, opacity: 0 },
  visible: { y: 0, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
  exit: { y: 20, scale: 0.98, opacity: 0 },
};

export default function ImageModal({ open, onClose, image, name, description }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="image-modal__overlay"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={overlay}
          onClick={onClose}
        >
          <motion.div
            className="image-modal__content"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={content}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="image-modal__close" onClick={onClose} aria-label="Close">×</button>
            <div className="image-modal__img-wrap">
              <img src={image} alt={name} />
            </div>
            <div className="image-modal__meta">
              <h3>{name}</h3>
              {description && <p>{description}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
