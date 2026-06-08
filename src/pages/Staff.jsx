import { motion } from "framer-motion";
import "./Staff.css";
import staff from "../assets/staff/Staff.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

const StaffCard = ({ name, role, image, idx }) => (
  <motion.div
    className="staff__card"
    custom={idx}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-40px" }}
    variants={fadeUp}
  >
    <div className="staff__img-wrap">
      <img src={image} alt={name} className="staff__img" />
    </div>
    <div className="staff__info">
      <h3 className="staff__name">{name}</h3>
      <p className="staff__role">{role}</p>
    </div>
  </motion.div>
);

const Staff = () => (
  <main className="staff">
    <div className="staff__header">
      <span className="staff__tag">Команда</span>
      <h2>Руководство колледжа</h2>
    </div>
    <div className="staff__list">
      {staff.map((person, idx) => (
        <StaffCard key={person.name} {...person} idx={idx} />
      ))}
    </div>
  </main>
);

export default Staff;
